// Stands in for the quip Rev Smart integration (quip_ble).
//
// Like laifen_ble there is nothing to decode: the integration publishes
// entities, and the card sees a registry plus states. Transcribed from
// https://github.com/ciaran-png/ha-quip-ble (custom_components/quip_ble):
// sensor.py, binary_sensor.py, button.py and strings.json.
//
// What makes it different from every other brush here: nothing in it moves
// while somebody brushes. The handle advertises for about 30 seconds after a
// session, the integration connects and reads the runs it stored, and every
// value below is written then and stands until the next session is read.

const DEVICE = {
    id: 'dev1',
    name: 'quip Rev Smart',
    manufacturer: 'quip',
    model: 'Rev Smart',
    config_entries: ['ce1'],
};

// In the order sensor.py registers them, which is the order the registry
// lists them in: Last session duration comes first on purpose, and the zone
// and pressure-or-idle times after it are duration sensors as well.
const ENTITIES = [
    { domain: 'sensor', key: 'last_session_duration', deviceClass: 'duration' },
    { domain: 'sensor', key: 'last_session', deviceClass: 'timestamp' },
    // Named by its device class, so no translation_key.
    { domain: 'sensor', key: 'battery', deviceClass: 'battery', noKey: true },
    { domain: 'sensor', key: 'zone_1_duration', deviceClass: 'duration' },
    { domain: 'sensor', key: 'zone_2_duration', deviceClass: 'duration' },
    { domain: 'sensor', key: 'zone_3_duration', deviceClass: 'duration' },
    { domain: 'sensor', key: 'zone_4_duration', deviceClass: 'duration' },
    { domain: 'sensor', key: 'zone_1_coverage' },
    { domain: 'sensor', key: 'zone_2_coverage' },
    { domain: 'sensor', key: 'zone_3_coverage' },
    { domain: 'sensor', key: 'zone_4_coverage' },
    { domain: 'sensor', key: 'pressure_or_idle_duration', deviceClass: 'duration' },
    { domain: 'sensor', key: 'intensity' },
    { domain: 'sensor', key: 'sessions_today' },
    { domain: 'sensor', key: 'qualifying_sessions_today' },
    { domain: 'sensor', key: 'streak' },
    { domain: 'sensor', key: 'qualifying_sessions_total' },
    { domain: 'sensor', key: 'stored_sessions' },
    { domain: 'sensor', key: 'motor_activations' },
    { domain: 'sensor', key: 'last_sync', deviceClass: 'timestamp' },
    { domain: 'binary_sensor', key: 'last_session_qualifying' },
    { domain: 'button', key: 'sync' },
    // Only from the release that adds the get_sessions service.
    { domain: 'sensor', key: 'session_history', withHistory: true },
];

function entityId(entity) {
    return `${entity.domain}.quip_rev_smart_${entity.key}`;
}

/**
 * The entity registry and states quip_ble would publish after one session.
 *
 * @param startedAt     when the last session began, ISO
 * @param duration      its length in seconds
 * @param syncedAfter   seconds between the end of the session and the read
 * @param history       whether the release has the session history sensor
 * @param order         'registry' as sensor.py adds them, or 'zones-first'
 */
export function quipHass({
    startedAt = new Date(Date.now() - 10 * 60000).toISOString(),
    duration = 131,
    syncedAfter = 40,
    history = false,
    order = 'registry',
} = {}) {
    const entities = {};
    const states = {};
    const syncedAt = new Date(Date.parse(startedAt) + (duration + syncedAfter) * 1000)
        .toISOString();
    let list = ENTITIES.filter((e) => history || !e.withHistory);
    if (order === 'zones-first') {
        list = [...list.filter((e) => e.key.startsWith('zone_')),
            ...list.filter((e) => !e.key.startsWith('zone_'))];
    }
    for (const entity of list) {
        const id = entityId(entity);
        entities[id] = {
            entity_id: id,
            device_id: 'dev1',
            platform: 'quip_ble',
            ...(entity.noKey ? {} : { translation_key: entity.key }),
        };
        states[id] = {
            state: 'unknown',
            attributes: entity.deviceClass ? { device_class: entity.deviceClass } : {},
            last_changed: syncedAt,
            last_updated: syncedAt,
        };
    }
    const set = (key, state, attributes = {}) => {
        const id = entityId(list.find((e) => e.key === key));
        states[id].state = state;
        states[id].attributes = { ...states[id].attributes, ...attributes };
    };
    set('last_session_duration', String(duration));
    set('last_session', startedAt, {
        duration_seconds: duration,
        target_duration_seconds: 120,
        session_id: 7,
        source: 'retained_session',
        qualifying: duration >= 115,
        zone_seconds: [40, 30, 35, 26],
        pressure_or_idle_seconds: 2,
        intensity: 3,
    });
    set('battery', '100');
    set('last_sync', syncedAt);
    set('zone_1_duration', '40');
    set('pressure_or_idle_duration', '2');
    set('intensity', '3');
    if (history) set('session_history', '7');

    return {
        language: 'en',
        locale: { language: 'en' },
        devices: { dev1: DEVICE },
        entities,
        states,
        // No get_sessions here: the tests that need it add it.
        services: {},
        callWS: async () => ({}),
    };
}

export { entityId };
