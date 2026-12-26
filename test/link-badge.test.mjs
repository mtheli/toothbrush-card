// The badges on the header icon: how the card hears from the handle.

import test, { describe } from 'node:test';
import assert from 'node:assert/strict';
import { loadCard } from './helpers/replay.mjs';
import { markup } from './helpers/markup.mjs';
import { PATH_ICONS } from '../src/icons.js';

async function header(states, { attributes = {}, platform = 'philips_sonicare_ble', key = 'handle_state' } = {}) {
    const keys = { 'sensor.s_state': key, 'sensor.s_battery': 'battery', 'sensor.s_activity': 'activity',
        'binary_sensor.s_ble': 'ble_connected', 'binary_sensor.s_bridge': 'esp_bridge_alive',
        'binary_sensor.s_gateway': 'mqtt_gateway_online', 'sensor.s_history': 'session_history' };
    const all = { 'sensor.s_state': 'standby', 'sensor.s_battery': '93', ...states };
    const Card = await loadCard();
    const el = new Card();
    el.requestUpdate = () => {};
    el.setConfig({ type: 'custom:toothbrush-card', device_id: 'dev1', history_recap: false });
    el.hass = {
        language: 'en', locale: { language: 'en' },
        devices: {
            dev1: { id: 'dev1', name: 'Sonicare', manufacturer: 'Philips', config_entries: ['ce1'] },
            conn: { id: 'conn', name: 'Bridge', config_entries: ['ce1'] },
        },
        entities: Object.fromEntries(Object.keys(all).map((id) => [id, {
            entity_id: id, device_id: id.startsWith('binary_sensor') ? 'conn' : 'dev1', platform, translation_key: keys[id],
        }])),
        states: Object.fromEntries(Object.entries(all).map(([id, state]) => [id, {
            state, attributes: attributes[id] ?? {}, last_changed: null, last_updated: new Date().toISOString(),
        }])),
        callWS: async () => ({}),
    };
    const html = markup(el.render());
    const badge = (cls) => new RegExp(`class="link-badge ${cls}"[^>]*aria-label="([^"]*)".*?d="([^"]*)"`, 's').exec(html);
    const main = badge('(on|near|off|reading)'), path = badge('path (on|off)');
    return { kind: main?.[1], says: main?.[2], state: /header-state">([^<]*)</.exec(html)?.[1],
        path: path && [path[1], path[2], Object.keys(PATH_ICONS).find((k) => PATH_ICONS[k] === path[3])] };
}
const BLE = 'binary_sensor.s_ble', BRIDGE = 'binary_sensor.s_bridge', GATEWAY = 'binary_sensor.s_gateway';

describe('the badge on the header icon', () => {
    test('connected or not', async () => {
        assert.deepEqual(await header({ [BLE]: 'on' }).then(({ kind, says }) => [kind, says]), ['on', 'Bluetooth connected']);
        assert.deepEqual(await header({ [BLE]: 'off' }).then(({ kind, says }) => [kind, says]), ['off', 'No Bluetooth connection']);
    });

    test('says when live data comes in', async () => {
        const { kind, says, path } = await header({ 'sensor.s_state': 'run', [BLE]: 'on', [BRIDGE]: 'on' });
        assert.deepEqual([kind, says], ['on', 'Live data over Bluetooth']);
        assert.deepEqual(path, ['on', 'ESP bridge carrying live data', 'bridge']);
    });

    test('stored sessions being read', async () => {
        const reading = await header({ [BLE]: 'on', 'sensor.s_history': '3' },
            { attributes: { 'sensor.s_history': { fetching: true } } });
        assert.deepEqual([reading.kind, reading.says], ['reading', 'Reading stored sessions over Bluetooth']);
    });

    test('a second badge only where the brush is reached through something', async () => {
        assert.equal((await header({ [BLE]: 'on' })).path, null);
        assert.deepEqual((await header({ [BLE]: 'on', [BRIDGE]: 'on' })).path, ['on', 'ESP bridge online', 'bridge']);
        assert.deepEqual((await header({ [BLE]: 'on', [GATEWAY]: 'on' })).path, ['on', 'MQTT gateway online', 'gateway']);
    });

    test('a sleeping brush does not grey out its bridge', async () => {
        const { kind, path } = await header({ [BLE]: 'off', [BRIDGE]: 'on' });
        assert.deepEqual([kind, path[0]], ['off', 'on']);
    });

    test('offline is grey and crossed out, and the line under the name stays', async () => {
        const usual = (await header({ [BLE]: 'off' })).state;
        for (const down of ['off', 'unavailable']) {
            for (const [id, text, icon] of [[BRIDGE, 'ESP bridge offline', 'bridge_off'], [GATEWAY, 'MQTT gateway offline', 'gateway_off']]) {
                const { kind, state, path } = await header({ [BLE]: 'off', [id]: down });
                assert.deepEqual([kind, state, path], ['off', usual, ['off', text, icon]]);
            }
        }
    });

    test('shows while the card is still connecting', async () => {
        const { kind, state, path } = await header({ 'sensor.s_activity': 'initializing', [BLE]: 'off', [BRIDGE]: 'off' });
        assert.deepEqual([kind, state, path[0]], ['off', undefined, 'off']);
        assert.equal((await header({ 'sensor.s_activity': 'syncing', [BLE]: 'on' })).kind, 'reading');
    });

    test('an Oral-B with a charging station', async () => {
        const via = (data_source) => header({ 'sensor.s_state': 'running' }, { platform: 'oralb_live', key: 'toothbrush_state',
            attributes: { 'sensor.s_state': { charger_address: 'AA', data_source } } });
        const live = await via('charger_bridge');
        assert.match(live.says, /to the charging station$/);
        assert.deepEqual(live.path, ['on', 'Live data via the charging station', 'charger']);
        assert.deepEqual((await via('ble')).path, ['on', 'Charging station paired', 'charger']);
    });

    const oralB = (attributes, state = 'idle') => header({ 'sensor.s_state': state },
        { platform: 'oralb_live', key: 'toothbrush_state', attributes: { 'sensor.s_state': attributes } })
        .then(({ kind, says }) => [kind, says]);
    const NEAR = ['near', 'In reach, not connected'];

    test('an Oral-B heard from is not called connected', async () => {
        assert.deepEqual(await oralB({ live_connection: false, data_source: 'advertisement' }), NEAR);
        assert.deepEqual(await oralB({ live_connection: false, data_source: 'advertisement' }, 'running'), NEAR);
        assert.deepEqual(await oralB({ live_connection: true, data_source: 'direct_brush' }), ['on', 'Bluetooth connected']);
        // An older Oral-B Live does not say.
        assert.deepEqual(await oralB({}), ['on', 'Bluetooth connected']);
    });

    test('its charging station holds the connection', async () => {
        assert.equal((await oralB({ live_connection: false, charger_address: 'AA', data_source: 'charger_bridge' }))[0], 'on');
    });

    test('a state it only retained says nothing about now', async () => {
        assert.equal((await oralB({ live_connection: false, assumed_state: true }))[0], 'off');
        assert.equal((await oralB({ live_connection: false }, 'unknown'))[0], 'off');
    });

    test('an integration that never holds a connection', async () => {
        const { kind, says } = await header({}, { platform: 'oralb', key: 'toothbrush_state' });
        assert.deepEqual([kind, says], NEAR);
    });
});
