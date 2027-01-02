// Whose session it was, by the time of day or by the order people brush in.
//
// For a shared handle that cannot tell its brush heads apart: who brushes
// when, or who first and who next, is said once per handle, for all its
// cards, and kept in Home Assistant's own store (`frontend/set_system_data`,
// from 2025.12; any user reads it, an administrator writes it). What comes
// out is an estimate - a swapped order goes unnoticed - so whatever the rule
// does not settle is left open rather than guessed. A session given to somebody
// by hand (`person`, where the integration keeps that) is theirs, whatever the
// rule says.

import { filesHeads } from './brush-heads.js';
import { EVENING_FROM_HOUR, foldTouchUps, MORNING_FROM_HOUR, sessionStart, slotBounds, slotOf, TWO_PARTS } from './week-history.js';

/**
 * A run shorter than this, soon after another, is a touch-up; a longer one is
 * the next person. Fixed, not a setting: every card has to count alike.
 */
export const PERSON_RUN_S = 60;

/** More people than this do not fit into one morning's order. */
export const MAX_PEOPLE = 4;

/** Whether the sessions of this handle are told apart by such a rule: where no head says it. */
export function usesOrder(entityIds) {
    return !!entityIds?.integration && !!(entityIds.duration || entityIds.brushing_switch)
        && !filesHeads(entityIds);
}

/** One entry per handle: writing replaces the whole of it. */
export const orderKey = (deviceId) => `toothbrush-card-order-${deviceId}`;

/** The parts a rule keeps times for: these two cover the day, however many parts a card counts by. */
export const PARTS = ['morning', 'evening'];

/**
 * '06:45' as minutes into its day, or null. An evening runs on past midnight,
 * so its small hours count on from 24:00.
 */
export function minuteOf(part, time) {
    const m = /^(\d{1,2}):(\d{2})/.exec(time || '');
    if (!m || m[1] > 23 || m[2] > 59) return null;
    const minute = m[1] * 60 + Number(m[2]);
    return part === 'evening' && minute <= MORNING_FROM_HOUR * 60 ? minute + 1440 : minute;
}

/** First and last minute a time in this part of the day can have. */
export const PART_MINUTES = {
    morning: [MORNING_FROM_HOUR * 60, EVENING_FROM_HOUR * 60],
    evening: [EVENING_FROM_HOUR * 60, 1440 + MORNING_FROM_HOUR * 60],
};

/** A person's time as [from, until) in minutes, or null where it is none. */
export function windowOf(part, time) {
    const from = minuteOf(part, time?.[0]);
    const until = minuteOf(part, time?.[1]);
    const [first, last] = PART_MINUTES[part];
    return from !== null && until !== null && from < until && from >= first && until <= last
        ? [from, until] : null;
}

/**
 * What keeps times from being saved: {key, part, who: [person, ...]}, or null.
 * One morning cannot belong to two people, and everybody needs some time.
 */
export function timeProblem({ order, times }) {
    for (const part of PARTS) {
        const taken = [];
        for (const p of order) {
            const said = times?.[p]?.[part];
            if (!said?.[0] && !said?.[1]) continue;
            const w = windowOf(part, said);
            if (!w) return { key: 'order_time_bad', part, who: [p] };
            const other = taken.find((o) => w[0] < o.w[1] && o.w[0] < w[1]);
            if (other) return { key: 'order_overlap', part, who: [other.p, p] };
            taken.push({ p, w });
        }
    }
    const none = order.find((p) => !PARTS.some((part) => windowOf(part, times?.[p]?.[part])));
    return none ? { key: 'order_time_none', part: null, who: [none] } : null;
}

/**
 * A rule as stored, checked: {mode, order: [person, ...], fewer, times}.
 * `mode` 'time' goes by `times` ({person: {morning: [from, until], evening}},
 * a part left out where they do not use this brush then); 'order' by `order`,
 * with `fewer` ({n: [person, ...]}) saying who it was when only n of them
 * brushed. Both are kept, so going back to the other loses nothing. null for
 * none. What does not fit the people any more is dropped.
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
    const times = {};
    for (const p of order) {
        for (const part of PARTS) {
            const said = value.times?.[p]?.[part];
            if (windowOf(part, said)) (times[p] ||= {})[part] = [said[0].slice(0, 5), said[1].slice(0, 5)];
        }
    }
    return { mode: value.mode === 'time' ? 'time' : 'order', order, fewer, times };
}

/** Those of a card's `parts` of the day none of this person's times reaches into. */
export function partsOff(rule, person, parts = TWO_PARTS) {
    if (rule?.mode !== 'time' || !rule.times[person]) return [];
    const windows = PARTS.map((part) => windowOf(part, rule.times[person][part])).filter(Boolean);
    const starts = (i) => (i < parts.length ? parts[i].from * 60 : 1440 + MORNING_FROM_HOUR * 60);
    return parts.filter((_, i) => !windows.some(([from, until]) => from < starts(i + 1) && until > starts(i)))
        .map(({ part }) => part);
}

/** A run again as the sessions it was folded from. */
const unfold = (run, sessions) => (!run.parts ? [run]
    : sessions.filter((s) => run.parts.some((p) => p.endedAt === s.endedAt && p.duration === s.duration)));

/** The sessions with whose they are, see `assignByTime` and `assignByOrder`. */
export function assignSessions(sessions, rule, now, merge = true, parts = TWO_PARTS) {
    return rule?.mode === 'time' ? assignByTime(sessions, rule, merge, parts)
        : assignByOrder(sessions, rule, now, merge, parts);
}

/** Whose time it was at that moment, or null. */
function personAt(rule, ms) {
    const { part } = slotOf(ms);
    const d = new Date(ms);
    let minute = d.getHours() * 60 + d.getMinutes();
    if (part === 'evening' && minute < MORNING_FROM_HOUR * 60) minute += 1440;
    return rule.order.find((p) => {
        const w = windowOf(part, rule.times?.[p]?.[part]);
        return w && minute >= w[0] && minute < w[1];
    }) ?? null;
}

/**
 * By the time a session began: `who`, or null with `why` outside everybody's.
 * A touch-up is its session's, also just past the end of that time. Nothing
 * here is provisional: what others do later changes nothing.
 */
export function assignByTime(sessions, rule, merge = true, parts = TWO_PARTS) {
    const mine = new Map();
    for (const run of foldTouchUps(sessions, undefined, PERSON_RUN_S, parts)) {
        const start = sessionStart(run);
        // Known to the hour only: whose the whole hour is.
        const who = run.person || personAt(rule, start);
        const sure = !!run.person || !run.hourOnly || personAt(rule, start + 59 * 60_000) === who;
        const about = who && sure ? { who } : { who: null, why: sure ? 'order_outside' : 'order_vague' };
        if (!mine.has(about.who)) mine.set(about.who, []);
        for (const s of unfold(run, sessions)) mine.get(about.who).push({ ...s, ...about });
    }
    const out = [];
    for (const [who, list] of mine) {
        // One person pausing for long is still one session; of two runs
        // nobody can be named for, the second may be somebody else.
        out.push(...(merge ? foldTouchUps(list, undefined, who ? undefined : PERSON_RUN_S, parts) : list));
    }
    return out.sort((a, b) => a.endedAt - b.endedAt);
}

/**
 * The sessions with whose they are: `who` (a person, or null with `why`), and
 * `tentative` where that part of the day is not over and somebody may still
 * brush, which can change it. Touch-ups are folded first, or they would count
 * as a person; without `merge` they are listed on their own again, with the
 * run they belong to. A run given to somebody by hand settles the others too:
 * they are left to the people still without one, if that is as many.
 */
export function assignByOrder(sessions, rule, now, merge = true, parts = TWO_PARTS) {
    const places = new Map();
    for (const run of foldTouchUps(sessions, undefined, PERSON_RUN_S, parts)) {
        const { day, part } = slotOf(sessionStart(run), parts);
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
        const given = new Set(runs.map((run) => run.person).filter(Boolean));
        const left = !rule || vague ? []
            : (n >= people ? rule.order : rule.fewer[n] ?? []).filter((p) => !given.has(p));
        const who = left.length === runs.filter((run) => !run.person).length ? left.values() : null;
        const open = n < people && now < slotBounds(day, part, parts).end;
        const why = !rule ? 'order_unset' : n > people ? 'order_more' : vague ? 'order_vague' : 'order_fewer';
        runs.forEach((run) => {
            const about = run.person ? { who: run.person }
                : who ? { who: who.next().value, ...(open ? { tentative: true } : {}) } : { who: null, why };
            for (const s of merge ? [run] : unfold(run, sessions)) out.push({ ...s, ...about });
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

// The sessions the cards on this page hold, by handle: the card editor tries
// a rule out on those the card beside it has loaded, rather than ask again.
const held = new Map();
const readers = new Set();

/** `from`: how far back they were asked for. The list reaching furthest stays, unless it is behind. */
export function noteSessions(deviceId, sessions, from = -Infinity) {
    if (!deviceId || !sessions) return;
    const had = held.get(deviceId);
    const newest = sessions.at(-1)?.endedAt ?? 0;
    if (had && from > had.from && newest <= had.newest) return;
    held.set(deviceId, { sessions, from, newest });
    for (const read of readers) read(deviceId);
}

export const heldSessions = (deviceId) => held.get(deviceId)?.sessions || [];

/** Call `read(deviceId)` whenever a card has loaded. Returns what ends it. */
export function onSessions(read) {
    readers.add(read);
    return () => readers.delete(read);
}
