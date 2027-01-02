// The week card (view: week) and the today card (view: today): the last seven
// days or today's sessions and nothing else, also while the brush runs,
// charges or connects.
import { LINK_ICONS } from '../src/icons.js';
import test, { describe } from 'node:test';
import assert from 'node:assert/strict';
import { loadCard, loadEditor } from './helpers/replay.mjs';
import { markup } from './helpers/markup.mjs';

// Wednesday 9 December 2026, 07:30 local time.
const NOW = new Date(2026, 11, 9, 7, 30, 0);
const at = (d, h, m) => new Date(2026, 11, d, h, m, 0).getTime();
const session = (d, h, m, duration = 120) => ({ duration, target: 120, endedAt: at(d, h, m), source: 'service', pressureSeconds: 1 });
const KEYS = { state: 'handle_state', battery: 'battery', activity: 'activity', time: 'brushing_time', length: 'routine_length' };

async function week(t, states = {}, config = {}, sessions = [session(8, 7, 5), session(8, 22, 5)], { now = NOW, callWS } = {}) {
    t.mock.timers.enable({ apis: ['Date'], now });
    const all = { state: 'standby', battery: '64', time: '0', length: '120', ...states };
    const Card = await loadCard();
    const el = new Card();
    el.requestUpdate = () => {};
    el.setConfig({ type: 'custom:toothbrush-card', device_id: 'dev1', view: 'week', history_recap: false, ...config });
    const calls = [];
    const hass = (s) => ({
        language: 'en', locale: { language: 'en' },
        devices: { dev1: { id: 'dev1', name: 'Prestige', manufacturer: 'Philips', config_entries: ['ce1'] } },
        entities: Object.fromEntries(Object.keys(s).map((k) => [`sensor.s_${k}`, {
            entity_id: `sensor.s_${k}`, device_id: 'dev1', platform: 'philips_sonicare_ble', translation_key: KEYS[k] }])),
        states: Object.fromEntries(Object.entries(s).map(([k, state]) => [`sensor.s_${k}`, {
            state, attributes: k === 'battery' ? { device_class: 'battery' } : {},
            last_changed: new Date().toISOString(), last_updated: new Date().toISOString() }])),
        callWS: async (q) => { calls.push(q); return callWS ? callWS(q) : {}; },
    });
    el.hass = hass(all);
    if (sessions !== undefined && sessions !== 'load') {
        el._maybeLoadDailyHistory = async () => {};
        el._daily = { ...el._daily, state: 'done', sessions, coverage: at(2, 0, 0) };
    }
    const show = () => markup(el.render());
    return { el, show, calls, set: (s) => { el.hass = hass({ ...all, ...s }); } };
}
const live = (html) => (html.match(/week-place live/g) || []).length;
const RUN = { state: 'run', time: '43' };

describe('the week card', () => {
    test('is the header and the week', async (t) => {
        const { el, show } = await week(t);
        const html = show();
        assert.match(html, /card-header/);
        assert.match(html, /week-grid/);
        assert.doesNotMatch(html, /chips-row|tooth-wrap|done-badge show|corner-/);
        assert.equal(live(html), 0);
        assert.equal(el.getCardSize(), 4);
        assert.deepEqual(el.getGridOptions(), { columns: 12, min_columns: 6 });
    });
    test('the header can be hidden', async (t) => {
        assert.doesNotMatch((await week(t, RUN, { show_header: false })).show(), /card-header|status-row/);
    });
    test('three a day: a row for midday, and three places a day due', async (t) => {
        const { el, show } = await week(t, {}, { daily_sessions: 3 }, [session(8, 7, 5), session(8, 12, 30), session(8, 22, 5)]);
        const html = show();
        assert.match(html, /3 of 18 brushed/);
        assert.equal(html.match(/class="week-row-icon"/g).length, 3);
        assert.match(html, /title="Tue midday · /);
        assert.equal(el.getCardSize(), 5);
    });
    test('stays while brushing, with a brush in the place of now', async (t) => {
        const html = (await week(t, RUN)).show();
        assert.match(html, /week-grid/);
        assert.doesNotMatch(html, /tooth-wrap|progress-wrap visible/);
        assert.equal(live(html), 1);
        assert.match(html, /week-place live today-col morning" role="img" title="[^"]*brushing right now/);
    });
    test('stays while charging and connecting', async (t) => {
        assert.match((await week(t, { state: 'charge' })).show(), /week-grid/);
        t.mock.timers.reset();
        const html = (await week(t, { state: 'off', activity: 'initializing' })).show();
        assert.match(html, /week-grid/);
        assert.doesNotMatch(html, /init-wrap|charging-wrap/);
        assert.match(html, /header-state">Connecting…</);
        assert.match(html, /link-badge (on|off) linking"/);
        assert.ok(!html.includes(LINK_ICONS.off), 'not crossed out while connecting');
    });
    test('whatever the full card would show at rest', async (t) => {
        for (const config of [{ idle_view: 'teeth' }, { idle_view: 'today' }, { tooth_style: 'none' }]) {
            assert.match((await week(t, {}, config)).show(), /week-grid/);
            t.mock.timers.reset();
        }
    });
    test('the result takes the brush\'s place as the session ends', async (t) => {
        const { show, set } = await week(t, { ...RUN, time: '118' });
        assert.equal(live(show()), 1);
        set({ state: 'run', time: '120' });
        show();
        set({ state: 'standby', time: '120' });
        const html = show();
        assert.equal(live(html), 0);
        assert.match(html, /week-place done today-col morning/);
        assert.doesNotMatch(html, /tooth-wrap|done-badge show/, 'no end screen');
    });
    test('a second time in the morning covers the result, and counts nothing', async (t) => {
        const before = [session(9, 7, 5)];
        const rest = (await week(t, {}, {}, before)).show();
        t.mock.timers.reset();
        const run = (await week(t, RUN, {}, before)).show();
        assert.equal(live(run), 1);
        const count = (html) => /class="daily-sum">(.*?)<\/div>/s.exec(html)[1].replace(/<[^>]*>/g, '').trim();
        assert.equal(count(run), count(rest));
    });
    test('begun before the change at 14:00 it stays in the morning', async (t) => {
        const html = (await week(t, RUN, {}, [], { now: new Date(2026, 11, 9, 14, 0, 20) })).show();
        assert.match(html, /week-place live today-col morning/);
    });
    test('an older week and a picked session stay while brushing', async (t) => {
        const { el, show, set } = await week(t);
        el._pageWeek(-1);
        set(RUN);
        assert.equal(live(show()), 0);
        assert.equal(el._weekPage, -1);
        el._weekToCurrent();
        el._pickSession(el._daily.sessions[1]);
        const html = show();
        assert.match(html, /done-badge show day/);
        assert.doesNotMatch(html, /done-open/, 'the teeth cannot be opened meanwhile');
    });
    test('a tap on a place shows its session, which opens and closes', async (t) => {
        const { el, show } = await week(t);
        assert.doesNotMatch(show(), /done-badge show/);
        el._pickSession(el._daily.sessions[0]);
        assert.match(show(), /done-badge show day[\s\S]*done-open/);
        el._openDailySession(el._daily.sessions[0]);
        const open = show();
        assert.match(open, /tooth-wrap/);
        assert.doesNotMatch(open, /week-grid|chips-row/);
        el._closeDailySession();
        assert.match(show(), /week-grid/);
    });
    test('without any data its places are unknown, not missed', async (t) => {
        const html = (await week(t, {}, {}, null)).show();
        assert.match(html, /week-place unknown/);
        assert.doesNotMatch(html, /week-place missed|week-place done/);
    });
    test('opened while brushing it loads, without the run still going', async (t) => {
        const row = (state, d, h, m, s) => ({ s: state, lu: new Date(2026, 11, d, h, m, s).getTime() / 1000 });
        const rows = [row('0', 8, 6, 0, 0), row('5', 8, 7, 0, 5), row('120', 8, 7, 2, 0), row('0', 8, 7, 3, 0),
            row('5', 9, 7, 29, 22), row('40', 9, 7, 29, 57)];
        const { el, show, calls } = await week(t, RUN, {}, 'load',
            { callWS: (q) => (q.type === 'history/history_during_period' ? { 'sensor.s_time': rows } : {}) });
        show();
        await new Promise((r) => setImmediate(r));
        await new Promise((r) => setImmediate(r));
        assert.ok(calls.length);
        assert.deepEqual(el._daily.sessions.map((s) => s.duration), [120]);
        assert.equal(live(show()), 1);
    });
    test('the legend explains the brush on this card only', async (t) => {
        const { el, show } = await week(t);
        el._legendOpen = true;
        assert.match(show(), /brushing right now/);
        t.mock.timers.reset();
        const full = await week(t, {}, { view: undefined });
        full.el._legendOpen = true;
        assert.doesNotMatch(full.show(), /brushing right now/);
    });
});

describe('the today card', () => {
    const today = (t, states, config, ...rest) => week(t, states, { view: 'today', ...config }, ...rest);
    // The rings in the order shown: 'live', 'full', 'stopped' or 'empty', with their text.
    const rings = (html) => [...html.matchAll(/class="daily-ring (\w+)"[\s\S]*?daily-ring-text">([^<]*)</g)].map((m) => `${m[1]} ${m[2].trim()}`);
    const sum = (html) => /class="daily-sum">(.*?)<\/div>/s.exec(html)[1].replace(/<[^>]*>/g, '').trim();

    test('is the header and today\'s rings', async (t) => {
        const { el, show } = await today(t, {}, {}, [session(9, 7, 5)]);
        const html = show();
        assert.match(html, /card-header/);
        assert.match(html, /today-card/);
        assert.doesNotMatch(html, /week-grid|chips-row|tooth-wrap|done-badge show|corner-/);
        assert.deepEqual(rings(html), ['full 2:00', 'empty –']);
        assert.equal(el.getCardSize(), 4);
    });
    test('the ring of now fills up while brushing, with the time', async (t) => {
        const { show, set } = await today(t, { ...RUN, time: '30' }, {}, []);
        const offset = () => Number(/daily-arc"[^>]*stroke-dashoffset="([\d.]+)"/.exec(show())[1]) / (2 * Math.PI * 44);
        assert.deepEqual(rings(show()), ['live 0:30', 'empty –']);
        assert.doesNotMatch(show(), /tooth-wrap|progress-wrap visible/);
        assert.ok(Math.abs(offset() - 0.75) < 0.001);
        set({ state: 'run', time: '150' });
        assert.deepEqual(rings(show()), ['live 2:30', 'empty –']);
        assert.equal(offset(), 0, 'full, not over');
    });
    test('nothing drawn at 0:00', async (t) => {
        const html = (await today(t, { state: 'run', time: '0' }, {}, [])).show();
        assert.deepEqual(rings(html), ['live 0:00', 'empty –']);
        assert.doesNotMatch(html, /daily-arc/);
    });
    test('the result takes its place as the session ends', async (t) => {
        const { show, set } = await today(t, { ...RUN, time: '118' }, {}, []);
        show();
        set({ state: 'run', time: '120' });
        show();
        set({ state: 'standby', time: '120' });
        const html = show();
        assert.deepEqual(rings(html), ['full 2:00', 'empty –']);
        assert.doesNotMatch(html, /tooth-wrap|done-badge show/, 'no end screen');
    });
    test('a second time in the morning gets a ring of its own, and counts nothing', async (t) => {
        const before = [session(9, 7, 5)];
        const rest = sum((await today(t, {}, {}, before)).show());
        t.mock.timers.reset();
        const html = (await today(t, RUN, {}, before)).show();
        assert.deepEqual(rings(html), ['full 2:00', 'live 0:43', 'empty –']);
        assert.equal(sum(html), rest);
    });
    test('with another goal it takes the next free ring, or one more', async (t) => {
        assert.deepEqual(rings((await today(t, RUN, { daily_sessions: 4 }, [session(9, 7, 5)])).show()),
            ['full 2:00', 'live 0:43', 'empty –', 'empty –']);
        t.mock.timers.reset();
        assert.deepEqual(rings((await today(t, RUN, { daily_sessions: 1 }, [session(9, 7, 5)])).show()),
            ['full 2:00', 'live 0:43']);
    });
    test('three a day: at noon the midday ring fills up', async (t) => {
        const html = (await today(t, RUN, { daily_sessions: 3 }, [session(9, 7, 5)], { now: new Date(2026, 11, 9, 12, 0) })).show();
        assert.deepEqual(rings(html), ['full 2:00', 'live 0:43', 'empty –']);
        assert.equal(html.match(/class="daily-part"/g).length, 3);
    });
    test('after midnight it is still yesterday\'s evening', async (t) => {
        const html = (await today(t, RUN, {}, [session(8, 7, 5)], { now: new Date(2026, 11, 9, 0, 30) })).show();
        assert.deepEqual(rings(html), ['full 2:00', 'live 0:43']);
    });
    test('an earlier day has no running session, and stays', async (t) => {
        const { el, show, set } = await today(t);
        el._dayPage = -1;
        el._dayPagedAt = Date.now();
        set(RUN);
        assert.deepEqual(rings(show()), ['full 2:00', 'full 2:00']);
    });
    test('stays while charging and connecting, whatever the full card would show', async (t) => {
        for (const [states, config] of [[{ state: 'charge' }], [{ state: 'off', activity: 'initializing' }],
            [{}, { idle_view: 'week' }], [{}, { tooth_style: 'none' }]]) {
            const html = (await today(t, states, config)).show();
            assert.match(html, /daily-rings/);
            assert.doesNotMatch(html, /init-wrap|charging-wrap|week-grid/);
            assert.equal(/header-state">Connecting…</.test(html), states.activity === 'initializing');
            assert.equal(/link-badge \w+ linking"/.test(html), states.activity === 'initializing');
            t.mock.timers.reset();
        }
    });
    test('without any data the morning gone by is unknown, not missed', async (t) => {
        const html = (await today(t, {}, {}, null, { now: new Date(2026, 11, 9, 15, 0) })).show();
        assert.match(html, /daily-slot unknown/);
        assert.doesNotMatch(html, /daily-slot missed/);
    });
    test('the legend explains the running ring on this card only', async (t) => {
        const { el, show } = await today(t);
        el._legendOpen = true;
        assert.match(show(), /key-ring live[\s\S]*brushing right now/);
        t.mock.timers.reset();
        const full = await today(t, {}, { view: undefined, idle_view: 'today' });
        full.el._legendOpen = true;
        assert.doesNotMatch(full.show(), /brushing right now/);
    });
});

for (const view of ['week', 'today']) test(`the editor leaves out what the ${view} card does not have, and keeps it in the config`, async () => {
    const Editor = await loadEditor();
    const el = new Editor();
    el.requestUpdate = () => {};
    el.dispatchEvent = () => true;
    el.hass = { language: 'en', devices: { dev1: { id: 'dev1', name: 'B' } }, entities: {}, states: {} };
    el.setConfig({ device_id: 'dev1', active_color: '#123456', idle_view: 'teeth' });
    const absent = />Tooth colors<|class="sector-list"|\bsector-revisit-hint"/;
    assert.match(markup(el.render()), absent);
    el._viewChanged(view);
    const html = markup(el.render());
    assert.doesNotMatch(html, absent);
    assert.equal((html.match(/ha-switch/g) || []).length > 0, true);
    assert.deepEqual([el._config.active_color, el._config.idle_view], ['#123456', 'teeth']);
});
