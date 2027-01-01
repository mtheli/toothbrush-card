// Stands in for the GUM Playbrush integration (gum).
//
// Transcribed from https://github.com/scomans/playbrush-ha (v0.1.1,
// custom_components/gum): sensor.py, binary_sensor.py and device.py. The
// integration is connected while the brush is awake, so brushing, pressure and
// position are live; there is no elapsed time. No entity is ever unavailable:
// after a restart most read unknown until the brush is used again, only
// `last_brushed` is restored.

const DEVICE = { id: 'dev1', name: 'GUM', manufacturer: 'GUM', config_entries: ['ce1'] };

// In the order of the platforms: sensors, then binary sensors.
const ENTITIES = [
    { domain: 'sensor', key: 'battery', deviceClass: 'battery', unit: '%' },
    { domain: 'sensor', key: 'battery_raw' },
    { domain: 'sensor', key: 'roll', deviceClass: 'enum' },
    { domain: 'sensor', key: 'pressure', unit: '%' },
    { domain: 'sensor', key: 'pressure_level', deviceClass: 'enum' },
    { domain: 'sensor', key: 'last_session', deviceClass: 'duration', unit: 's' },
    { domain: 'sensor', key: 'last_brushed', deviceClass: 'timestamp' },
    { domain: 'sensor', key: 'today_time', deviceClass: 'duration', unit: 's' },
    { domain: 'binary_sensor', key: 'brushing', deviceClass: 'running' },
    { domain: 'binary_sensor', key: 'charging', deviceClass: 'battery_charging' },
    { domain: 'binary_sensor', key: 'battery_low', deviceClass: 'battery' },
    { domain: 'binary_sensor', key: 'connected', deviceClass: 'connectivity' },
];

export const gumId = (key) => `${ENTITIES.find((e) => e.key === key).domain}.gum_${key}`;

/**
 * The registry and states, and the recorder behind them.
 *
 * @param values   state by key, over those of a resting brush
 * @param changed  last_changed by key, ISO
 * @param history  rows by key, as the history query answers
 * @param reversed the registry in the other order
 */
export function gumHass({ values = {}, changed = {}, history = {}, reversed = false } = {}) {
    const state = { battery: '81', battery_raw: '121', roll: 'idle', pressure: '0', pressure_level: 'none',
        last_session: 'unknown', last_brushed: 'unknown', today_time: '0', brushing: 'off', charging: 'off',
        battery_low: 'off', connected: 'off', ...values };
    const entities = {}, states = {}, calls = [];
    for (const e of reversed ? [...ENTITIES].reverse() : ENTITIES) {
        const id = gumId(e.key);
        entities[id] = { entity_id: id, device_id: 'dev1', platform: 'gum', translation_key: e.key };
        const at = changed[e.key] || new Date(Date.now() - 3600000).toISOString();
        states[id] = { entity_id: id, state: state[e.key], last_changed: at, last_updated: at,
            attributes: { device_class: e.deviceClass, ...(e.unit ? { unit_of_measurement: e.unit } : {}) } };
    }
    return {
        calls, entities, states, devices: { dev1: DEVICE }, services: {},
        language: 'en', locale: { language: 'en', time_format: '24' },
        callWS: async (msg) => {
            calls.push(msg);
            if (msg.type !== 'history/history_during_period') return {};
            return Object.fromEntries(Object.entries(history).map(([k, rows]) => [gumId(k), rows])
                .filter(([id]) => msg.entity_ids.includes(id)));
        },
    };
}
