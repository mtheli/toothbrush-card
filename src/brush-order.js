// Whose session it was, by the order people brush in.
//
// For a shared handle that cannot tell its brush heads apart: who brushes
// first and who next is said once per handle, for all its cards, and kept in
// Home Assistant's own store (`frontend/set_system_data`, from 2025.12; any
// user reads it, an administrator writes it). What comes out is an estimate -
// a swapped order goes unnoticed - so whatever the order does not settle is
// left open rather than guessed.

import { HEAD_INTEGRATIONS } from './brush-heads.js';
import { foldTouchUps, sessionStart, slotBounds, slotOf } from './week-history.js';

/**
 * A run shorter than this, soon after another, is a touch-up; a longer one is
 * the next person. Fixed, not a setting: every card has to count alike.
 */
export const PERSON_RUN_S = 60;

/** More people than this do not fit into one morning's order. */
export const MAX_PEOPLE = 4;

/** Whether the sessions of this handle are told apart by order: where no head says it. */
export function usesOrder(entityIds) {
    return !!entityIds?.integration && !!entityIds.duration
        && !HEAD_INTEGRATIONS.has(entityIds.integration);
}

/** One entry per handle: writing replaces the whole of it. */
export const orderKey = (deviceId) => `toothbrush-card-order-${deviceId}`;

/**
 * A rule as stored, checked: {order: [person, ...], fewer: {n: [person, ...]}},
 * `fewer` saying who it was when only n of them brushed, in their order. null
 * for none. What does not fit the order any more is dropped.
 */
export function cleanRule(value) {
    const order = [...new Set((Array.isArray(value?.order) ? value.order : [])
        .filter((p) => typeof p === 'string' && p.startsWith('person.')))].slice(0, MAX_PEOPLE);
    if (order.length < 2) return null;
    const fewer = {};
    for (let n = 1; n < order.length; n++) {
        const said = Array.isArray(value.fewer?.[n]) ? value.fewer[n] : [];
        const who = order.filter((p) => said.includes(p));
        if (who.length === n) fewer[n] = who;
    }
    return { order, fewer };
}

/**
 * The sessions with whose they are: `who` (a person, or null with `why`), and
 * `tentative` where the morning or evening is not over and somebody may still
 * brush, which can change it. Touch-ups are folded first, or they would count
 * as a person; without `merge` they are listed on their own again, with the
 * run they belong to.
 */
export function assignByOrder(sessions, rule, now, merge = true) {
    const places = new Map();
    for (const run of foldTouchUps(sessions, undefined, PERSON_RUN_S)) {
        const { day, part } = slotOf(sessionStart(run));
        const key = `${day}|${part}`;
        if (!places.has(key)) places.set(key, { day, part, runs: [] });
        places.get(key).runs.push(run);
    }
    const out = [];
    for (const { day, part, runs } of places.values()) {
        runs.sort((a, b) => sessionStart(a) - sessionStart(b));
        const n = runs.length;
        const people = rule?.order.length ?? 0;
        // Known to the hour only, sessions have no order, and of two in one
        // hour a single one was kept.
        const vague = runs.some((s) => s.hourOnly);
        const who = !rule || vague ? null : n === people ? rule.order : rule.fewer[n] ?? null;
        const open = n < people && now < slotBounds(day, part).end;
        const why = !rule ? 'order_unset' : n > people ? 'order_more' : vague ? 'order_vague' : 'order_fewer';
        runs.forEach((run, i) => {
            const about = who ? { who: who[i], ...(open ? { tentative: true } : {}) } : { who: null, why };
            const parts = merge || !run.parts ? [run]
                : sessions.filter((s) => run.parts.some((p) => p.endedAt === s.endedAt && p.duration === s.duration));
            for (const s of parts) out.push({ ...s, ...about });
        });
    }
    return out.sort((a, b) => a.endedAt - b.endedAt);
}

/**
 * Follow a handle's rule: `onRule(rule, supported)` now and on every change.
 * `supported` is false where Home Assistant does not know the store yet.
 * Returns what ends it.
 */
export function watchRule(hass, deviceId, onRule) {
    let ended = false;
    let unsubscribe = null;
    const answer = (rule, supported) => { if (!ended) onRule(rule, supported); };
    const subscribe = hass?.connection?.subscribeMessage;
    if (typeof subscribe !== 'function') {
        answer(null, false);
        return () => {};
    }
    Promise.resolve(subscribe.call(hass.connection,
        (msg) => answer(cleanRule(msg?.value), true),
        { type: 'frontend/subscribe_system_data', key: orderKey(deviceId) }))
        .then((off) => { if (ended) off?.(); else unsubscribe = off; })
        .catch((e) => {
            console.debug('toothbrush-card: the brushing order cannot be read', e);
            answer(null, false);
        });
    return () => {
        ended = true;
        unsubscribe?.();
        unsubscribe = null;
    };
}

/** Store a handle's rule for all its cards; null takes it away. */
export function saveRule(hass, deviceId, rule) {
    return hass.callWS({ type: 'frontend/set_system_data', key: orderKey(deviceId), value: rule });
}
