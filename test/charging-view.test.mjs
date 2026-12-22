// The charging screen: when it takes the place of the view, and when the
// view the user picked stays although the brush is on its charger (#32).

import test, { describe } from 'node:test';
import assert from 'node:assert/strict';
import { loadCard, loadEditor } from './helpers/replay.mjs';
import { markup } from './helpers/markup.mjs';

function hassWith({ level = '20', state = 'charging', attributes = {}, link } = {}) {
    const entity = (id, translation_key) => ({
        entity_id: id, device_id: 'dev1', platform: 'oralb_live', translation_key,
    });
    const now = new Date().toISOString();
    const st = (value, attrs = {}) => ({ state: value, attributes: attrs, last_changed: now, last_updated: now });
    const hass = {
        language: 'en', locale: { language: 'en' },
        devices: { dev1: { id: 'dev1', name: 'IO Series 10', manufacturer: 'Oral-B', config_entries: ['ce1'] } },
        entities: {
            'sensor.io_state': entity('sensor.io_state', 'toothbrush_state'),
            'sensor.io_battery': entity('sensor.io_battery', 'battery'),
        },
        states: {
            'sensor.io_state': st(state, attributes),
            'sensor.io_battery': st(level, { device_class: 'battery' }),
        },
        callWS: async () => ({}),
    };
    if (link) {
        // On the device beside the brush, as philips_sonicare_ble has it.
        hass.devices.dev2 = { id: 'dev2', name: 'Connection', via_device_id: 'dev1', config_entries: ['ce1'] };
        hass.entities['binary_sensor.io_link'] = {
            ...entity('binary_sensor.io_link', 'ble_connected'), device_id: 'dev2',
        };
        hass.states['binary_sensor.io_link'] = st(link);
    }
    return hass;
}

async function card(options, config = {}) {
    const Card = await loadCard();
    const el = new Card();
    el.requestUpdate = () => {};
    el.setConfig({ type: 'custom:toothbrush-card', device_id: 'dev1', history_recap: false, ...config });
    el.hass = hassWith(options);
    return el;
}

const shows = async (options, config) => markup((await card(options, config)).render()).includes('charging-wrap');

describe('the charging screen', () => {
    test('shows up to 80 % and leaves the view above it', async () => {
        assert.equal(await shows({ level: '20' }), true);
        assert.equal(await shows({ level: '80' }), true);
        assert.equal(await shows({ level: '81' }), false);
        assert.equal(await shows({ level: '90' }), false);
    });

    test('does so in every idle view, and without teeth', async () => {
        for (const config of [{ idle_view: 'week' }, { idle_view: 'today' }, { idle_view: 'teeth' }, { tooth_style: 'none' }]) {
            assert.equal(await shows({ level: '90' }, config), false, JSON.stringify(config));
            assert.equal(await shows({ level: '20' }, config), true, JSON.stringify(config));
        }
    });

    test('charging_until moves the limit; 100 includes the full battery', async () => {
        assert.equal(await shows({ level: '50' }, { charging_until: 40 }), false);
        assert.equal(await shows({ level: '95' }, { charging_until: 100 }), true);
        assert.equal(await shows({ level: '100' }, { charging_until: 100 }), true);
    });

    test('a limit that is no number falls back to the default', async () => {
        assert.equal(await shows({ level: '80' }, { charging_until: 'x' }), true);
        assert.equal(await shows({ level: '90' }, { charging_until: null }), false);
    });

    test('show_charging: false leaves it out at any level', async () => {
        assert.equal(await shows({ level: '20' }, { show_charging: false, charging_until: 100 }), false);
    });

    test('not for a state the integration only retained', async () => {
        assert.equal(await shows({ attributes: { assumed_state: true } }), false);
    });

    test('with a link sensor, that one decides', async () => {
        assert.equal(await shows({ state: 'charge', link: 'on' }), true);
        assert.equal(await shows({ state: 'charge', link: 'off' }), false);
    });

    test('not without a battery reading, nor when the brush is not charging', async () => {
        assert.equal(await shows({ level: 'unavailable' }), false);
        assert.equal(await shows({ state: 'idle' }), false);
    });

    test('put away, it stays away until the brush next charges', async () => {
        const el = await card({ level: '20' });
        const visible = (options) => { el.hass = hassWith(options); return markup(el.render()).includes('charging-wrap'); };
        el._chargingDismissed = true;
        assert.equal(visible({ level: '21' }), false);
        assert.equal(visible({ state: 'idle' }), false);
        assert.equal(visible({ level: '21' }), true);
    });
});

describe('its section in the editor', () => {
    async function editor(config = {}, options = {}) {
        const Editor = await loadEditor();
        const el = new Editor();
        el.requestUpdate = () => {};
        const emitted = [];
        el.dispatchEvent = (ev) => { emitted.push(ev.detail.config); return true; };
        el.hass = hassWith(options);
        el.setConfig({ type: 'custom:toothbrush-card', device_id: 'dev1', ...config });
        return { el, last: () => emitted.at(-1) };
    }

    test('writes the limit, and no key for the default', async () => {
        const { el, last } = await editor();
        el._chargingUntilChanged(50);
        assert.equal(last().charging_until, 50);
        el._chargingUntilChanged(80);
        assert.ok(!('charging_until' in last()));
    });

    test('is there unless the state lists its options without charging', async () => {
        assert.equal((await editor()).el._reportsCharging(), true);
        assert.equal((await editor({}, { attributes: { options: ['off', 'charge'] } })).el._reportsCharging(), true);
        assert.equal((await editor({}, { attributes: { options: ['idle', 'running'] } })).el._reportsCharging(), false);
    });
});
