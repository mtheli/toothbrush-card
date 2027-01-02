// A shared handle that cannot tell its brush heads apart: whose session it
// was, by the time of day or the order people brush in, kept once for all
// cards of the handle.

import test, { describe } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { loadCard, loadEditor } from './helpers/replay.mjs';
import { markup } from './helpers/markup.mjs';
import { dayParts, foldTouchUps, sessionsFromService, sessionUids } from '../src/week-history.js';
import { mergeSession } from '../src/daily-history.js';
import { assignByOrder, assignByTime, cleanRule, orderKey, partsOff, timeProblem, usesOrder, watchRule } from '../src/brush-order.js';

const ALEX = 'person.alex';
const SAM = 'person.sam';
const KIM = 'person.kim';
// Wednesday 9 December 2026, local time.
const ms = (d, h, m = 0, s = 0) => new Date(2026, 11, d, h, m, s).getTime();
const NOW = ms(9, 21);
const run = (d, h, m, duration = 120, extra = {}) => ({ startedAt: ms(d, h, m),
    endedAt: ms(d, h, m) + duration * 1000, duration, target: 120, source: 'device', ...extra });
const two = cleanRule({ order: [ALEX, SAM], fewer: { 1: [SAM] } });
const three = cleanRule({ order: [ALEX, SAM, KIM], fewer: { 2: [KIM, ALEX] } });
const who = (list, rule, now = NOW, merge) => assignByOrder(list, rule, now, merge).map((s) => s.who);

describe('the rule', () => {
    test('two people at least, nobody twice, only persons', () => {
        for (const none of [null, undefined, {}, 'x', { order: [ALEX] }, { order: [ALEX, ALEX] },
            { order: [ALEX, 'light.x'] }, { order: ALEX }]) assert.equal(cleanRule(none), null);
        assert.deepEqual(cleanRule({ order: [ALEX, SAM, ALEX] }).order, [ALEX, SAM]);
    });
    test('who it was when fewer brushed: whole choices only, in the order', () => {
        assert.deepEqual(three.fewer, { 2: [ALEX, KIM] });
        assert.deepEqual(cleanRule({ order: [ALEX, SAM], fewer: { 1: [KIM] } }).fewer, {});
        assert.deepEqual(cleanRule({ order: [ALEX, SAM, KIM], fewer: { 2: [ALEX] } }).fewer, {});
    });
    test('not where the brush head says it', () => {
        assert.ok(usesOrder({ integration: 'oralb_live', duration: 'sensor.t' }));
        assert.ok(!usesOrder({ integration: 'philips_sonicare_ble', duration: 'sensor.t' }));
        assert.ok(usesOrder({ integration: 'xiaomi_ble', brushing_switch: 'binary_sensor.t' }));
        assert.ok(!usesOrder({ integration: 'xiaomi_ble' }));
        assert.ok(!usesOrder(null));
    });
});

describe('whose session, by order', () => {
    test('everybody brushed', () => {
        assert.deepEqual(who([run(8, 7, 0), run(8, 7, 20)], two), [ALEX, SAM]);
        assert.deepEqual(who([run(8, 7, 0), run(8, 7, 3), run(8, 7, 6)], three), [ALEX, SAM, KIM]);
    });
    test('right after one another is two people, not a touch-up', () => {
        assert.deepEqual(who([run(8, 7, 0), run(8, 7, 2)], two), [ALEX, SAM]);
        assert.deepEqual(who([run(8, 7, 0), run(8, 7, 3, 60)], two), [ALEX, SAM]);
    });
    test('a short run after a session is the same person', () => {
        const list = [run(8, 7, 0), run(8, 7, 3, 20), run(8, 7, 5), run(8, 7, 8, 59)];
        const out = assignByOrder(list, two, NOW);
        assert.deepEqual(out.map((s) => [s.who, s.duration]), [[ALEX, 140], [SAM, 179]]);
        // Listed on their own they still count the same.
        assert.deepEqual(who(list, two, NOW, false), [ALEX, ALEX, SAM, SAM]);
    });
    test('fewer than everybody: as said, or open', () => {
        assert.deepEqual(who([run(8, 7, 0)], two), [SAM]);
        assert.deepEqual(who([run(8, 7, 0), run(8, 7, 20)], three), [ALEX, KIM]);
        const [one] = assignByOrder([run(8, 7, 0)], three, NOW);
        assert.equal(one.who, null);
        assert.equal(one.why, 'order_fewer');
    });
    test('more than people: nobody is guessed for the whole of it', () => {
        const out = assignByOrder([run(8, 7, 0), run(8, 7, 20), run(8, 9, 0), run(8, 20, 0), run(8, 20, 9)], two, NOW);
        assert.deepEqual(out.map((s) => s.who), [null, null, null, ALEX, SAM]);
        assert.equal(out[0].why, 'order_more');
    });
    test('three a day: midday is a turn of its own', () => {
        const list = [run(8, 7, 0), run(8, 7, 20), run(8, 13, 0), run(8, 13, 20)];
        const parts3 = dayParts({ daily_sessions: 3 });
        assert.deepEqual(assignByOrder(list, two, NOW, true, parts3).map((s) => s.who), [ALEX, SAM, ALEX, SAM]);
        assert.deepEqual(assignByOrder(list, two, NOW).map((s) => [s.who, s.why]), Array(4).fill([null, 'order_more']));
    });
    test('an evening goes on past midnight', () => {
        assert.deepEqual(who([run(8, 23, 0), run(9, 0, 30)], two), [ALEX, SAM]);
    });
    test('provisional while somebody may still brush', () => {
        const list = [run(9, 7, 0), run(9, 20, 0)];
        const out = assignByOrder(list, two, NOW);
        assert.deepEqual(out.map((s) => [s.who, !!s.tentative]), [[SAM, false], [SAM, true]]);
        const both = assignByOrder([...list, run(9, 20, 30)], two, NOW);
        assert.deepEqual(both.slice(1).map((s) => [s.who, !!s.tentative]), [[ALEX, false], [SAM, false]]);
    });
    test('two known to the hour only have no order, no rule names nobody', () => {
        const hour = { hourOnly: true };
        assert.deepEqual(who([run(8, 7, 0, 120, hour), run(8, 8, 0, 120, hour)], two), [null, null]);
        // Of two in one hour only one was kept, so one alone says nothing.
        assert.deepEqual(who([run(8, 7, 0, 120, hour)], two), [null]);
        assert.equal(assignByOrder([run(8, 7, 0)], null, NOW)[0].why, 'order_unset');
    });
});

const clock = cleanRule({ mode: 'time', order: [ALEX, SAM], times: {
    [ALEX]: { morning: ['06:00', '06:45'], evening: ['21:30', '01:00'] },
    [SAM]: { morning: ['06:45', '08:30'] } } });
const whoAt = (list, merge) => assignByTime(list, clock, merge).map((s) => s.who);

describe('whose session, by time', () => {
    test('the start decides, the end of a time is the next one\'s', () => {
        assert.deepEqual(whoAt([run(8, 6, 0), run(8, 6, 44), run(8, 6, 51), run(8, 8, 29)]), [ALEX, ALEX, SAM, SAM]);
        assert.deepEqual(whoAt([run(8, 6, 44), run(8, 6, 46)]), [ALEX, SAM]);
    });
    test('outside everybody\'s it is open, and one left out shifts nobody', () => {
        const [early, sam, late] = assignByTime([run(8, 5, 59), run(8, 7, 0), run(8, 8, 30)], clock);
        assert.deepEqual([early.who, sam.who, late.who], [null, SAM, null]);
        assert.equal(late.why, 'order_outside');
    });
    test('an evening past midnight', () => {
        assert.deepEqual(whoAt([run(8, 23, 0), run(9, 0, 30), run(9, 1, 0)]), [ALEX, ALEX, null]);
    });
    test('a touch-up past the end is its session\'s, a long pause one session', () => {
        const list = [run(8, 6, 42), run(8, 6, 46, 30)];
        assert.deepEqual(assignByTime(list, clock).map((s) => [s.who, s.duration]), [[ALEX, 150]]);
        assert.deepEqual(whoAt(list, false), [ALEX, ALEX]);
        assert.deepEqual(assignByTime([run(8, 7, 0, 60), run(8, 7, 2, 60)], clock).map((s) => s.duration), [120]);
        assert.equal(assignByTime([run(8, 10, 0), run(8, 10, 3)], clock).length, 2, 'nobody known: may be two');
    });
    test('known to the hour only: whose the whole hour is', () => {
        const hour = { hourOnly: true };
        const [six, seven] = assignByTime([run(8, 6, 0, 120, hour), run(8, 7, 0, 120, hour)], clock);
        assert.deepEqual([six.who, six.why, seven.who], [null, 'order_vague', SAM]);
    });
    test('checked: what does not fit is dropped, both ways are kept', () => {
        const rule = cleanRule({ mode: 'time', order: [ALEX, SAM], fewer: { 1: [SAM] }, times: {
            [ALEX]: { morning: ['06:00:00', '07:00:00'], evening: ['22:00', '20:00'] },
            [SAM]: { morning: ['13:00', '15:00'] }, [KIM]: { morning: ['06:00', '07:00'] } } });
        assert.deepEqual(rule.times, { [ALEX]: { morning: ['06:00', '07:00'] } });
        assert.deepEqual(rule.fewer, { 1: [SAM] });
        assert.deepEqual(partsOff(clock, SAM), ['evening']);
        assert.deepEqual([partsOff(clock, ALEX), partsOff(two, SAM), partsOff(null, SAM)], [[], [], []]);
        const parts3 = dayParts({ daily_sessions: 3 });
        assert.deepEqual([partsOff(clock, ALEX, parts3), partsOff(clock, SAM, parts3)], [['midday'], ['midday', 'evening']]);
    });
    test('what keeps times from being saved', () => {
        const say = (a, b) => timeProblem({ order: [ALEX, SAM], times: { [ALEX]: a, [SAM]: b } });
        assert.equal(timeProblem(clock), null);
        assert.equal(say({ morning: ['06:00', '07:00'] }, { morning: ['06:59', '08:00'] }).key, 'order_overlap');
        assert.equal(say({ morning: ['06:00', '07:00'] }, { morning: ['07:00', '08:00'] }), null);
        for (const bad of [['06:00', ''], ['07:00', '06:00'], ['02:00', '06:00'], ['13:00', '14:01']]) {
            assert.equal(say({ morning: bad }, { morning: ['08:00', '09:00'] }).key, 'order_time_bad', bad.join());
        }
        assert.deepEqual(say({ morning: ['06:00', '07:00'] }, { morning: ['', ''] }).who, [SAM]);
    });
});

/** A handle's store and an Oral-B brush, as the card and the editor see them. */
function home(sessions, rule = two, { subscribe = true, admin = true } = {}) {
    const calls = [];
    const world = { sessions, store: rule, listeners: new Set(), fail: false };
    const at = (s) => new Date(s).toISOString();
    const ent = (id, key) => ({ entity_id: id, device_id: 'dev1', platform: 'oralb_live', translation_key: key });
    const st = (state, attributes = {}, t = NOW) => ({ state, attributes, last_changed: at(t), last_updated: at(t) });
    const hass = {
        language: 'en', locale: { language: 'en', time_format: '24' }, user: { is_admin: admin },
        devices: { dev1: { id: 'dev1', name: 'iO', manufacturer: 'Oral-B', config_entries: ['ce1'] } },
        entities: {
            'sensor.io_state': ent('sensor.io_state', 'toothbrush_state'),
            'sensor.io_time': ent('sensor.io_time', 'brushing_time'),
        },
        states: {
            [ALEX]: st('home', { friendly_name: 'Alex' }), [SAM]: st('home', { friendly_name: 'Sam' }),
            [KIM]: st('home', { friendly_name: 'Kim' }),
            'sensor.io_state': st('idle'), 'sensor.io_time': st('0', { device_class: 'duration' }),
        },
        services: { oralb_live: { get_sessions: {} } },
        callWS: async (msg) => {
            calls.push(msg);
            if (msg.service === 'get_sessions') {
                return { response: { status: 'ok', sessions: world.sessions.map((s) => ({
                    started_at: at(s.startedAt), duration: s.duration, routine_length: 120,
                    ...(s.uid ? { session_uid: s.uid } : {}), ...(s.person ? { person: s.person } : {}) })) } };
            }
            if (msg.service === 'assign_session') {
                if (world.fail) throw new Error('no');
                const row = world.sessions.find((s) => s.uid === msg.service_data.session_uid);
                if (msg.service_data.person) row.person = msg.service_data.person;
                else delete row.person;
            }
            if (msg.type === 'frontend/set_system_data') {
                if (world.fail) throw new Error('no');
                world.store = msg.value;
                for (const l of world.listeners) l({ value: world.store });
            }
            return {};
        },
        ...(subscribe ? { connection: { subscribeMessage: async (cb, msg) => {
            assert.equal(msg.type, 'frontend/subscribe_system_data');
            assert.equal(msg.key, orderKey('dev1'));
            world.listeners.add(cb);
            cb({ value: world.store });
            return () => world.listeners.delete(cb);
        } } } : {}),
    };
    return { hass, world, calls };
}
const pause = async () => { for (let i = 0; i < 6; i++) await new Promise((r) => setImmediate(r)); };

async function card(t, h, person, config = {}) {
    if (!t.clocked) { t.mock.timers.enable({ apis: ['Date'], now: NOW }); t.clocked = true; }
    const Card = await loadCard();
    const el = new Card();
    el.requestUpdate = () => {};
    el.setConfig({ type: 'custom:toothbrush-card', device_id: 'dev1', history_recap: false,
        idle_view: 'week', streak_min: 0, ...(person ? { person } : {}), ...config });
    el.hass = h.hass;
    const show = async () => { el.render(); await pause(); return markup(el.render()); };
    return { el, show };
}
const times = (el) => el._dailySessionList().map((s) => new Date(s.startedAt ?? s.endedAt).getHours()
    + (s.unsure ? '?' : '') + (s.tentative ? '~' : ''));

describe('a card per person without brush heads', () => {
    const days = () => [run(8, 7, 0), run(8, 7, 3), run(8, 21, 0), run(9, 7, 0), run(9, 7, 20), run(9, 8, 0), run(9, 20, 0)];
    test('each shows their own, the open ones on both', async (t) => {
        const h = home(days());
        const a = await card(t, h, ALEX);
        const s = await card(t, h, SAM);
        const [alex, sam] = [await a.show(), await s.show()];
        assert.deepEqual(times(a.el), ['7', '7?', '7?', '8?']);
        assert.deepEqual(times(s.el), ['7', '21', '7?', '7?', '8?', '20~']);
        assert.match(alex, />Alex</);
        assert.match(sam, /tentative/);
        assert.match(alex, /more sessions than people/);
        // Nothing about brush heads on a handle that has none to tell.
        assert.doesNotMatch(alex + sam, /heads-btn"|brush head/i);
    });
    test('the header counts only the parts of the day the person brushes in', async (t) => {
        const h = home([run(9, 7, 10)], clock);
        const state = async (person) => (await (await card(t, h, person)).show()).match(/class="header-state">([^<]*)</)?.[1];
        assert.equal(await state(SAM), 'Today · 1 of 1 brushed');
        assert.equal(await state(ALEX), 'Today · 0 of 2 brushed');
    });
    test('a change made once reaches every card', async (t) => {
        const h = home(days());
        const a = await card(t, h, ALEX);
        await a.show();
        await h.hass.callWS({ type: 'frontend/set_system_data', value: { order: [SAM, ALEX], fewer: { 1: [ALEX] } } });
        assert.deepEqual(times(a.el).slice(0, 2), ['7', '21']);
        assert.equal(a.el._dailySessionList()[0].startedAt, ms(8, 7, 3));
    });
    test('the last session goes over to whom it belongs once the second is in', async (t) => {
        const h = home([run(9, 20, 0)]);
        const a = await card(t, h, ALEX);
        const s = await card(t, h, SAM);
        await a.show(); await s.show();
        const first = [ms(9, 20, 2), 120];
        assert.deepEqual([a.el._ownerAt(...first), s.el._ownerAt(...first)], ['other', 'mine']);
        // The second just reported, the list not loaded again.
        const second = [ms(9, 20, 25), 120, true];
        assert.deepEqual([a.el._ownerAt(...second), s.el._ownerAt(...second)], ['other', 'mine']);
        // A reading left standing at no session's time says nothing.
        assert.equal(a.el._ownerAt(ms(9, 20, 50), 120), 'open');
        h.world.sessions.push(run(9, 20, 23));
        a.el._daily.mark = s.el._daily.mark = '';
        await a.show(); await s.show();
        assert.deepEqual([a.el._ownerAt(...first), s.el._ownerAt(...first)], ['mine', 'other']);
        assert.deepEqual([times(a.el), times(s.el)], [['20'], ['20']]);
    });
    for (const [first, second] of [[120, 120], [100, 95], [70, 65]]) {
        test(`right after one another, ${first} s and ${second} s, told by list and recorder`, async (t) => {
            const start2 = ms(9, 20, 0) + (first + 8) * 1000;
            const one = run(9, 20, 0, first);
            const next = { ...one, startedAt: start2, endedAt: start2 + second * 1000, duration: second };
            const recorded = (s) => [{ s: '0', lu: s.startedAt / 1000 - 1 },
                ...Array.from({ length: Math.floor(s.duration / 5) }, (_, i) => (
                    { s: String((i + 1) * 5), lu: s.startedAt / 1000 + (i + 1) * 5 })),
                { s: '0', lu: s.endedAt / 1000 + 2 }];
            const h = home([one, next]);
            const real = h.hass.callWS;
            h.hass.callWS = async (m) => (m.type === 'history/history_during_period'
                ? { 'sensor.io_time': [...recorded(one), ...recorded(next)] } : real(m));
            const a = await card(t, h, ALEX);
            const s = await card(t, h, SAM);
            await a.show(); await s.show();
            assert.ok(a.el._daily.accounts.fromRecorder?.length === 2, 'the recorder answered');
            assert.deepEqual([times(a.el), times(s.el)], [['20'], ['20']]);
            // The second reported before any list holds it.
            for (const alone of [ALEX, SAM]) {
                const late = home([one], cleanRule({ order: [ALEX, SAM], fewer: { 1: [alone] } }));
                const c = await card(t, late, ALEX);
                await c.show();
                assert.equal(c.el._ownerAt(next.endedAt, second, true), 'other');
                assert.equal(c.el._ownerAt(one.endedAt + 1000, first), alone === ALEX ? 'mine' : 'other');
            }
        });
    }
    for (const [duration, apart] of [[62, 58], [120, 110]]) {
        test(`one session of ${duration} s told twice stays one, ${apart} s apart`, async (t) => {
            const one = run(9, 20, 0, duration);
            const c = await card(t, home([one]), SAM);
            await c.show();
            Object.assign(c.el, { _completed: true, _completedAt: one.endedAt + apart * 1000, _completedDuration: duration });
            assert.deepEqual(times(c.el), ['20~']);
        });
    }
    test('one session told twice stays one, half a minute apart', async (t) => {
        const c = await card(t, home([run(9, 20, 0)]), SAM);
        await c.show();
        Object.assign(c.el, { _completed: true, _completedAt: ms(9, 20, 2, 30), _completedDuration: 118 });
        assert.deepEqual(times(c.el), ['20~']);
    });
    test('the recap goes from the morning to this evening once it is theirs', async (t) => {
        const h = home([run(9, 7, 0, 111), run(9, 7, 20, 112)]);
        const a = await card(t, h, ALEX, { idle_view: 'teeth', hold_duration: 0 });
        Object.assign(a.el, { _completed: true, _completedAt: ms(9, 7, 1, 51), _completedDuration: 111,
            _completedIsFull: true, _completedTarget: 120 });
        assert.match(await a.show(), /1:51/);
        const brushed = async (s) => {
            h.world.sessions.push(s);
            Object.assign(a.el, { _completedAt: s.endedAt, _completedDuration: s.duration });
            await a.show();
            return a.show();
        };
        const after = await brushed(run(9, 20, 0, 121));
        assert.doesNotMatch(after, /2:01/, 'provisionally the other one');
        const both = await brushed(run(9, 20, 3, 122));
        assert.match(both, /2:01/);
        assert.doesNotMatch(both, /1:51|2:02/);
    });
    test('the card for everybody keeps two people apart as well', async (t) => {
        const list = [run(9, 20, 0), run(9, 20, 3)];
        const shared = await card(t, home(list), null);
        await shared.show();
        assert.equal(shared.el._dailySessionList().length, 2);
        const alone = await card(t, home(list, null), null);
        await alone.show();
        assert.equal(alone.el._dailySessionList().length, 1);
    });
    test('the people in the header show the order, and only that', async (t) => {
        const a = await card(t, home(days(), three), ALEX);
        const shut = await a.show();
        assert.match(shut, /order-btn/);
        assert.doesNotMatch(shut, /order-panel/);
        a.el._toggleHeads();
        const open = await a.show();
        assert.match(open, /order-panel[\s\S]*Alex[\s\S]*brushes first[\s\S]*Kim[\s\S]*Unclear[\s\S]*Alex, Kim/);
        assert.doesNotMatch(open, /Remove|undefined/);
        for (const [rule, person] of [[null, ALEX], [two, null]]) {
            assert.doesNotMatch(await (await card(t, home(days(), rule), person)).show(), /order-btn/);
        }
    });
    test('says what is missing', async (t) => {
        assert.match(await (await card(t, home(days(), null), ALEX)).show(), /Set who brushes when/);
        assert.match(await (await card(t, home(days()), KIM)).show(), /Kim is not among the people/);
        assert.match(await (await card(t, home(days(), two, { subscribe: false }), ALEX)).show(), /2025\.12/);
        assert.doesNotMatch(await (await card(t, home(days()), ALEX)).show(), /order-hint/);
    });
    test('lets go of the store when it leaves the page', async (t) => {
        const h = home(days());
        const a = await card(t, h, ALEX);
        await a.show();
        assert.equal(h.world.listeners.size, 1);
        a.el._unwatchRule();
        assert.equal(h.world.listeners.size, 0);
    });
    test('a subscription answered after the end is ended too', async () => {
        const h = home([]);
        const seen = [];
        watchRule(h.hass, 'dev1', (r) => seen.push(r))();
        await pause();
        assert.equal(h.world.listeners.size, 0);
    });
});

describe('a card per person by time', () => {
    const days = () => [run(7, 6, 10), run(7, 7, 0), run(7, 22, 0), run(8, 6, 10), run(8, 7, 0), run(8, 22, 0),
        run(9, 6, 20), run(9, 7, 0), run(9, 9, 0)];
    test('each their own, nothing provisional', async (t) => {
        const h = home(days(), clock);
        const [a, s] = [await card(t, h, ALEX), await card(t, h, SAM)];
        const [alex, sam] = [await a.show(), await s.show()];
        assert.deepEqual(times(a.el), ['6', '22', '6', '22', '6', '9?']);
        assert.deepEqual(times(s.el), ['7', '7', '7', '9?']);
        // A place with one of their own shows that; the open one is one more.
        assert.equal(a.el._dailySessionList().at(-1).why, 'order_outside');
        assert.doesNotMatch(alex + sam, /tentative|provisional/);
        assert.equal(a.el._ownerAt(ms(9, 7, 2), 120), 'other');
        assert.equal(s.el._ownerAt(ms(9, 7, 2), 120), 'mine');
    });
    test('a part of the day without a time is not due and breaks no streak', async (t) => {
        const s = await card(t, home(days(), clock), SAM, { streak_min: 2 });
        const sam = await s.show();
        assert.match(sam, /week-place off[^"]*" title="[^"]*not with this brush/);
        assert.match(sam, /week-place evening off|week-place off/);
        assert.match(sam, /week-streak/);
        assert.match(sam, />?3 of 3/);
        const today = await (await card(t, home(days(), clock), SAM, { idle_view: 'today' })).show();
        assert.match(today, /1 of 1/);
        assert.match(today, /not with this brush/);
    });
    test('somebody else\'s unclear session makes no empty part of the day due', async (t) => {
        const list = [6, 7, 8, 9].map((d) => run(d, 7, 0)).concat([run(8, 14, 30), run(9, 14, 30)]);
        const s = await card(t, home(list, clock), SAM, { streak_min: 2 });
        const sam = await s.show();
        assert.deepEqual(times(s.el), ['7', '7', '7', '14?', '7', '14?']);
        assert.match(sam, /Brushed once a day, 4 days in a row/);
        const today = await (await card(t, home(list, clock), SAM, { idle_view: 'today' })).show();
        assert.match(today, /1 of 1/);
    });
    test('the panel in the header shows the times', async (t) => {
        const a = await card(t, home(days(), clock), ALEX);
        await a.show();
        a.el._toggleHeads();
        const open = await a.show();
        assert.match(open, /order-panel[\s\S]*By time[\s\S]*06:00 – 06:45[\s\S]*21:30 – 01:00[\s\S]*06:45 – 08:30[\s\S]*not with this brush/);
        assert.doesNotMatch(open, /brushes first|undefined/);
    });
    test('the card for everybody folds one person\'s pause, not two people', async (t) => {
        const c = await card(t, home([run(9, 6, 42), run(9, 6, 46), run(9, 7, 30, 60), run(9, 7, 32, 60)], clock), null);
        await c.show();
        assert.deepEqual(c.el._dailySessionList().map((s) => s.duration), [120, 120, 120]);
    });
});

describe('the order in the card editor', () => {
    async function editor(h, config = { person: ALEX }) {
        const Editor = await loadEditor();
        const el = new Editor();
        el.requestUpdate = () => {};
        const emitted = [];
        el.dispatchEvent = (ev) => { emitted.push(ev.detail.config); return true; };
        el.hass = h.hass;
        el.setConfig({ type: 'custom:toothbrush-card', device_id: 'dev1', ...config });
        el.render(); await pause();
        return { el, emitted, show: () => markup(el.render()) };
    }
    test('set up from nothing, saved once for the handle, not in the card', async () => {
        const h = home([], null);
        const { el, emitted, show } = await editor(h);
        assert.match(show(), /Shared brush/);
        assert.match(show(), /Add a second person/);
        el._draftRule({ mode: 'order' });
        el._changeRule([ALEX, SAM]);
        el._pickFewer(1, SAM);
        assert.match(show(), /Not saved yet/);
        await el._saveRule();
        assert.deepEqual(h.world.store, { mode: 'order', order: [ALEX, SAM], fewer: { 1: [SAM] }, times: {} });
        assert.match(show(), /Saved\./);
        assert.deepEqual(emitted, []);
    });
    test('times from nothing, tried out on the sessions the card holds', async (t) => {
        const h = home([run(7, 6, 10), run(7, 7, 10), run(7, 9, 10)], null);
        const { el, show } = await editor(h);
        assert.match(show(), /By time/);
        el._changeRule([ALEX, SAM]);
        assert.match(show(), /Enter at least one time for Alex/);
        el._setTime(ALEX, 'morning', 0, '06:00');
        assert.match(show(), /morning: Alex: enter a start and an end/);
        el._setTime(ALEX, 'morning', 1, '07:00');
        el._setTime(SAM, 'morning', 0, '06:30');
        el._setTime(SAM, 'morning', 1, '08:00');
        assert.match(show(), /morning: Alex and Sam overlap/);
        assert.match(show(), /save" disabled|disabled[^>]*>Save for all|Save for all cards/);
        el._setTime(SAM, 'morning', 0, '07:00');
        // The card beside the editor loads them, as far back as any before it:
        // of two lists for one handle the one reaching further is kept.
        await (await card(t, h, ALEX, { streak_min: 2 })).show();
        const text = show();
        assert.match(text, /Tried on the last sessions/);
        assert.match(text.replace(/<[^>]*>/g, ''), /Alex 1\s*Sam 1\s*Unclear 1/);
        assert.match(text, /rule-box unsaved[\s\S]*use “Save for all cards”/);
        assert.match(text, /<li>[^<]*9:10[^<]* · outside the times set<\/li>/);
        await el._saveRule();
        assert.deepEqual(h.world.store.times, { [ALEX]: { morning: ['06:00', '07:00'] }, [SAM]: { morning: ['07:00', '08:00'] } });
        // Over to the order and back: the times are still there.
        el._draftRule({ mode: 'order' });
        await el._saveRule();
        assert.equal(h.world.store.mode, 'order');
        assert.ok(h.world.store.times[SAM]);
    });
    test('shut once set up, in one line', async () => {
        const { el, show } = await editor(home([], clock));
        assert.match(show(), /By time · Alex, Sam/);
        assert.doesNotMatch(show(), /type="time"/);
        el._ruleOpen = true;
        assert.match(show(), /type="time"/);
    });
    test('order, choices and somebody taken out', async () => {
        const { el, show } = await editor(home([], three));
        el._moveInRule(0, 1);
        assert.deepEqual(el._shownRule().order, [SAM, ALEX, KIM]);
        el._pickFewer(2, SAM);
        assert.deepEqual(el._shownRule().fewer[2], [KIM, SAM]);
        el._pickFewer(2, null);
        assert.deepEqual(el._shownRule().fewer[2], []);
        el._pickFewer(2, KIM);
        assert.match(show(), /Choose as many people/);
        el._pickFewer(2, null);
        el._pickFewer(1, KIM);
        el._changeRule([SAM, ALEX]);
        assert.deepEqual(cleanRule(el._shownRule()), { mode: 'order', order: [SAM, ALEX], fewer: {}, times: {} });
    });
    test('a failed save says so and keeps the change', async () => {
        const h = home([], two);
        const { el, show } = await editor(h);
        el._changeRule([SAM, ALEX]);
        h.world.fail = true;
        await el._saveRule();
        assert.match(show(), /That did not work/);
        assert.deepEqual(el._shownRule().order, [SAM, ALEX]);
    });
    test('only an administrator can change it', async () => {
        const { el, show } = await editor(home([], two, { admin: false }));
        el._ruleOpen = true;
        assert.match(show(), /Only an administrator/);
        assert.doesNotMatch(show(), /Save for all cards/);
    });
    test('nothing of it on a card for everybody without a rule, or an old Home Assistant', async () => {
        assert.doesNotMatch((await editor(home([], null), {})).show(), /Shared brush/);
        assert.match((await editor(home([], null, { subscribe: false }))).show(), /2025\.12/);
    });
    test('another device starts over', async () => {
        const { el } = await editor(home([], two));
        el._changeRule([SAM, ALEX]);
        el.setConfig({ device_id: 'dev2', person: ALEX });
        assert.equal(el._ruleDraft, null);
        assert.equal(el._rule, undefined);
    });
});

test('every language has every text of the order, with its places kept', () => {
    const dir = new URL('../src/locales/', import.meta.url);
    const read = (f) => JSON.parse(readFileSync(new URL(f, dir), 'utf8'));
    const en = read('en.json');
    const keys = Object.keys(en).filter((k) => k.startsWith('order_') || k === 'week_streak_title_once' || k === 'config_person_hint_order');
    assert.ok(keys.length > 20);
    for (const f of readdirSync(dir)) {
        const texts = read(f);
        for (const k of keys) {
            assert.ok(texts[k], `${f} ${k}`);
            for (const place of en[k].match(/\{\w+\}/g) || []) assert.ok(texts[k].includes(place), `${f} ${k} ${place}`);
        }
    }
});

describe('the tile, today and week cards per person by time or order', () => {
    const days = () => [run(7, 6, 10), run(7, 7, 0), run(8, 6, 10), run(8, 7, 0), run(9, 6, 20), run(9, 7, 0)];
    test('tile: a part of the day without a time is not due', async (t) => {
        const tile = await (await card(t, home(days(), clock), SAM, { view: 'tile', streak_min: 2 })).show();
        assert.match(tile, /tile-name">Sam</);
        assert.match(tile, /1 of 1/);
        assert.match(tile, /week-place off" role="img" title="[^"]*not with this brush/);
        assert.match(tile, /Brushed once a day, 3 days in a row/);
        assert.doesNotMatch(tile, /week_place_off|undefined/);
    });
    test('tile: Alex has both, the evening still to come', async (t) => {
        const tile = await (await card(t, home(days(), clock), ALEX, { view: 'tile' })).show();
        assert.match(tile, /1 of 2/);
        assert.match(tile, /week-place open/);
    });
    test('tile: a session that may change hands has the dashed outline', async (t) => {
        const tile = await (await card(t, home([run(9, 20, 0)]), SAM, { view: 'tile' })).show();
        assert.match(tile, /week-pill[^"]*tentative/);
    });
    test('today and week card', async (t) => {
        for (const view of ['today', 'week']) {
            const shown = await (await card(t, home(days(), clock), SAM, { view })).show();
            assert.match(shown, view === 'today' ? /1 of 1/ : /3 of 3/);
            assert.match(shown, /not with this brush/);
            assert.match(shown, /order-btn/);
            assert.doesNotMatch(shown, /undefined/);
        }
    });
    test('without a rule they say what is to set up', async (t) => {
        for (const view of ['today', 'week']) {
            assert.match(await (await card(t, home(days(), null), SAM, { view })).show(), /order-hint/);
        }
    });
});

describe('a session given to somebody by hand', () => {
    const given = (s, person) => ({ ...s, person });

    test('by order: it stands, and the others are left to the rest', () => {
        const [a, b, c] = [run(8, 7, 0), run(8, 7, 20), run(8, 9, 0)];
        // The order was swapped: one correction puts both right.
        assert.deepEqual(who([given(a, SAM), b], two), [SAM, ALEX]);
        assert.deepEqual(who([a, given(b, ALEX)], two), [SAM, ALEX]);
        assert.deepEqual(who([given(a, SAM), given(b, SAM)], two), [SAM, SAM]);
        // More sessions than people: open until only one fits.
        assert.deepEqual(who([a, given(b, ALEX), c], two), [null, ALEX, null]);
        assert.deepEqual(who([given(a, ALEX), given(b, ALEX), c], two), [ALEX, ALEX, SAM]);
        assert.deepEqual(who([given(a, ALEX), given(b, SAM), c], two), [ALEX, SAM, null]);
        // Fewer than people: Alex and Kim are said to be the two.
        assert.deepEqual(who([given(a, KIM), b], three), [KIM, ALEX]);
        assert.deepEqual(who([given(a, SAM), b], three), [SAM, null]);
        assert.deepEqual(who([given(a, ALEX)], two), [ALEX]);
    });
    test('it is never provisional, and needs no rule', () => {
        const [s] = assignByOrder([given(run(9, 20, 0), ALEX)], two, NOW);
        assert.equal(s.who, ALEX);
        assert.ok(!s.tentative && !s.why);
        assert.deepEqual(who([given(run(8, 7, 0), SAM), run(8, 7, 20)], null), [SAM, null]);
    });
    test('by time: whatever the hour, and nobody else is touched', () => {
        const out = assignByTime([given(run(8, 6, 10), SAM), run(8, 7, 0), given(run(8, 14, 30), ALEX)], clock);
        assert.deepEqual(out.map((s) => s.who), [SAM, SAM, ALEX]);
        assert.ok(out.every((s) => !s.why));
    });
    test('a touch-up goes along, unless it was given to somebody else', () => {
        const [a, b] = [{ ...run(8, 7, 0), uid: 'a' }, { ...run(8, 7, 3, 20), uid: 'b' }];
        const [folded] = foldTouchUps([given(a, SAM), b]);
        assert.deepEqual([folded.duration, folded.person, sessionUids(folded)], [140, SAM, ['a', 'b']]);
        assert.equal(foldTouchUps([a, given(b, SAM)]).length, 2);
        assert.equal(foldTouchUps([given(a, ALEX), given(b, SAM)]).length, 2);
        assert.equal(foldTouchUps([given(a, SAM), given(b, SAM)]).length, 1);
    });
    test('no name for one part is no name for the session', () => {
        assert.deepEqual(sessionUids(foldTouchUps([{ ...run(8, 7, 0), uid: 'a' }, run(8, 7, 3, 20)])[0]), []);
        assert.deepEqual([sessionUids(null), sessionUids(run(8, 7, 0))], [[], []]);
    });
    test('a person the brush head names is not one given by hand', () => {
        const read = (source) => sessionsFromService({ status: 'ok', sessions: [{ started_at: '2026-12-08T06:00:00Z',
            duration: 120, session_uid: 'a', brushhead_serial: '04', person: SAM, person_source: source }] })[0];
        assert.deepEqual([read('brushhead').person, read('brushhead').uid], [undefined, 'a']);
        assert.equal(read('manual').person, SAM);
    });
    test('read only where the session has a name; a Sonicare says it of the head', () => {
        const row = { started_at: '2026-12-08T06:00:00Z', duration: 120, person: SAM };
        const read = (x) => sessionsFromService({ status: 'ok', sessions: [{ ...row, ...x }] })[0];
        assert.equal(read({ brushhead_serial: '04' }).person, undefined);
        assert.deepEqual([read({ session_uid: 'a' }).person, read({ session_uid: 'a' }).uid], [SAM, 'a']);
        assert.ok(!('person' in read({ session_uid: 'a', person: null })));
    });
    test('the session the card watched keeps both from the integration', () => {
        const [s] = mergeSession([{ ...run(9, 20, 0), uid: 'a', person: SAM }], { duration: 120, endedAt: ms(9, 20, 2), source: 'device' }, 120000);
        assert.deepEqual([s.uid, s.person], ['a', SAM]);
    });
});

describe('a Sonicare for Kids, which reads no brush head', () => {
    /** The same home with a Sonicare in it instead. */
    function sonicare(model, list, rule = two) {
        const h = home(list, rule);
        h.hass.devices.dev1 = { id: 'dev1', name: 'Sonicare', manufacturer: 'Philips', model, config_entries: ['ce1'] };
        for (const e of Object.values(h.hass.entities)) e.platform = 'philips_sonicare_ble';
        h.hass.entities['sensor.io_history'] = { entity_id: 'sensor.io_history', device_id: 'dev1',
            platform: 'philips_sonicare_ble', translation_key: 'session_history' };
        h.hass.states['sensor.io_history'] = { ...h.hass.states['sensor.io_time'], state: '2', attributes: {} };
        h.hass.services = { philips_sonicare_ble: { get_sessions: {}, assign_session: {} } };
        return h;
    }
    const list = () => [{ ...run(8, 7, 0), uid: 'a' }, { ...run(8, 7, 20), uid: 'b' }];

    for (const model of ['HX6340', 'HX6600', 'HX660BL', 'Sonicare4Kids']) {
        test(`${model}: by order, and put right by hand`, async (t) => {
            const h = sonicare(model, list());
            const c = await card(t, h, SAM);
            const html = await c.show();
            assert.deepEqual(c.el._dailySessionList().map((s) => [s.uid, !!s.unsure]), [['b', false]]);
            assert.match(html, /done-give/);
            assert.doesNotMatch(html, /brush head/i);
            assert.ok(await c.el._sendPerson(['b'], ALEX));
            assert.deepEqual(h.calls.at(-1).service_data, { entity_id: 'sensor.io_history', session_uid: 'b', person: ALEX });
            await c.show();
            assert.deepEqual(c.el._dailySessionList().map((s) => s.uid), ['a']);
        });
    }
    test('every other Sonicare goes by the brush head as before', async (t) => {
        for (const model of ['HX999X', 'HX742X', 'HX6100', undefined]) {
            const c = await card(t, sonicare(model, list()), SAM);
            assert.doesNotMatch(await c.show(), /done-give|order-btn/);
            assert.deepEqual(times(c.el), ['7?', '7?']);
        }
    });
    test('the editor offers the shared brush there only', async () => {
        const Editor = await loadEditor();
        const offers = (model) => {
            const ed = new Editor();
            ed.setConfig({ type: 'custom:toothbrush-card', device_id: 'dev1', person: SAM });
            ed.hass = sonicare(model, list()).hass;
            return [ed._filesHeads(), ed._usesOrder()];
        };
        assert.deepEqual(offers('HX6600'), [false, true]);
        assert.deepEqual(offers('HX999X'), [true, false]);
    });
});

describe('giving a session to somebody on the card', () => {
    const named = (list) => list.map((s, i) => ({ ...s, uid: `u${i}` }));
    const days = () => named([run(8, 7, 0), run(8, 7, 20), run(8, 20, 0), run(8, 20, 20), run(8, 20, 40), run(9, 7, 0), run(9, 7, 20)]);
    function handle(list = days(), rule = two, action = true) {
        const h = home(list, rule);
        if (action) h.hass.services.oralb_live.assign_session = {};
        return h;
    }
    const sent = (h) => h.calls.filter((c) => c.service === 'assign_session').map((c) => c.service_data);
    // The card adds listeners to the window while the list is open.
    const heard = new Map();
    const withWindow = (t) => {
        const had = globalThis.window;
        heard.clear();
        globalThis.window = Object.assign(Object.create(had ?? null), {
            addEventListener: (type, f) => heard.set(type, f),
            removeEventListener: (type, f) => { if (heard.get(type) === f) heard.delete(type); } });
        t.after(() => { globalThis.window = had; });
    };
    const last = (el) => el._dailySessionList().at(-1);
    async function opened(t, h, person = SAM, config = {}) {
        withWindow(t);
        const c = await card(t, h, person, config);
        await c.show();
        c.el._toggleGive(last(c.el));
        return c;
    }

    test('only where the integration takes it, and for a named session', async (t) => {
        withWindow(t);
        assert.match(await (await card(t, handle(), SAM)).show(), /done-give/);
        assert.doesNotMatch(await (await card(t, handle(days(), two, false), SAM)).show(), /done-give/);
        assert.doesNotMatch(await (await card(t, handle(days().map(({ uid, ...s }) => s)), SAM)).show(), /done-give/);
        assert.doesNotMatch(await (await card(t, handle(days(), null), SAM)).show(), /done-give/);
        assert.doesNotMatch(await (await card(t, handle(), null)).show(), /done-give/);
    });
    test('the list says who it is taken for, and how', async (t) => {
        const h = handle();
        const c = await opened(t, h);
        assert.match(await c.show(), /give-list[\s\S]*Alex[\s\S]*Sam[\s\S]*estimated[\s\S]*Automatic[\s\S]*by order/);
        await c.el._giveSession(SAM, last(c.el));
        assert.deepEqual(sent(h), [{ entity_id: 'sensor.io_time', session_uid: 'u6', person: SAM }]);
        assert.doesNotMatch(await c.show(), /give-list|give-done/);
        c.el._toggleGive(last(c.el));
        assert.match(await c.show(), /by hand/);
    });
    test('to somebody else: gone here, there on the other card, and back with undo', async (t) => {
        const h = handle();
        const c = await opened(t, h);
        await c.el._giveSession(ALEX, last(c.el));
        assert.match(await c.show(), /give-done[\s\S]*Alex[\s\S]*Saved[\s\S]*Undo/);
        // Of two sessions the other one is Sam's then.
        assert.equal(new Date(last(c.el).startedAt).getMinutes(), 0);
        const a = await card(t, h, ALEX);
        await a.show();
        assert.equal(new Date(last(a.el).startedAt).getMinutes(), 20);
        await c.el._undoGive();
        assert.deepEqual(sent(h).at(-1), { entity_id: 'sensor.io_time', session_uid: 'u6' });
        assert.doesNotMatch(await c.show(), /give-done/);
        assert.equal(new Date(last(c.el).startedAt).getMinutes(), 20);
    });
    test('an unclear one, and automatic again', async (t) => {
        withWindow(t);
        const h = handle();
        const c = await card(t, h, SAM);
        await c.show();
        const open = c.el._dailySessionList().find((s) => s.unsure);
        c.el._pickSession(open);
        assert.match(await c.show(), /done-give lit/);
        c.el._toggleGive(open);
        await c.el._giveSession(SAM, open);
        await c.show();
        const now = c.el._dailySessionList().find((s) => s.endedAt === open.endedAt);
        assert.deepEqual([now.who, now.unsure], [SAM, undefined]);
        c.el._toggleGive(now);
        await c.el._giveSession(null, now);
        await c.show();
        assert.ok(c.el._dailySessionList().find((s) => s.endedAt === open.endedAt).unsure);
    });
    test('a session with a touch-up is given whole', async (t) => {
        const h = handle(named([run(9, 7, 0), run(9, 7, 20), run(9, 7, 23, 20)]));
        const c = await opened(t, h);
        await c.el._giveSession(ALEX, last(c.el));
        assert.deepEqual(sent(h).map((d) => d.session_uid), ['u1', 'u2']);
    });
    test('a refusal is said, and nothing changes', async (t) => {
        const h = handle();
        const c = await opened(t, h);
        h.world.fail = true;
        await c.el._giveSession(ALEX, last(c.el));
        assert.match(await c.show(), /give-error/);
        assert.equal(last(c.el).person, undefined);
    });
    test('the same choice again sends nothing', async (t) => {
        const h = handle();
        const c = await opened(t, h);
        await c.el._giveSession(null, last(c.el));
        assert.deepEqual(sent(h), []);
        assert.equal(c.el._give, null);
    });
    test('the list closes: elsewhere, Escape, after a while, on another session, and when brushing starts', async (t) => {
        const h = handle();
        const c = await opened(t, h);
        const click = (...path) => heard.get('click')({ type: 'click', composedPath: () => path });
        const inside = { classList: { contains: (x) => x === 'give-list' } };
        click(inside, c.el);
        assert.ok(c.el._give);
        click({}, c.el);
        assert.equal(c.el._give, null);
        assert.equal(heard.size, 0);
        c.el._toggleGive(last(c.el));
        heard.get('keydown')({ type: 'keydown', key: 'Escape', composedPath: () => [] });
        assert.equal(c.el._give, null);
        // What is on the banner by then is not what the list was opened for.
        c.el._toggleGive(last(c.el));
        c.el._pickSession(c.el._dailySessionList()[0]);
        assert.doesNotMatch(await c.show(), /give-list/);
        c.el._pick = null;
        c.el._give.t -= 31_000;
        await c.show();
        assert.equal(c.el._give, null);
        c.el._toggleGive(last(c.el));
        h.hass.states['sensor.io_state'] = { ...h.hass.states['sensor.io_state'], state: 'running' };
        await c.show();
        assert.equal(c.el._give, null);
        assert.equal(heard.size, 0);
    });
    test('in the today and week cards too, for the session picked', async (t) => {
        withWindow(t);
        for (const view of ['today', 'week']) {
            const c = await card(t, handle(), SAM, { view });
            await c.show();
            c.el._pickSession(last(c.el));
            assert.match(await c.show(), /done-give/, view);
            c.el._toggleGive(last(c.el));
            await c.el._giveSession(ALEX, last(c.el));
            assert.match(await c.show(), /give-done/, view);
        }
    });
});
