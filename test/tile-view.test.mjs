// The one-row tile (view: tile): what its line says, and that it opens into
// the full card and closes again.
import { LINK_ICONS } from '../src/icons.js';
import test, { describe } from 'node:test';
import assert from 'node:assert/strict';
import { loadCard, loadEditor } from './helpers/replay.mjs';
import { markup } from './helpers/markup.mjs';
import { isOutside, tileNotice } from '../src/tile-view.js';
import { variantEntry } from '../src/card-picker.js';
import { formatDaysAgo } from '../src/locale.js';

const KEYS = { bridge: 'esp_bridge_alive', last: 'last_session', state: 'handle_state', battery: 'battery', wear: 'brushhead_wear', activity: 'activity',
    time: 'brushing_time', length: 'routine_length', sector: 'sector', pressure: 'pressure_state', ble: 'ble_connected' };
const HOUR = 3600_000;

async function tile(states = {}, config = {}, { linkChanged = Date.now(), sessions = [], record = {} } = {}) {
    const all = { state: 'standby', battery: '64', ble: 'on', ...states };
    const id = (k) => `${k === 'ble' ? 'binary_sensor' : 'sensor'}.s_${k}`;
    const Card = await loadCard();
    const el = new Card();
    const events = [];
    el.requestUpdate = () => {};
    el.dispatchEvent = (ev) => { events.push(ev); return true; };
    el.setConfig({ type: 'custom:toothbrush-card', device_id: 'dev1', view: 'tile', history_recap: false, ...config });
    el.hass = {
        language: 'en', locale: { language: 'en' },
        devices: { dev1: { id: 'dev1', name: 'Prestige', manufacturer: 'Philips', config_entries: ['ce1'] },
            head: { id: 'head', name: 'Head', via_device_id: 'dev1', config_entries: ['ce1'] } },
        entities: Object.fromEntries(Object.keys(all).map((k) => [id(k), {
            entity_id: id(k), device_id: k === 'wear' || k === 'ble' ? 'head' : 'dev1', platform: 'philips_sonicare_ble', translation_key: KEYS[k] }])),
        states: Object.fromEntries(Object.entries(all).map(([k, state]) => [id(k), {
            state, attributes: k === 'battery' ? { device_class: 'battery' } : k === 'last' ? record : {}, last_changed: new Date(k === 'ble' ? linkChanged : Date.now()).toISOString(),
            last_updated: new Date().toISOString() }])),
        callWS: async () => ({}),
    };
    if (sessions) el._dailySessionList = () => sessions;
    const show = () => markup(el.render());
    const line = () => /class="tile-line[^>]*>(.*?)<\/div>/s.exec(show())?.[1].replace(/<[^>]*>/g, '').trim();
    return { el, events, show, line };
}

describe('what a resting brush says', () => {
    const rest = { charging: false, battery: 64, headWear: 20, headDays: null, seenAt: NaN, now: 100 * 24 * HOUR };
    const say = (o) => tileNotice({ ...rest, ...o });

    test('nothing on an ordinary day', () => {
        assert.equal(say({}), null);
        assert.equal(say({ headWear: null }), null);
        assert.equal(say({ battery: NaN }), null);
    });
    test('low battery, a head that is due, and silence', () => {
        assert.equal(say({ battery: 15 }), 'battery');
        assert.equal(say({ battery: 16 }), null);
        assert.equal(say({ headWear: 95 }), 'head');
        assert.equal(say({ headWear: 94 }), null);
        assert.equal(say({ headWear: null, headDays: 0 }), 'head');
        assert.equal(say({ headWear: null, headDays: 1 }), null);
        assert.equal(say({ seenAt: rest.now - 49 * HOUR }), 'silent');
        assert.equal(say({ seenAt: rest.now - 47 * HOUR }), null);
    });
    test('the most pressing first', () => {
        assert.equal(say({ charging: true, battery: 5 }), 'charging');
        assert.equal(say({ battery: 5, headWear: 100, seenAt: 0 }), 'battery');
        assert.equal(say({ headWear: 100, seenAt: 0 }), 'head');
    });
});

describe('the tile', () => {
    test('counts the day at rest, without battery', async () => {
        const { line, show } = await tile();
        assert.equal(line(), 'Today · 0 of 2 brushed');
        assert.doesNotMatch(show(), /tile-battery|chips-row/);
        assert.equal(show().match(/week-place /g).length, 2);
    });
    test('three a day: a pill for midday too', async () => {
        const { line, show } = await tile({}, { daily_sessions: 3 });
        assert.equal(line(), 'Today · 0 of 3 brushed');
        const html = show();
        assert.equal(html.match(/week-place /g).length, 3);
        assert.equal(html.match(/aria-label="midday: /g).length, 1);
    });
    test('the zone, the mode and the time while brushing', async () => {
        const { show } = await tile({ state: 'run', time: '43', length: '120', sector: 'upper_right', pressure: 'optimal' });
        assert.match(show(), /tile with-bar active/);
        assert.match(show(), /tile-time">0:43</);
    });
    test('too hard is named, not only colored', async () => {
        const { line, show } = await tile({ state: 'run', time: '43', length: '120', pressure: 'too_high' });
        assert.equal(line(), 'too hard');
        assert.match(show(), /active hard/);
    });
    test('battery, head and silence take the line', async () => {
        assert.equal((await tile({ battery: '12' })).line(), 'Battery almost empty');
        assert.match((await tile({ battery: '12' })).show(), /tile-battery.*12%/s);
        assert.equal((await tile({ wear: '98' })).line(), 'Replace the brush head');
        const silent = await tile({ ble: 'off' }, {}, { linkChanged: Date.now() - 74 * HOUR });
        assert.equal(silent.line(), 'Last connected 3 days ago');
        assert.match(silent.show(), /link-badge off/);
    });
    test('a sleeping brush is an ordinary one', async () => {
        assert.equal((await tile({ ble: 'off' })).line(), 'Today · 0 of 2 brushed');
    });
    test('the connection is on the icon at all times, as in the header', async () => {
        for (const [states, kind] of [[{ ble: 'off' }, 'off'], [{ ble: 'on' }, 'on'],
            [{ ble: 'on', state: 'run', time: '43', length: '120' }, 'on'], [{ ble: 'on', battery: '12' }, 'on']]) {
            const html = (await tile(states)).show();
            assert.match(html, new RegExp(`link-badge ${kind}"`));
            assert.doesNotMatch(html, /link-badge path/);
        }
        assert.match((await tile({ ble: 'on', bridge: 'on' })).show(), /link-badge path on"/);
        assert.match((await tile({ ble: 'off', bridge: 'off' })).show(), /link-badge path off"/);
    });
    test('connecting stays one row', async () => {
        const { show, line } = await tile({ activity: 'initializing' });
        assert.equal(line(), 'Connecting…');
        assert.doesNotMatch(show(), /init-wrap/);
        assert.match(show(), /link-badge (on|off) linking"/);
        assert.ok(!show().includes(LINK_ICONS.off), 'not crossed out while connecting');
        assert.match(show(), /tile-pills/);
    });
    test('the verdict stands alone: no badge covers it', async () => {
        const last = { last: new Date(Date.now() - 5000).toISOString(), length: '120', time: '0', sector: 'no_sector' };
        const record = { duration_seconds: 124, target_duration_seconds: 120, routine_length: 120, pressure_seconds: 1, session_id: 9 };
        const face = (await tile(last, {}, { record })).show();
        assert.match(face, /class="tile-face"/);
        assert.doesNotMatch(face, /link-badge/);
        const plain = (await tile(last, { show_verdict: false }, { record })).show();
        assert.match(plain, /tile with-bar good/);
        assert.doesNotMatch(plain, /class="tile-face"/);
        assert.match(plain, /link-badge on"/);
    });
    test('counts the day with the teeth view as well', async () => {
        for (const config of [{ idle_view: 'teeth' }, { tooth_style: 'none' }]) {
            assert.equal((await tile({}, config)).line(), 'Today · 0 of 2 brushed');
        }
    });
    test('the card without the option is unchanged', async () => {
        const { el, show } = await tile({}, { view: undefined });
        assert.doesNotMatch(show(), /class="tile/);
        assert.doesNotMatch(show(), /tile-close/);
        assert.deepEqual([el.getCardSize(), el.getGridOptions()], [5, { columns: 12, min_columns: 6 }]);
    });
});

describe('opening the tile', () => {
    test('becomes the full card, asks a sections view for the width, and goes back', async () => {
        const { el, events, show } = await tile({}, { show_header: false });
        el.layout = 'grid'; Object.defineProperty(el, 'isConnected', { value: true });
        const listeners = new Set();
        const { addEventListener, removeEventListener } = globalThis;
        globalThis.addEventListener = (_, fn) => listeners.add(fn);
        globalThis.removeEventListener = (_, fn) => listeners.delete(fn);
        try {
            assert.deepEqual([el.getCardSize(), el.getGridOptions().columns], [1, 6]);
            el._openTile();
            assert.deepEqual([el.getCardSize(), el.getGridOptions().columns], [5, 12]);
            assert.match(show(), /card-header/, 'the header holds the button back, also with show_header: false');
            assert.match(show(), /tile-close/);
            const click = (...path) => listeners.forEach((fn) => fn({ composedPath: () => path }));
            click({ localName: 'div' }, el);
            click({ localName: 'ha-more-info-dialog' });
            assert.equal(el._tileOpen, true);
            click({ localName: 'div' });
            assert.equal(el._tileOpen, false);
            assert.equal(listeners.size, 0);
            assert.deepEqual(events.map((e) => e.type), ['card-updated', 'card-updated']);
        } finally {
            Object.assign(globalThis, { addEventListener, removeEventListener });
        }
    });
    test('a fixed height shows the details instead', async () => {
        const { el, events } = await tile({}, { grid_options: { columns: 6, rows: 1 } });
        el._openTile();
        assert.ok(!el._tileOpen);
        assert.deepEqual(events.map((e) => e.type), ['hass-more-info']);
    });
    test('a click in the card or in a dialog is not outside', () => {
        const card = {};
        assert.equal(isOutside(card, { composedPath: () => [card] }), false);
        assert.equal(isOutside(card, { composedPath: () => [{ localName: 'ha-dialog' }] }), false);
        assert.equal(isOutside(card, { composedPath: () => [{ localName: 'body' }] }), true);
    });
});

test('each entry in the card list hands out the card itself', () => {
    const stub = (variant) => variantEntry(class { static getStubConfig() { return { device_id: 'dev1' }; } }, variant).getStubConfig({});
    const card = { type: 'custom:toothbrush-card', device_id: 'dev1' };
    assert.deepEqual(stub('compact'), { ...card, tooth_style: 'none' });
    assert.deepEqual(stub('tile'), { ...card, view: 'tile' });
    assert.deepEqual(stub('today'), { ...card, view: 'today' });
    assert.deepEqual(stub('week'), { ...card, view: 'week' });
});

test('the editor writes the tile, and no key for the card', async () => {
    const Editor = await loadEditor();
    const el = new Editor();
    const sent = [];
    el.requestUpdate = () => {};
    el.dispatchEvent = (ev) => { sent.push(ev.detail.config); return true; };
    el.setConfig({ device_id: 'dev1' });
    el._viewChanged('tile');
    el._viewChanged('today');
    el._viewChanged('week');
    el._viewChanged('card');
    assert.deepEqual(sent.map((c) => c.view), ['tile', 'today', 'week', undefined]);
    assert.ok(!('view' in sent[3]));
});

test('days ago in the words of the language', () => {
    const now = 10 * 24 * HOUR;
    assert.equal(formatDaysAgo({ locale: { language: 'de' } }, now - 74 * HOUR, now), 'vor 3 Tagen');
    assert.equal(formatDaysAgo({ locale: { language: 'xx-invalid-tag-0' } }, now - 50 * HOUR, now), '2 days ago');
});
