// Stands in for the Oclean integration (oclean_ble).
//
// Nothing to decode: the integration publishes entities, and the card sees a
// registry plus states. Transcribed from
// https://github.com/deniskie/ha-oclean-integration (v1.7.0b2,
// custom_components/oclean_ble): sensor.py, binary_sensor.py, image.py,
// const.py and strings.json.
//
// Like quip, nothing in it moves while somebody brushes: the handle stores
// its sessions and the integration polls it every five minutes by default,
// so every value below is written by a poll and stands until the next
// session is read. Two things set it apart: the duration sensor suggests
// minutes, so Home Assistant shows "2.5" for 150 s, and the sessions it read
// stay as long-term statistics (oclean_ble:<mac>_brush_duration, one row per
// hour) rather than behind a service.

const MAC = '70:28:45:00:00:01';

const DEVICE = {
    id: 'dev1',
    name: 'Oclean X Pro Elite',
    manufacturer: 'Oclean',
    model: 'OCLEANY3P',
    config_entries: ['ce1'],
    identifiers: [['oclean_ble', MAC]],
};

const ZONES = ['upper_left_out', 'upper_left_in', 'lower_left_out', 'lower_left_in',
    'upper_right_out', 'upper_right_in', 'lower_right_out', 'lower_right_in'];

// Roughly in the order sensor.py adds them; the zone sensors and the ratios
// come before the duration on purpose in 'zones-first'.
const ENTITIES = [
    { domain: 'sensor', key: 'battery', id: 'battery', deviceClass: 'battery', unit: '%' },
    { domain: 'sensor', key: 'last_brush_score', id: 'score' },
    { domain: 'sensor', key: 'last_brush_coverage', id: 'coverage', unit: '%' },
    { domain: 'sensor', key: 'last_brush_pressure', id: 'pressure' },
    { domain: 'sensor', key: 'last_brush_time', id: 'last_session', deviceClass: 'timestamp' },
    { domain: 'sensor', key: 'brush_head_usage', id: 'head_sessions' },
    { domain: 'sensor', key: 'brush_head_days', id: 'head_age', unit: 'd' },
    { domain: 'sensor', key: 'brush_mode', id: 'mode' },
    { domain: 'sensor', key: 'model_id', id: 'model' },
    { domain: 'sensor', key: 'last_poll', id: 'last_poll', deviceClass: 'timestamp' },
    { domain: 'sensor', key: 'battery_voltage', id: 'battery_voltage', deviceClass: 'voltage', unit: 'mV' },
    { domain: 'sensor', key: 'stored_sessions', id: 'stored_sessions' },
    { domain: 'sensor', key: 'last_brush_duration', id: 'duration', deviceClass: 'duration', unit: 'min' },
    { domain: 'sensor', key: 'cleaned_zones', id: 'cleaned_zones' },
    { domain: 'sensor', key: 'last_scheme', id: 'last_scheme' },
    ...ZONES.map((z) => ({ domain: 'sensor', key: `zone_${z}`, id: `zone_${z}`, zone: true })),
    { domain: 'sensor', key: 'duration_ratio', id: 'duration_rating', unit: '%' },
    { domain: 'sensor', key: 'last_brush_pressure_ratio', id: 'pressure_detail' },
    { domain: 'sensor', key: 'last_brush_power_array', id: 'power_distribution' },
    { domain: 'sensor', key: 'mac_address', id: 'mac_address' },
    { domain: 'sensor', key: 'rssi', id: 'signal_strength', deviceClass: 'signal_strength', unit: 'dBm' },
    { domain: 'binary_sensor', key: 'charging', id: 'charging', deviceClass: 'battery_charging' },
    { domain: 'image', key: 'brush_coverage_diagram', id: 'brush_coverage_arch' },
    { domain: 'image', key: 'brush_coverage_ring', id: 'brush_coverage_ring' },
    { domain: 'select', key: 'brush_scheme', id: 'brush_scheme' },
    // ButtonEntityDescription sets a name but no translation_key, so the
    // registry hands the card none.
    { domain: 'button', key: 'sync_time', id: 'sync_time', noKey: true },
    { domain: 'button', key: 'reset_brush_head', id: 'reset_brush_head', noKey: true },
    { domain: 'button', key: 'poll_now', id: 'update_now', noKey: true },
];

function entityId(entity) {
    return `${entity.domain}.oclean_x_pro_elite_${entity.id}`;
}

/** The statistic id oclean_ble files the session durations under. */
export const DURATION_STATISTIC = `oclean_ble:${MAC.replace(/:/g, '_').toLowerCase()}_brush_duration`;

/**
 * The entity registry and states oclean_ble would publish after one session.
 *
 * @param stamp       the session's timestamp, ISO (read as its start - whether
 *                    the handle stamps the start or the end is not settled)
 * @param duration    seconds brushed
 * @param polledAfter seconds between the end of the session and the poll
 * @param charging    whether the handle sits charging
 * @param unit        the duration's display unit ('min' by default, as
 *                    suggested; 's' where the user changed it)
 * @param order       'registry', or 'zones-first'
 * @param levels      the eight zones' ratings (v1.9.0 on), in the order of ZONES
 * @param quadrants   the Oclean One's seconds per quadrant (v1.11.0 on)
 * @param headAge     days since the brush head's last reset
 * @param scheme      the last session's programme, a number where unnamed
 * @param signal      { value, at }: the signal strength and when it was written
 */
export function ocleanHass({
    stamp = new Date(Date.now() - 10 * 60000).toISOString(),
    duration = 150,
    polledAfter = 120,
    charging = false,
    unit = 'min',
    order = 'registry',
    score = 92,
    levels = null,
    quadrants = null,
    signal = null,
    headAge = 14,
    scheme = 'Gum Care',
} = {}) {
    const entities = {};
    const states = {};
    const polledAt = new Date(Date.parse(stamp) + (duration + polledAfter) * 1000).toISOString();
    let list = ENTITIES;
    if (order === 'zones-first') {
        list = [...list.filter((e) => e.zone || e.key.endsWith('_ratio')),
            ...list.filter((e) => !(e.zone || e.key.endsWith('_ratio')))];
    }
    for (const entity of list) {
        const id = entityId(entity);
        entities[id] = {
            entity_id: id,
            device_id: 'dev1',
            platform: 'oclean_ble',
            ...(entity.noKey ? {} : { translation_key: entity.key }),
        };
        const attributes = {};
        if (entity.deviceClass) attributes.device_class = entity.deviceClass;
        if (entity.unit) attributes.unit_of_measurement = entity.unit;
        states[id] = { state: 'unknown', attributes, last_changed: polledAt, last_updated: polledAt };
    }
    const set = (key, state, attributes = {}) => {
        const id = entityId(list.find((e) => e.key === key));
        states[id].state = state;
        states[id].attributes = { ...states[id].attributes, ...attributes };
    };
    set('battery', '80', { last_updated: polledAt });
    set('last_brush_score', String(score));
    set('last_brush_coverage', '100', quadrants ? { quadrant_seconds: quadrants } : {});
    set('last_brush_pressure', '118');
    set('last_brush_time', stamp);
    // Home Assistant converts to the suggested unit without rounding the
    // state: 131 s reads 2.183333333333333.
    set('last_brush_duration', unit === 'min' ? String(duration / 60) : String(duration), { unit_of_measurement: unit, scheduled_duration_s: 120 });
    set('brush_head_usage', '23');
    set('brush_head_days', String(headAge));
    set('brush_mode', '30');
    set('last_scheme', scheme);
    set('last_poll', polledAt);
    set('mac_address', MAC);
    if (!quadrants) {
        set('cleaned_zones', '8', {
            ...Object.fromEntries(ZONES.map((z) => [z, 18])),
            ...(levels ? { zone_levels: Object.fromEntries(ZONES.map((z, i) => [z, levels[i]])) } : {}),
        });
    }
    if (signal) {
        set('rssi', String(signal.value));
        states[entityId(list.find((e) => e.key === 'rssi'))].last_changed = new Date(signal.at).toISOString();
    }
    for (const z of ZONES) set(`zone_${z}`, '18');
    set('charging', charging ? 'on' : 'off');

    return {
        language: 'en',
        locale: { language: 'en' },
        devices: { dev1: DEVICE },
        entities,
        states,
        // oclean_ble has no session service.
        services: { oclean_ble: { poll: {} } },
        callWS: async () => ({}),
    };
}

export { entityId, MAC };
