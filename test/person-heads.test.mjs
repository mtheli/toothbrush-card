// A card for one person: whose session it was, by the brush head
// (philips_sonicare_ble files the head with each session).

import test, { describe } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { loadCard } from './helpers/replay.mjs';
import { markup } from './helpers/markup.mjs';
import { headOwner, headFromSelect, headsMark, headsPending, knownHeads, shortSerial } from '../src/brush-heads.js';
import { foldTouchUps, weekSlots, brushStreak, sessionsFromService } from '../src/week-history.js';
import { mergeSession } from '../src/daily-history.js';

const ALEX = 'person.alex';
const SAM = 'person.sam';
const A = '04:1A:2B:3C:4D:5E:91';
const S = '04:2C:3D:4E:5F:60:95';
const N = '04:3F:5A:6B:7C:8D:91';

// Wednesday 9 December 2026, 18:00 local time.
const NOW = new Date(2026, 11, 9, 18, 0, 0);
const ms = (d, h, m = 0) => new Date(2026, 11, d, h, m, 0).getTime();
const stored = (sid, d, h, m, head, extra = {}) => ({
    session_id: sid, started_at: new Date(ms(d, h, m)).toISOString(), duration: 120, routine_length: 120,
    ...(head === undefined ? {} : { brushhead_serial: head }), ...extra,
});
const head = (serial, person = null, not_persons = []) => ({ serial, person, not_persons, sessions: 3,
    last_used: new Date(ms(8, 7)).toISOString() });

async function card(t, { sessions = [], heads = [head(A, ALEX), head(S, SAM)], on = A, enabled = true,
    config = {}, onHandle, platform = 'philips_sonicare_ble', state = 'off', time = '0', timeChanged = NOW } = {}) {
    t.mock.timers.enable({ apis: ['Date'], now: NOW });
    const Card = await loadCard();
    const el = new Card();
    el.requestUpdate = () => {};
    const ent = (id, key, device_id = 'dev1') => ({ entity_id: id, device_id, platform, translation_key: key });
    const st = (s, attributes = {}, at = NOW) => ({ state: s, attributes,
        last_changed: at.toISOString(), last_updated: at.toISOString() });
    const known = heads.find((h) => h.serial === on);
    const calls = [];
    const world = { sessions, heads };
    const hass = {
        language: 'en', locale: { language: 'en', time_format: '24' },
        devices: {
            dev1: { id: 'dev1', name: 'Prestige', manufacturer: 'Philips', config_entries: ['ce1'] },
            dev2: { id: 'dev2', name: 'Prestige Brush Head', via_device_id: 'dev1', config_entries: ['ce1'] },
        },
        entities: {
            'sensor.b_state': ent('sensor.b_state', 'handle_state'),
            'sensor.b_time': ent('sensor.b_time', 'brushing_time'),
            'sensor.b_history': ent('sensor.b_history', 'session_history'),
            'sensor.b_routine': ent('sensor.b_routine', 'routine_length'),
            'select.b_head': ent('select.b_head', 'brushhead_person', 'dev2'),
        },
        states: {
            'person.alex': st('home', { friendly_name: 'Alex' }),
            'person.sam': st('home', { friendly_name: 'Sam' }),
            'sensor.b_state': st(state),
            'sensor.b_time': st(time, { device_class: 'duration' }, timeChanged),
            'sensor.b_routine': st('120'),
            'sensor.b_history': st('5', { brushheads_updated: 'a' }),
            'select.b_head': st('x', onHandle ?? { brushhead_serial: on, person: known?.person ?? null,
                not_persons: known?.not_persons ?? [] }),
        },
        services: { [platform]: { get_sessions: {} } },
        callWS: async (msg) => {
            calls.push(msg);
            if (msg.service === 'get_sessions') {
                return { response: { status: 'ok', sessions: world.sessions, brushheads: world.heads,
                    ...(enabled === null ? {} : { fetches_brushheads: enabled }) } };
            }
            if (msg.service === 'assign_brushhead') {
                if (world.fail) throw new Error('no');
                return { response: { status: 'ok' } };
            }
            return {};
        },
    };
    el.setConfig({ type: 'custom:toothbrush-card', device_id: 'dev1', history_recap: false,
        idle_view: 'week', streak_min: 0, person: ALEX, ...config });
    el.hass = hass;
    return { el, hass, calls, world, st };
}
async function settle(el) {
    el.render();
    for (let i = 0; i < 4; i++) await new Promise((r) => setImmediate(r));
    return markup(el.render());
}
const count = (s, re) => (s.match(re) || []).length;

describe('whose head it is', () => {
    const heads = [
        { serial: A, person: ALEX, not: [] }, { serial: S, person: SAM, not: [] },
        { serial: N, person: null, not: [SAM] },
    ];
    test('mine, somebody else\'s, or nobody known', () => {
        assert.equal(headOwner(A, heads, ALEX), 'mine');
        assert.equal(headOwner(S, heads, ALEX), 'other');
        assert.equal(headOwner(N, heads, ALEX), 'open');
        assert.equal(headOwner(N, heads, SAM), 'other');
        for (const none of [null, undefined, '', '04:99:99:99:99:99:99']) {
            assert.equal(headOwner(none, heads, ALEX), 'open');
        }
    });
    test('the head on the handle is known before it has a session', () => {
        const current = headFromSelect({ attributes: { brushhead_serial: N, person: SAM } });
        assert.deepEqual(knownHeads([], current).map((h) => h.serial), [N]);
        // And newer than the list says.
        assert.equal(knownHeads(heads, current).find((h) => h.serial === N).person, SAM);
        assert.equal(headFromSelect({ attributes: { brushhead_serial: null } }), null);
        assert.equal(headFromSelect(undefined), null);
    });
    test('heads of one maker stay apart when shortened', () => {
        assert.notEqual(shortSerial(A), shortSerial(N));
    });
});

describe('sessions and their heads', () => {
    const s = (min, dur, h, extra = {}) => ({ endedAt: ms(9, 7, min), duration: dur, target: 120, head: h, ...extra });
    test('the key alone says the head was asked for', () => {
        const list = sessionsFromService({ status: 'ok', sessions: [stored(1, 8, 7, 0, A), stored(2, 8, 9, 0, null), stored(3, 8, 20, 0)] });
        assert.equal(list[0].head, A);
        assert.equal(list[1].head, null);
        assert.ok(!('head' in list[2]));
    });
    test('another head is no touch-up', () => {
        assert.equal(foldTouchUps([s(2, 120, A), s(4, 30, S)]).length, 2);
        assert.equal(foldTouchUps([s(2, 120, A), s(4, 30, null)]).length, 2);
        assert.equal(foldTouchUps([s(2, 120, A), s(4, 30, A)]).length, 1);
        assert.equal(foldTouchUps([s(2, 120), s(4, 30)]).length, 1);
        // Not asked for yet is no sign of another head.
        assert.equal(foldTouchUps([s(2, 120, A), s(4, 30)]).length, 1);
        assert.equal(foldTouchUps([s(2, 120), s(4, 30, A)]).length, 1);
        assert.equal(foldTouchUps([s(2, 120, A), s(4, 30, undefined, { unsure: true })]).length, 2);
        // But it does not join two others.
        assert.equal(foldTouchUps([s(2, 60), s(4, 30, A), s(6, 30, S)]).length, 2);
    });
    test('a merged session keeps the head, also that none was read', () => {
        for (const h of [A, null]) {
            const [m] = mergeSession([s(2, 120, h, { source: 'device' })],
                { endedAt: ms(9, 7, 2), duration: 120, target: 120, source: 'device' }, 120000);
            assert.equal(m.head, h);
        }
    });
    test('own goes before unsure in a place; unsure alone is neither done nor missed', () => {
        const day = ms(9, 0);
        const own = s(2, 60, A);
        const unsure = s(20, 120, null, { unsure: true });
        const [both] = weekSlots([own, unsure], [day], NOW.getTime());
        assert.equal(both.morning.state, 'done');
        assert.equal(both.morning.session, own);
        const [one] = weekSlots([unsure], [day], NOW.getTime());
        assert.equal(one.morning.state, 'unsure');
    });
    test('an unsure place neither counts for the streak nor breaks it', () => {
        const day = (d, skip) => [[7, 'm'], [20, 'e']].map(([h, p]) => ({ endedAt: ms(d, h), duration: 120,
            ...(skip === p ? { unsure: true } : {}) }));
        const list = [...day(5), ...day(6), ...day(7, 'e'), ...day(8)];
        assert.deepEqual(brushStreak(list, ms(9, 6), ms(1, 0)), { days: 3, capped: false });
    });
});

describe('the week of one person', () => {
    const sessions = [
        stored(1, 7, 7, 0, A), stored(2, 7, 7, 10, S), stored(3, 7, 20, 0, S),
        stored(4, 8, 7, 0, null), stored(5, 8, 20, 0, A), stored(6, 9, 7, 0, S),
    ];
    test('theirs, the unsure ones marked, nobody else\'s', async (t) => {
        const { el } = await card(t, { sessions });
        const out = await settle(el);
        assert.equal(count(out, /week-place done/g), 2);
        assert.equal(count(out, /week-place unsure/g), 1);
        assert.match(out, /brush head not recognised/);
        assert.match(out, />\s*Alex\s*</);
        assert.match(out, /2 of \d+ brushed/);
        assert.doesNotMatch(out, /not fetched yet/);
        assert.doesNotMatch(out, /\+1/);
    });
    test('without a person everything, unmarked, as before', async (t) => {
        const { el } = await card(t, { sessions, config: { person: undefined } });
        const out = await settle(el);
        assert.equal(count(out, /week-place done/g), 5);
        assert.equal(count(out, /week-place unsure/g), 0);
        assert.doesNotMatch(out, /heads-btn/);
        assert.match(out, />\s*Philips\s*</);
    });
    test('the other card has the rest, and the unsure one too', async (t) => {
        const { el } = await card(t, { sessions, config: { person: SAM } });
        const out = await settle(el);
        assert.equal(count(out, /week-place done/g), 3);
        assert.equal(count(out, /week-place unsure/g), 1);
    });
    test('a head not asked for yet is not called unrecognised', async (t) => {
        const { el } = await card(t, { sessions: [stored(1, 9, 7, 0)] });
        const out = await settle(el);
        assert.match(out, /brush head not fetched yet/);
        assert.doesNotMatch(out, /not recognised/);
    });
    test('a title of one\'s own goes before the name', async (t) => {
        const { el } = await card(t, { sessions, config: { title: 'Upstairs' } });
        assert.match(await settle(el), />\s*Upstairs\s*</);
    });
    test('an integration that files no heads is not filtered', async (t) => {
        const { el } = await card(t, { sessions, platform: 'quip_ble' });
        assert.equal(el._person(), null);
    });
    for (const view of ['week', 'today']) {
        test(`${view}: every session unsure renders, and counts none`, async (t) => {
            const { el } = await card(t, { sessions: [stored(1, 9, 7, 0, null), stored(2, 9, 7, 30)], config: { idle_view: view } });
            const out = await settle(el);
            assert.match(out, /Whose session\?/);
            assert.match(out, /0 of \d+ brushed/);
            assert.doesNotMatch(out, /undefined|NaN/);
            el._showDayAll(ms(9, 0));
            assert.match(markup(el.render()), /daily-ring unsure/);
        });
    }
    test('three a day: an unsure session stands in its place and counts nothing', async (t) => {
        const { el } = await card(t, { sessions: [stored(1, 9, 7, 0, A), stored(2, 9, 12, 0, null)],
            config: { idle_view: 'today', daily_sessions: 3 } });
        const out = await settle(el);
        assert.match(out, /1 of 3 brushed/);
        assert.equal(count(out, /daily-ring empty/g), 1);
        assert.equal(count(out, /daily-ring unsure/g), 1);
    });
    test('"last brushed" is said of one\'s own session, and opens that one', async (t) => {
        const list = [stored(1, 7, 20, 0, A), stored(2, 8, 20, 0, null)];
        const a = await card(t, { sessions: list });
        assert.match(await settle(a.el), /last brushed Dec 7/);
        t.mock.timers.reset();
        const b = await card(t, { sessions: list, config: { person: SAM } });
        const out = await settle(b.el);
        assert.match(out, /Not brushed yet today/);
        assert.doesNotMatch(out, /last brushed/);
    });
    test('no answer this once is not "switched off"; no such action is', async (t) => {
        t.mock.method(console, 'debug', () => {});
        const a = await card(t, {});
        const ask = a.hass.callWS;
        a.hass.callWS = async (m) => { if (m.service === 'get_sessions') throw new Error('busy'); return ask(m); };
        assert.doesNotMatch(await settle(a.el), /heads-badge">!/);
        t.mock.timers.reset();
        const b = await card(t, {});
        b.hass.services = {};
        assert.match(await settle(b.el), /heads-badge">!/);
    });
    test('a change of owner loads the list again', async (t) => {
        const { el, hass, calls, world } = await card(t, { sessions });
        await settle(el);
        const n = calls.filter((c) => c.service === 'get_sessions').length;
        await settle(el);
        assert.equal(calls.filter((c) => c.service === 'get_sessions').length, n);
        world.heads = [head(A, ALEX), head(S, ALEX)];
        hass.states['sensor.b_history'].attributes.brushheads_updated = 'b';
        const out = await settle(el);
        assert.equal(calls.filter((c) => c.service === 'get_sessions').length, n + 1);
        assert.equal(count(out, /week-place unsure/g), 1);
        assert.equal(count(out, /week-place done/g), 4);
    });
});

describe('while somebody brushes', () => {
    const run = (hass, st, state, time) => {
        hass.states['sensor.b_state'] = st(state, {}, new Date());
        hass.states['sensor.b_time'] = st(String(time), { device_class: 'duration' }, new Date());
    };
    const put = (hass, serial, person) => {
        hass.states['select.b_head'].attributes = { brushhead_serial: serial, person, not_persons: [] };
    };
    test('one\'s own head shows it live, somebody else\'s leaves the week', async (t) => {
        for (const [person, live] of [[ALEX, true], [SAM, false]]) {
            const { el, hass, st } = await card(t, { config: { person }, sessions: [stored(1, 8, 7, 0, S)] });
            await settle(el);
            run(hass, st, 'on', 45);
            const out = markup(el.render());
            assert.equal(/0:45/.test(out), live, person);
            assert.equal(/week-panel/.test(out), !live, person);
            t.mock.timers.reset();
        }
    });
    test('an unassigned or unread head shows on every card', async (t) => {
        for (const onHandle of [{ brushhead_serial: N, person: null, not_persons: [] }, { brushhead_serial: null, person: null }]) {
            for (const person of [ALEX, SAM]) {
                const { el, hass, st } = await card(t, { config: { person }, onHandle });
                await settle(el);
                run(hass, st, 'on', 45);
                assert.match(markup(el.render()), /0:45/);
                t.mock.timers.reset();
            }
        }
    });
    test('a head read only into the session: the card goes back to what it held', async (t) => {
        // Alex's head was on last; Sam starts, and the serial arrives after 20 s.
        const { el, hass, st } = await card(t, { sessions: [stored(1, 9, 7, 0, A)] });
        await settle(el);
        run(hass, st, 'on', 20);
        assert.match(markup(el.render()), /0:20/);
        put(hass, S, SAM);
        run(hass, st, 'on', 21);
        assert.match(markup(el.render()), /week-panel/);
        t.mock.timers.tick(100_000);
        run(hass, st, 'on', 120);
        el.render();
        run(hass, st, 'off', 120);
        const out = markup(el.render());
        assert.match(out, /week-panel/);
        assert.equal(el._completed, false);
        assert.equal(count(out, /week-place done/g), 1);
        assert.doesNotMatch(out, /2:00 ·.*just now/s);
    });
    test('after it, somebody else\'s session is theirs before the head was fetched', async (t) => {
        const { el, hass, st, world } = await card(t, { on: S });
        await settle(el);
        run(hass, st, 'on', 60);
        el.render();
        t.mock.timers.tick(60_000);
        run(hass, st, 'on', 120);
        el.render();
        run(hass, st, 'off', 120);
        // The integration has the session, its head not yet.
        world.sessions = [{ session_id: 9, started_at: new Date(Date.now() - 120_000).toISOString(), duration: 120, routine_length: 120 }];
        hass.states['sensor.b_history'].state = '6';
        const out = await settle(el);
        assert.equal(count(out, /week-place (done|unsure)/g), 0);
    });
    test('one\'s own finished session is held, and somebody else\'s after it does not replace it', async (t) => {
        const { el, hass, st } = await card(t, { config: { idle_view: 'teeth' } });
        await settle(el);
        run(hass, st, 'on', 119);
        el.render();
        t.mock.timers.tick(1000);
        run(hass, st, 'off', 0);
        assert.match(markup(el.render()), /2:00|1:59/);
        const mine = el._completedAt;
        t.mock.timers.tick(180_000);
        put(hass, S, SAM);
        run(hass, st, 'on', 30);
        el.render();
        t.mock.timers.tick(10_000);
        run(hass, st, 'off', 40);
        const out = markup(el.render());
        assert.equal(el._completedAt, mine);
        assert.match(out, /1:59/);
        assert.doesNotMatch(out, /0:40/);
    });
    test('teeth: the handle\'s last session was Sam\'s, Alex\'s own last one stands', async (t) => {
        const end = new Date(ms(9, 17, 57));
        const { el } = await card(t, { config: { idle_view: 'teeth', history_recap: true }, on: S, time: '120', timeChanged: end,
            sessions: [stored(1, 9, 17, 45, A, { duration: 100 }), stored(2, 9, 17, 55, S)] });
        const out = await settle(el);
        assert.match(out, /1:40/);
        assert.equal(el._completed, false);
        // Put away, it stays away.
        el._dismissHold();
        assert.doesNotMatch(markup(el.render()), /1:40/);
    });
});

describe('heads still to fetch', () => {
    test('counted while they come, asked for while the brush sleeps, silent for a few', () => {
        assert.deepEqual(headsPending({ brushheads_total: 459, brushheads_done: 120, brushheads_waiting: 339 }, true),
            { total: 459, done: 120 });
        assert.deepEqual(headsPending({ brushheads_waiting: 459 }, false), { waiting: 459 });
        assert.equal(headsPending({ brushheads_waiting: 459 }, true), null);
        for (const a of [{ brushheads_total: 1, brushheads_done: 0 }, { brushheads_waiting: 4 }, {}, undefined]) {
            assert.equal(headsPending(a, false), null);
        }
    });
    test('the sessions are asked for again now and then meanwhile, and once at the end', () => {
        const run = (waiting) => headsMark({ brushheads_total: 459, brushheads_waiting: waiting, sessions_with_brushhead: 459 - waiting });
        assert.equal(run(449), run(439));
        assert.notEqual(run(449), run(399));
        assert.notEqual(run(1), headsMark({ brushheads_waiting: 0, sessions_with_brushhead: 430 }));
    });
    test('the line on a person\'s card only, with the week in view', async (t) => {
        for (const person of [ALEX, undefined]) {
            const { el, hass } = await card(t, { sessions: [stored(1, 9, 7, 0)], config: { person } });
            Object.assign(hass.states['sensor.b_history'].attributes, { brushheads_total: 459, brushheads_done: 120, brushheads_waiting: 339 });
            const out = await settle(el);
            assert.equal(/Fetching brush heads: 120 of 459/.test(out), !!person);
            assert.match(out, /week-panel/);
            t.mock.timers.reset();
        }
    });
});

describe('assigning a head', () => {
    test('a plus for a new head; add, then undo', async (t) => {
        const { el, calls } = await card(t, { heads: [head(A, ALEX), head(N, null, [SAM])], on: N });
        let out = await settle(el);
        assert.match(out, /heads-badge">\+/);
        assert.doesNotMatch(out, /heads-panel/);
        el._toggleHeads();
        out = markup(el.render());
        assert.match(out, /Add to Alex/);
        assert.match(out, /Not Alex&#39;s|Not Alex's/);
        assert.match(out, /on the handle/);
        const open = el._openHeads(ALEX)[0];
        await el._setHead(open, { person: ALEX });
        const said = () => calls.filter((c) => c.service === 'assign_brushhead').map((c) => c.service_data);
        assert.deepEqual(said(), [{ serial: N, person: ALEX }]);
        assert.match(markup(el.render()), /Undo/);
        await el._undoHead();
        // What was said about Sam is said again.
        assert.deepEqual(said().slice(1), [{ serial: N }, { serial: N, not_person: SAM }]);
        assert.doesNotMatch(markup(el.render()), /Undo/);
    });
    test('kind and wear: live for the head that is on, from the list for the others', async (t) => {
        const { el, hass, st } = await card(t, { on: A, heads: [
            { ...head(A, ALEX), type: 'sensitive', wear: 10 }, { ...head(N), type: 'adaptive_clean', wear: 69.7 },
            { ...head(S), type: null, wear: null }] });
        hass.localize = (k) => ({
            'component.philips_sonicare_ble.entity.sensor.brushhead_type.state.sensitive': 'Sensitive (S)',
            'component.philips_sonicare_ble.entity.sensor.brushhead_type.state.adaptive_clean': 'Clean (C)' }[k]);
        hass.entities['sensor.b_wear'] = { entity_id: 'sensor.b_wear', device_id: 'dev2',
            platform: 'philips_sonicare_ble', translation_key: 'brushhead_wear' };
        hass.states['sensor.b_wear'] = st('39.0');
        el._entityIds = null;
        el.hass = hass;
        await settle(el);
        el._toggleHeads();
        const out = markup(el.render());
        assert.match(out, /heads-mark on"[\s\S]{0,900}heads-on">on the handle<[\s\S]{0,200}Sensitive \(S\) · 39% used · 3 sessions/);
        assert.equal(count(out, /heads-on"/g), 1, 'only the one that is on');
        assert.equal(count(out, /class="heads-mark /g), 3);
        assert.match(out, /Clean \(C\) · 70% used · 3 sessions/);
        assert.doesNotMatch(out, /undefined|null|NaN/);
    });
    test('wear and type are those of the person\'s own head, not of the one that is on', async (t) => {
        const at = (d) => new Date(ms(d, 7)).toISOString();
        const heads = [{ ...head(N, ALEX), type: 'sensitive', wear: 80, last_used: at(2) },
            { ...head(A, ALEX), type: 'adaptive_clean', wear: 39, last_used: at(8) },
            { ...head(S, SAM), type: 'sensitive', wear: 1 }];
        const shown = async (config, on, list = heads, enabled = true) => {
            const known = list.find((h) => h.serial === on);
            const { el, hass, st } = await card(t, { on: enabled ? on : null, enabled, heads: list, config: {
                layout: { chips: ['brush_head', 'head_type'] }, ...config } });
            hass.localize = (k) => ({ sensitive: 'Sensitive (S)', adaptive_clean: 'Clean (C)' }[k.split('.').pop()]);
            for (const key of ['wear', 'type']) hass.entities[`sensor.b_${key}`] = { entity_id: `sensor.b_${key}`,
                device_id: 'dev2', platform: 'philips_sonicare_ble', translation_key: `brushhead_${key}` };
            hass.states['sensor.b_wear'] = st(String(known?.wear ?? 5));
            hass.states['sensor.b_type'] = st(known?.type ?? 'sensitive', { family_name: 'Live', family_letter: 'L' });
            el._entityIds = null;
            el.hass = hass;
            const out = await settle(el);
            t.mock.timers.reset();
            return { el, has: (re) => re.test(out) };
        };
        // Sam's head is on: Alex sees the one used last, Sam the live one.
        const alex = await shown({}, S);
        assert.ok(alex.has(/>61%</) && alex.has(/>Clean</) && !alex.has(/99%|Live/));
        assert.ok(alex.has(/class="chip head-away" title="Not on the handle right now"/));
        const sam = await shown({ person: SAM }, S);
        assert.ok(sam.has(/>99%</) && sam.has(/>Live</) && !sam.has(/head-away/));
        // Nobody's head yet is not Alex's either; the own one is, whenever used.
        assert.ok((await shown({}, '04:11:22:33:44:55:66')).has(/>61%</));
        assert.ok((await shown({}, N)).has(/>20%</));
        // Without a head of one's own there is nothing to show.
        const none = await shown({ person: 'person.kim' }, S);
        assert.ok(!none.has(/99%|Live/));
        // Nor can it be told whose is on while the heads are not recorded.
        assert.ok((await shown({}, S, [], false)).has(/>95%</));
        // A card for everybody speaks of the handle.
        assert.ok((await shown({ person: undefined }, S)).has(/>99%</));
    });
    test('the symbol is lit on the card whose head is on the handle, also in the week', async (t) => {
        for (const [on, person, lit] of [[A, ALEX, true], [S, ALEX, false], [S, SAM, true], [N, ALEX, false]]) {
            const { el } = await card(t, { on, config: { person } });
            const out = await settle(el);
            t.mock.timers.reset();
            assert.equal(/<svg class="conn-icon active" [^>]*fill="currentColor"/.test(out), lit, `${on} ${person}`);
            assert.equal(/<svg class="conn-icon away"/.test(out), !lit);
            assert.equal(out.includes(lit ? '· on the handle"' : '· Not on the handle right now"'), true);
        }
    });
    test('a head last used long ago stands in the list without a plus', async (t) => {
        const badge = (out) => /heads-badge">\+</.test(out);
        const old = (days, serial = N) => ({ ...head(serial), last_used: new Date(NOW.getTime() - days * 24 * 3600e3).toISOString() });
        for (const [days, on, config, plus] of [[31, A, {}, false], [29, A, {}, true], [31, N, {}, true]]) {
            const { el } = await card(t, { heads: [head(A, ALEX), old(days)], on, config });
            assert.equal(badge(await settle(el)), plus, `${days} days, ${on}`);
            el._toggleHeads();
            assert.match(markup(el.render()), /Not assigned yet[\s\S]*Add to Alex/, 'still to be assigned from the list');
            t.mock.timers.reset();
        }
        const { el } = await card(t, { heads: [head(A, ALEX), old(31)], config: { show_header: false } });
        assert.doesNotMatch(await settle(el), /class="heads-hint"/);
    });
    test('of many heads the one that is on and the last used, the rest on request', async (t) => {
        const many = (n) => Array.from({ length: n }, (_, i) => ({ ...head(`04:0${i}:00:00:00:00:00`, ALEX),
            last_used: new Date(ms(1 + i, 7)).toISOString() }));
        const listed = (out) => [...out.matchAll(/heads-serial" title="04:0(\d)/g)].map((m) => m[1]).join('');
        const { el } = await card(t, { heads: many(6), on: '04:01:00:00:00:00:00' });
        await settle(el);
        el._toggleHeads();
        const out = markup(el.render());
        assert.equal(listed(out), '154');
        assert.match(out, />Show all 6</);
        el._headsAll = true;
        assert.equal(listed(markup(el.render())), '154320');
        assert.match(markup(el.render()), />Show fewer</);
        el._toggleHeads();
        el._toggleHeads();
        assert.equal(listed(markup(el.render())), '154', 'folded again when reopened');
        t.mock.timers.reset();
        const few = await card(t, { heads: many(4), on: '04:01:00:00:00:00:00' });
        await settle(few.el);
        few.el._toggleHeads();
        const short = markup(few.el.render());
        assert.equal(listed(short), '1320');
        assert.doesNotMatch(short, /heads-all/);
    });
    test('no plus where every head is settled, but the symbol stays', async (t) => {
        const { el } = await card(t, {});
        const out = await settle(el);
        assert.match(out, /heads-btn/);
        assert.doesNotMatch(out, /heads-badge/);
    });
    test('without a header a line says so, only when there is something to do', async (t) => {
        const a = await card(t, { heads: [head(N)], on: N, config: { show_header: false } });
        assert.match(await settle(a.el), /heads-hint/);
        t.mock.timers.reset();
        const b = await card(t, { config: { show_header: false } });
        assert.doesNotMatch(await settle(b.el), /heads-hint/);
    });
    for (const enabled of [false, null]) {
        test(`fetching ${enabled === false ? 'switched off' : 'unknown to the integration'}: the card says so`, async (t) => {
            const { el } = await card(t, { enabled, heads: [], onHandle: {}, sessions: [stored(1, 9, 7, 0)] });
            assert.match(await settle(el), /heads-badge">!/);
            el._toggleHeads();
            assert.match(markup(el.render()), /Record the brush head of each session/);
        });
    }
    test('a refusal is shown', async (t) => {
        t.mock.method(console, 'warn', () => {});
        const { el, world } = await card(t, { heads: [head(N)], on: N });
        await settle(el);
        el._toggleHeads();
        world.fail = true;
        await el._setHead(el._openHeads(ALEX)[0], { person: ALEX });
        const out = markup(el.render());
        assert.match(out, /did not work/);
        assert.doesNotMatch(out, /Undo/);
    });
});

test('each person puts a recap away for themselves', async (t) => {
    const { el } = await card(t, {});
    const mine = el._holdStorageKey('dev1');
    el.setConfig({ ...el.config, person: SAM });
    assert.notEqual(el._holdStorageKey('dev1'), mine);
    el.setConfig({ ...el.config, person: undefined });
    assert.equal(el._holdStorageKey('dev1'), 'toothbrush-card-hold-dev1');
    // And finds it put away again when the page loads.
    localStorage.setItem(mine, JSON.stringify({ dismissed: true, at: 5 }));
    try {
        const Card = await loadCard();
        for (const [person, away] of [[ALEX, true], [SAM, false], [undefined, false]]) {
            const fresh = new Card();
            fresh.requestUpdate = () => {};
            fresh.setConfig({ type: 'custom:toothbrush-card', device_id: 'dev1', person });
            assert.equal(fresh._holdDismissed, away, String(person));
        }
    } finally { localStorage.removeItem(mine); }
});

test('every language has every text of the brush heads, with the name in it', () => {
    const dir = new URL('../src/locales/', import.meta.url);
    const en = JSON.parse(readFileSync(new URL('en.json', dir)));
    const keys = Object.keys(en).filter((k) => /^(heads_|head_(un|pending)|legend_unsure|config_person(_hint)?$)/.test(k));
    assert.equal(keys.length, 27);
    for (const file of readdirSync(dir)) {
        const texts = JSON.parse(readFileSync(new URL(file, dir)));
        for (const k of keys) {
            assert.ok(texts[k], `${file}: ${k}`);
            for (const slot of ['{name}', '{n}', '{done}', '{total}']) {
                assert.equal(texts[k].includes(slot), en[k].includes(slot), `${file}: ${k}`);
            }
        }
    }
});
