// The options for the look: where the accent color and the reading tiles go,
// and what a brush pressed too hard or a color of the user's own changes.

import test, { describe } from 'node:test';
import assert from 'node:assert/strict';
import { loadCard } from './helpers/replay.mjs';
import { markup } from './helpers/markup.mjs';

const KEYS = {
    'sensor.s_state': ['handle_state', 'on'],
    'sensor.s_battery': ['battery', '93'],
    'sensor.s_pressure': ['pressure_state', 'optimal'],
    'sensor.s_sector': ['sector', 'sector_1'],
    'sensor.s_time': ['brushing_time', '20'],
    'select.s_mode': ['brushing_mode_select', 'clean'],
};

async function card(config = {}, states = {}) {
    const Card = await loadCard();
    const el = new Card();
    el.requestUpdate = () => {};
    el.setConfig({ type: 'custom:toothbrush-card', device_id: 'dev1', history_recap: false, ...config });
    const ids = Object.keys(KEYS);
    el.hass = {
        language: 'en', locale: { language: 'en' },
        devices: { dev1: { id: 'dev1', name: 'Sonicare', manufacturer: 'Philips', config_entries: ['ce1'] } },
        entities: Object.fromEntries(ids.map((id) => [id, {
            entity_id: id, device_id: 'dev1', platform: 'philips_sonicare_ble', translation_key: KEYS[id][0],
        }])),
        states: Object.fromEntries(ids.map((id) => [id, {
            state: states[id] ?? KEYS[id][1], attributes: { options: ['clean', 'white_plus'] }, last_changed: null,
        }])),
        callWS: async () => ({}),
    };
    return el;
}
const html = async (...args) => markup((await card(...args)).render());

describe('chips_position', () => {
    const chipsFirst = (text) => text.indexOf('class="chips-row') < text.indexOf('class="visual-area');

    test('the tiles sit above the teeth unless told otherwise', async () => {
        assert.ok(chipsFirst(await html()));
        assert.ok(!chipsFirst(await html({ chips_position: 'bottom' })));
    });

    test('either way they are there once', async () => {
        for (const chips_position of [undefined, 'top', 'bottom']) {
            assert.equal((await html({ chips_position })).split('class="chips-row').length, 2);
        }
    });
});

describe('accent_style', () => {
    const accent_color = '#0085FF';

    test('tints the header by default and rings the icon on request', async () => {
        const header = await html({ accent_color });
        assert.match(header, /card-header tinted/);
        assert.doesNotMatch(header, /ringed/);
        const icon = await html({ accent_color, accent_style: 'icon' });
        assert.doesNotMatch(icon, /tinted/);
        assert.match(icon, /ringed/);
    });

    test('without an accent color neither shows', async () => {
        for (const accent_style of [undefined, 'icon']) {
            assert.doesNotMatch(await html({ accent_style }), /tinted|ringed/);
        }
    });
});

describe('pressing too hard', () => {
    const hard = { 'sensor.s_pressure': 'too_high' };
    const zone = (text) => /class="zone-label ([^"]*)">([^<]*)</.exec(text);
    const target = (text) => /class="timer-target ([^"]*)">([^<]*)</.exec(text);

    test('keeps the zone in the ring and warns in the header', async () => {
        const calm = zone(await html())[2];
        const text = await html({}, hard);
        assert.deepEqual([zone(text)[1], zone(text)[2]], ['hard', calm]);
        assert.match(text, /header-state">too hard</);
        assert.match(target(text)[2], /^\/ /, 'the target stays');
    });

    test('without a header the ring says both: the zone above the timer, the warning under it', async () => {
        const calm = await html({ show_header: false });
        const text = await html({ show_header: false }, hard);
        assert.deepEqual([zone(text)[1], zone(text)[2]], ['hard', zone(calm)[2]]);
        assert.deepEqual([target(text)[1], target(text)[2]], ['hard', 'too hard']);
        assert.match(target(calm)[2], /^\/ /);
    });
});

test('a color of the user\'s own pulses at full strength', async () => {
    assert.match((await card({ active_color: '#ff0000' }))._cardStyle(), /--tb-pulse-from: 0\.6; --tb-pulse-to: 1/);
    assert.doesNotMatch((await card())._cardStyle(), /--tb-pulse/);
});

test('the mode list opens to the side with more room', async () => {
    const el = await card({}, { 'sensor.s_state': 'idle' });
    const before = globalThis.innerHeight;
    globalThis.innerHeight = 900;
    try {
        const open = (top) => {
            el._showModeDropdown = false;
            el._handleModeChipClick({ currentTarget: { getBoundingClientRect: () => ({ top, bottom: top + 50 }) } });
            return el._modeDropdownUp;
        };
        assert.equal(open(60), false, 'at the top of the page');
        assert.equal(open(500), false, 'room enough below');
        assert.equal(open(800), true, 'at the bottom of the page');
    } finally { globalThis.innerHeight = before; }
});
