// A shared handle that cannot tell its brush heads apart: whose session it
// was, by the order people brush in, kept once for all cards of the handle.

import test, { describe } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { loadCard, loadEditor } from './helpers/replay.mjs';
import { markup } from './helpers/markup.mjs';
import { assignByOrder, cleanRule, orderKey, usesOrder, watchRule } from '../src/brush-order.js';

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
                    started_at: at(s.startedAt), duration: s.duration, routine_length: 120 })) } };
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
        assert.match(await (await card(t, home(days(), null), ALEX)).show(), /Set who brushes first/);
        assert.match(await (await card(t, home(days()), KIM)).show(), /Kim is not in the brushing order/);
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
        el._changeRule([ALEX, SAM]);
        el._pickFewer(1, SAM);
        assert.match(show(), /Not saved yet/);
        await el._saveRule();
        assert.deepEqual(h.world.store, { order: [ALEX, SAM], fewer: { 1: [SAM] } });
        assert.match(show(), /Saved\./);
        assert.deepEqual(emitted, []);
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
        assert.deepEqual(cleanRule(el._shownRule()), { order: [SAM, ALEX], fewer: {} });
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
        const { show } = await editor(home([], two, { admin: false }));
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
    const keys = Object.keys(en).filter((k) => k.startsWith('order_') || k === 'config_person_hint_order');
    assert.ok(keys.length > 20);
    for (const f of readdirSync(dir)) {
        const texts = read(f);
        for (const k of keys) {
            assert.ok(texts[k], `${f} ${k}`);
            for (const place of en[k].match(/\{\w+\}/g) || []) assert.ok(texts[k].includes(place), `${f} ${k} ${place}`);
        }
    }
});
