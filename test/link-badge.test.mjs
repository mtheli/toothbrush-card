// The badge on the header icon: how the card hears from the handle.

import test, { describe } from 'node:test';
import assert from 'node:assert/strict';
import { loadCard } from './helpers/replay.mjs';
import { markup } from './helpers/markup.mjs';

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
    const badge = /class="link-badge ([a-z]+)"[^>]*aria-label="([^"]*)"/.exec(html);
    return { kind: badge?.[1], says: badge?.[2], state: /header-state">([^<]*)</.exec(html)?.[1] };
}
const BLE = 'binary_sensor.s_ble', BRIDGE = 'binary_sensor.s_bridge', GATEWAY = 'binary_sensor.s_gateway';

describe('the badge on the header icon', () => {
    test('connected or not', async () => {
        assert.deepEqual(await header({ [BLE]: 'on' }).then(({ kind, says }) => [kind, says]), ['on', 'Bluetooth connected']);
        assert.deepEqual(await header({ [BLE]: 'off' }).then(({ kind, says }) => [kind, says]), ['off', 'No Bluetooth connection']);
    });

    test('says when live data comes in', async () => {
        const { kind, says } = await header({ 'sensor.s_state': 'run', [BLE]: 'on', [BRIDGE]: 'on' });
        assert.equal(kind, 'on');
        assert.equal(says, 'Live data over Bluetooth, ESP bridge carrying live data');
    });

    test('stored sessions being read', async () => {
        const reading = await header({ [BLE]: 'on', 'sensor.s_history': '3' },
            { attributes: { 'sensor.s_history': { fetching: true } } });
        assert.deepEqual([reading.kind, reading.says], ['reading', 'Reading stored sessions over Bluetooth']);
    });

    test('names the bridge and the gateway beside Bluetooth', async () => {
        assert.equal((await header({ [BLE]: 'on', [BRIDGE]: 'on' })).says, 'Bluetooth connected, ESP bridge online');
        assert.equal((await header({ [BLE]: 'off', [GATEWAY]: 'on' })).says, 'No Bluetooth connection, MQTT gateway online');
    });

    test('a bridge or gateway that is down is marked, and named in the header', async () => {
        for (const [id, text] of [[BRIDGE, 'ESP bridge offline'], [GATEWAY, 'MQTT gateway offline']]) {
            const { kind, says, state } = await header({ [BLE]: 'off', [id]: 'off' });
            assert.deepEqual([kind, state], ['broken', text]);
            assert.match(says, new RegExp(`${text}$`));
        }
    });

    test('but never in place of the status while brushing', async () => {
        const { kind, state } = await header({ 'sensor.s_state': 'run', [BLE]: 'on', [BRIDGE]: 'off' });
        assert.equal(kind, 'broken');
        assert.doesNotMatch(state, /offline/);
    });

    test('shows while the card is still connecting', async () => {
        const { kind, state } = await header({ 'sensor.s_activity': 'initializing', [BLE]: 'off', [BRIDGE]: 'off' });
        assert.deepEqual([kind, state], ['broken', 'ESP bridge offline']);
        assert.equal((await header({ 'sensor.s_activity': 'syncing', [BLE]: 'on' })).kind, 'reading');
    });

    test('an Oral-B with a charging station', async () => {
        const via = (data_source) => header({ 'sensor.s_state': 'running' }, { platform: 'oralb_live', key: 'toothbrush_state',
            attributes: { 'sensor.s_state': { charger_address: 'AA', data_source } } });
        assert.match((await via('charger_bridge')).says, /to the charging station, Live data via the charging station$/);
        assert.match((await via('ble')).says, /, Charging station paired$/);
    });
});
