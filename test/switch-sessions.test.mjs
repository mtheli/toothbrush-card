// Sessions of a brush that only says brushing or not: Xiaomi and the GUM
// Playbrush. They come from the recorded history of that switch.

import test, { describe } from 'node:test';
import assert from 'node:assert/strict';
import { findDeviceEntities, isMainStateEntity } from '../src/toothbrush-card.js';
import { sessionsFromSwitch } from '../src/daily-history.js';
import { usesOrder } from '../src/brush-order.js';
import { loadCard } from './helpers/replay.mjs';
import { markup } from './helpers/markup.mjs';
import { gumHass, gumId } from './helpers/gum-integration.mjs';

const ws = (s, at) => ({ s, lu: at });
// Wednesday 9 December 2026, 18:00 local time.
const NOW = new Date(2026, 11, 9, 18, 0, 0);
const at = (d, h, m, s = 0) => new Date(2026, 11, d, h, m, s).getTime() / 1000;
const iso = (...a) => new Date(at(...a) * 1000).toISOString();

describe('sessions from a brushing switch', () => {
    const T = 1_800_000_000;
    const read = (rows, options) => sessionsFromSwitch(rows, 10, options)
        .map((s) => [s.duration, s.endedAt / 1000 - T]);

    test('each run from on to off', () => {
        assert.deepEqual(read([ws('off', T), ws('on', T + 100), ws('off', T + 222), ws('on', T + 900), ws('off', T + 1020)]),
            [[122, 222], [120, 1020]]);
    });
    test('a start written twice, and a gap in between, are one run', () => {
        assert.deepEqual(read([ws('on', T), ws('unavailable', T + 30), ws('on', T + 40), ws('off', T + 120)]), [[120, 120]]);
    });
    test('a missed end, a run still going and a short blip are none', () => {
        assert.deepEqual(read([ws('on', T), ws('off', T + 40000)]), []);
        assert.deepEqual(read([ws('on', T)]), []);
        assert.deepEqual(read([ws('on', T), ws('off', T + 5)]), []);
    });
    test('a missed end does not take the next session with it', () => {
        assert.deepEqual(read([ws('on', T), ws('unavailable', T + 400), ws('on', T + 40000), ws('off', T + 40120)]), [[120, 40120]]);
        const open = [ws('on', T), ws('unavailable', T + 30)];
        assert.deepEqual(read([...open, ws('on', T + 40000), ws('off', T + 40120)], { windowStart: T * 1000 }), [[120, 40120]]);
        // Soon after it can still be the run that was going.
        assert.deepEqual(read([...open, ws('on', T + 60), ws('off', T + 90)], { windowStart: T * 1000 }), []);
    });
    test('the gap counts from the start the integration worked out', () => {
        // Found 20 s late, 75 s after the run before: 55 s to the integration.
        const rows = [ws('on', T), ws('off', T + 70), ws('on', T + 145), ws('off', T + 175)];
        const told = (second) => ({ gapS: 60, durationAt: (ms) => (ms / 1000 === T + 70 ? 70 : second) });
        assert.deepEqual(read(rows, told(120)), [[120, 175]]);
        // Only 5 s late: a session of its own.
        assert.deepEqual(read(rows, told(35)), [[70, 70], [35, 175]]);
    });
    test('Home Assistant started during a run: when it ended is not known', () => {
        assert.deepEqual(read([ws('on', T), ws('unavailable', T + 60), ws('off', T + 340), ws('on', T + 900), ws('off', T + 1020)]), [[120, 1020]]);
    });
    test('already on as the window opens: its length is not known', () => {
        assert.deepEqual(read([ws('on', T), ws('off', T + 60)], { windowStart: T * 1000 }), []);
    });
    test('runs close together are one only where the integration counts them so', () => {
        const rows = [ws('on', T), ws('off', T + 70), ws('on', T + 90), ws('off', T + 140)];
        assert.deepEqual(read(rows, { gapS: 60 }), [[120, 140]]);
        assert.equal(read(rows).length, 2);
    });
    test('the figure of the integration counts, where it wrote one', () => {
        const rows = [ws('on', T), ws('off', T + 110)];
        assert.deepEqual(read(rows, { durationAt: () => 120 }), [[120, 110]]);
        assert.deepEqual(read(rows, { durationAt: () => NaN }), [[110, 110]]);
    });
});

async function card(hass, config = {}) {
    const Card = await loadCard();
    const el = new Card();
    el.requestUpdate = () => {};
    el.setConfig({ type: 'custom:toothbrush-card', device_id: 'dev1', idle_view: 'teeth', streak_min: 0, ...config });
    el.hass = hass;
    return el;
}
async function settle(el) {
    el.render();
    for (let i = 0; i < 4; i++) await new Promise((r) => setImmediate(r));
    return markup(el.render());
}

describe('gum entities', () => {
    for (const reversed of [false, true]) {
        test(`each reading in its place, registry ${reversed ? 'reversed' : 'in order'}`, () => {
            const ids = findDeviceEntities(gumHass({ reversed }), 'dev1');
            assert.equal(ids.integration, 'gum');
            assert.equal(ids.base_entity, gumId('brushing'));
            assert.equal(ids.brushing_switch, gumId('brushing'));
            assert.equal(ids.battery, gumId('battery'));
            assert.equal(ids.pressure_state, gumId('pressure_level'));
            assert.equal(ids.charging, gumId('charging'));
            assert.equal(ids.ble_connected, gumId('connected'));
            assert.equal(ids.last_session, gumId('last_brushed'));
            assert.equal(ids.last_session_duration, gumId('last_session'));
            // The time of the last run or of the day is no running clock.
            assert.equal(ids.duration, null);
            assert.equal(ids.pressure, null);
            assert.ok(usesOrder(ids));
        });
    }
    test('offered in the editor by its switch alone', () => {
        const all = Object.values(gumHass().entities).filter(isMainStateEntity);
        assert.deepEqual(all.map((e) => e.entity_id), [gumId('brushing')]);
    });
});

describe('a Playbrush on the card', () => {
    const running = (pressure, since = 45) => gumHass({
        values: { brushing: 'on', connected: 'on', pressure_level: pressure, pressure: '40' },
        changed: { brushing: new Date(Date.now() - since * 1000).toISOString() },
    });
    test('counts from the moment it was switched on', async (t) => {
        t.mock.timers.enable({ apis: ['Date'], now: NOW });
        assert.match(markup((await card(running('light'))).render()), /0:45/);
    });
    test('found a few seconds in, it counts from the start', async (t) => {
        t.mock.timers.enable({ apis: ['Date'], now: NOW });
        const el = await card(gumHass({ values: { today_time: '100' } }));
        el.render();
        // The figure of the day comes first, with the nine seconds in it.
        const on = new Date(Date.now() - 20000).toISOString();
        const state = (brushing, today, written) => gumHass({
            values: { brushing, today_time: String(today) }, changed: { brushing: on, today_time: written } });
        el.hass = state('on', 109, on);
        assert.match(markup(el.render()), /0:29/);
        el.hass = state('on', 124, new Date(Date.now() - 5000).toISOString());
        assert.match(markup(el.render()), /0:29/);
        // Opened in the middle: what stood there before is not known.
        assert.match(markup((await card(state('on', 109, on))).render()), /0:20/);
    });
    test('a brushing the card slept through is not added to the next one', async (t) => {
        t.mock.timers.enable({ apis: ['Date'], now: NOW });
        const el = await card(gumHass());
        el.render();
        t.mock.timers.tick(3600_000);
        const now = new Date().toISOString();
        el.hass = gumHass({ values: { brushing: 'on', today_time: '129', last_session: '120' },
            changed: { brushing: now, today_time: now, last_session: new Date(Date.now() - 1800_000).toISOString() } });
        assert.match(markup(el.render()), /0:00/);
    });
    test('the first one of a day is not read against the day before', async (t) => {
        t.mock.timers.enable({ apis: ['Date'], now: NOW });
        const el = await card(gumHass({ values: { today_time: '240' } }));
        el.render();
        t.mock.timers.tick(13 * 3600_000);
        const now = new Date().toISOString();
        el.hass = gumHass({ values: { brushing: 'on', today_time: '9' }, changed: { brushing: now, today_time: now } });
        assert.match(markup(el.render()), /0:09/);
    });
    test('a dropped connection: it counts on, and ends with the integration\'s own sum', async (t) => {
        t.mock.timers.enable({ apis: ['Date'], now: NOW });
        const back = (s) => new Date(NOW.getTime() + s * 1000).toISOString();
        const state = (brushing, today, since, written, extra = {}) => gumHass({
            values: { brushing, today_time: String(today), ...extra },
            changed: { brushing: back(since), today_time: back(written),
                last_session: extra.last_brushed || back(-3600), last_brushed: extra.last_brushed || back(-3600) } });
        const el = await card(gumHass({ values: { today_time: '100' } }));
        el.render();
        el.hass = state('on', 100, 0, 0);
        t.mock.timers.tick(70_000);
        el.hass = state('on', 170, 0, 70);
        assert.match(markup(el.render()), /1:10/);
        const first = { last_session: '70', last_brushed: back(70) };
        el.hass = state('off', 170, 70, 70, first);
        t.mock.timers.tick(5_000);
        el.render();
        // Back again, the figure of the day not moved yet.
        el.hass = state('on', 170, 75, 70, first);
        assert.match(markup(el.render()), /1:10/);
        t.mock.timers.tick(50_000);
        el.hass = state('on', 220, 75, 125, first);
        assert.match(markup(el.render()), /2:00/);
        el.hass = state('off', 221, 125, 125, { last_session: '123', last_brushed: back(125) });
        el.render();
        assert.match(markup(el.render()), /2:03/);
        assert.equal(el._completedDuration, 123);
        assert.equal(el._completedSource, 'device');
    });
    test('only hard is too hard; raw levels do not reach the chip', async (t) => {
        t.mock.timers.enable({ apis: ['Date'], now: NOW });
        for (const level of ['none', 'light', 'medium']) {
            assert.match(markup((await card(running(level))).render()), /Pressure[^]{0,80}Normal/);
        }
        assert.match(markup((await card(running('hard'))).render()), /Pressure[^]{0,80}High/);
        assert.match(markup((await card(gumHass())).render()), /Pressure[^]{0,80}–/);
    });
    test('the recap is the integration\'s own account, dated by its end', async (t) => {
        t.mock.timers.enable({ apis: ['Date'], now: NOW });
        const el = await card(gumHass({
            values: { last_session: '124', last_brushed: iso(9, 17, 55) },
            changed: { last_session: iso(9, 17, 55), last_brushed: iso(9, 17, 55) },
        }));
        const text = await settle(el);
        assert.equal(el._completedAt, at(9, 17, 55) * 1000);
        assert.equal(el._completedDuration, 124);
        assert.match(text, /2:04/);
    });
    test('a short run later does not shorten the session before it', async (t) => {
        t.mock.timers.enable({ apis: ['Date'], now: NOW });
        const el = await card(gumHass({
            values: { last_session: '12', last_brushed: iso(9, 17, 40) },
            changed: { last_session: iso(9, 17, 55), last_brushed: iso(9, 17, 40) },
        }), { history_recap: false });
        await settle(el);
        assert.ok(!el._completed);
    });
    test('the week: one session per brushing, as long as the integration says', async (t) => {
        t.mock.timers.enable({ apis: ['Date'], now: NOW });
        const el = await card(gumHass({ history: {
            brushing: [ws('off', at(1, 0, 0)),
                ws('on', at(8, 7, 0)), ws('off', at(8, 7, 1, 58)),
                // The link dropped in between.
                ws('on', at(8, 20, 0)), ws('off', at(8, 20, 1)), ws('on', at(8, 20, 1, 20)), ws('off', at(8, 20, 2, 30))],
            last_session: [ws('unknown', at(1, 0, 0)), ws('121', at(8, 7, 1, 58)), ws('60', at(8, 20, 1)), ws('130', at(8, 20, 2, 30))],
            pressure_level: [ws('none', at(1, 0, 0)), ws('hard', at(8, 7, 0, 30)), ws('light', at(8, 7, 1, 30)), ws('none', at(8, 7, 1, 58))],
        } }), { idle_view: 'week' });
        const text = await settle(el);
        assert.deepEqual(el._daily.sessions.map((s) => s.duration), [121, 130]);
        assert.equal(el._daily.sessions[0].pressureSeconds, 60);
        assert.match(text, /Last 7 days/);
    });
});

describe('a Xiaomi week', () => {
    test('comes from the recorded history of its switch', async (t) => {
        t.mock.timers.enable({ apis: ['Date'], now: NOW });
        const id = 'binary_sensor.mi_toothbrush';
        const hass = {
            language: 'en', locale: { language: 'en', time_format: '24' }, services: {},
            devices: { dev1: { id: 'dev1', name: 'Mi', config_entries: ['ce1'] } },
            entities: { [id]: { entity_id: id, device_id: 'dev1', platform: 'xiaomi_ble' } },
            states: { [id]: { state: 'off', attributes: {}, last_changed: iso(9, 17, 52, 5), last_updated: iso(9, 17, 52, 5) } },
            // Only what was asked for, as Home Assistant answers.
            callWS: async (m) => (m.entity_ids?.includes(id) ? { [id]: [ws('off', Date.parse(m.start_time) / 1000),
                ...[ws('on', at(8, 7, 0)), ws('off', at(8, 7, 2)), ws('on', at(9, 17, 50)), ws('off', at(9, 17, 52, 5))]
                    .filter((row) => row.lu * 1000 > Date.parse(m.start_time))] } : {}),
        };
        const el = await card(hass, { idle_view: 'week' });
        const text = await settle(el);
        assert.deepEqual(el._daily.sessions.map((s) => s.duration), [120, 125]);
        // Opened afterwards, the card still knows the last one.
        assert.equal(el._completedDuration, 125);
        assert.equal(el._completedAt, at(9, 17, 52, 5) * 1000);
        assert.match(text, /Last 7 days/);
    });
});

test('the recap leaves out a session its window cuts in two', async (t) => {
    t.mock.timers.enable({ apis: ['Date'], now: NOW });
    const el = await card(gumHass());
    const ids = { brushing_switch: 'binary_sensor.t', integration: 'xiaomi_ble' };
    let from;
    const hass = { states: {}, callWS: async (m) => {
        from = Date.parse(m.start_time) / 1000;
        return { 'binary_sensor.t': [ws('on', from), ws('off', from + 60)] };
    } };
    const { sessions } = await el._recapHistory(hass, el.config, ids);
    assert.ok(from > 0);
    assert.deepEqual(sessions, []);
});
