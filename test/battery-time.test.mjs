// The brushing time left on a charge (#28).
//
// oralb_live estimates it as a duration sensor. It is a placeable reading of
// its own rather than a suffix on the battery chip: at phone widths the
// combined "78% · 42 min" is cut to "78% · …". This file holds the rules
// from the request: the reported unit is used, a missing value shows
// nothing, an unconfirmed one (assumed_state) is greyed, and the battery chip
// stays as it is.

import test, { describe } from 'node:test';
import assert from 'node:assert/strict';
import { loadCard } from './helpers/replay.mjs';
import { markup } from './helpers/markup.mjs';

const RUNTIME = 'sensor.io_battery_time_remaining';
const BATTERY = 'sensor.io_battery';

function oralbHass({ runtime = '2520', unit = 's', assumed = false, withRuntime = true } = {}) {
    const entity = (id, translation_key) => ({
        entity_id: id, device_id: 'dev1', platform: 'oralb_live', translation_key,
    });
    const entities = {
        'sensor.io_state': entity('sensor.io_state', 'toothbrush_state'),
        'sensor.io_time': entity('sensor.io_time', 'brushing_time'),
        [BATTERY]: entity(BATTERY, 'battery'),
    };
    const states = {
        'sensor.io_state': { state: 'idle', attributes: {}, last_changed: null },
        'sensor.io_time': { state: '0', attributes: {}, last_changed: null },
        [BATTERY]: { state: '78', attributes: { device_class: 'battery', unit_of_measurement: '%' }, last_changed: null },
    };
    if (withRuntime) {
        entities[RUNTIME] = entity(RUNTIME, 'battery_time_remaining');
        states[RUNTIME] = {
            state: runtime,
            attributes: {
                device_class: 'duration', unit_of_measurement: unit,
                ...(assumed ? { assumed_state: true } : {}),
            },
            last_changed: null,
        };
    }
    return {
        language: 'en',
        locale: { language: 'en' },
        devices: { dev1: { id: 'dev1', name: 'Oral-B iO', manufacturer: 'Oral-B', config_entries: ['ce1'] } },
        entities,
        states,
        callWS: async () => ({}),
    };
}

async function render(hass, config = {}) {
    const Card = await loadCard();
    const el = new Card();
    el.requestUpdate = () => {};
    el.setConfig({
        type: 'custom:toothbrush-card', device_id: 'dev1', history_recap: false, ...config,
    });
    el.hass = hass;
    return markup(el.render());
}

const asChip = { layout: { chips: ['battery', 'battery_time'] } };
const asCorner = { layout: { corners: { top_left: 'battery_time' } } };

describe('the battery time on a handle that estimates it', () => {
    test('is not placed on its own', async () => {
        assert.doesNotMatch(await render(oralbHass()), /Runtime/);
    });

    test('can be placed as a chip, next to an unchanged battery chip', async () => {
        const text = await render(oralbHass(), asChip);
        assert.match(text, /Runtime[\s\S]*?42 min/);
        assert.match(text, /78%/);
        assert.doesNotMatch(text, /78%\s*·/, 'nothing is added to the battery chip');
    });

    test('and in a corner', async () => {
        const text = await render(oralbHass(), asCorner);
        assert.match(text, /card-corner tl[\s\S]*?42 min/);
    });
});

describe('how it is written', () => {
    const shown = async (runtime, unit = 's') =>
        (await render(oralbHass({ runtime, unit }), asCorner)).match(/corner-val[^>]*>\s*([^<]+?)\s*</)?.[1];

    test('minutes under an hour', async () => {
        assert.equal(await shown('2520'), '42 min');
        assert.equal(await shown('3540'), '59 min');
    });

    test('hours with one decimal above that, whole from ten on', async () => {
        assert.equal(await shown('3900'), '1.1 h');
        assert.equal(await shown('37800'), '11 h');
    });

    test('in the unit the entity reports', async () => {
        assert.equal(await shown('42', 'min'), '42 min');
        assert.equal(await shown('1.5', 'h'), '1.5 h');
    });
});

describe('a value the brush has not confirmed', () => {
    // Oral-B Live sets assumed_state after a restart and while the brush
    // sleeps - most of the time between sessions. Hidden, the reading would
    // hardly ever be seen; it stays, greyed, as the last known value.
    test('is shown greyed, in the chip', async () => {
        const text = await render(oralbHass({ assumed: true }), asChip);
        assert.match(text, /Runtime[\s\S]*?chip-value prose muted">\s*42 min/);
        assert.match(text, /78%/, 'the battery chip is not affected');
    });

    test('and in a corner', async () => {
        const text = await render(oralbHass({ assumed: true }), asCorner);
        assert.match(text, /corner-val muted">\s*42 min/);
    });

    test('a confirmed value takes the battery colour again', async () => {
        const text = await render(oralbHass(), asCorner);
        assert.match(text, /corner-val green">\s*42 min/);
    });
});

describe('when there is nothing to show', () => {
    for (const state of ['unknown', 'unavailable', 'abc']) {
        test(`a ${state} reading leaves the slot empty`, async () => {
            assert.doesNotMatch(await render(oralbHass({ runtime: state }), asChip), /Runtime/);
        });
    }


    test('an unknown unit is not guessed', async () => {
        assert.doesNotMatch(await render(oralbHass({ unit: 'fortnights' }), asChip), /Runtime/);
    });

    test('a handle without the sensor is offered nothing', async () => {
        const text = await render(oralbHass({ withRuntime: false }), asChip);
        assert.doesNotMatch(text, /Runtime/);
        assert.match(text, /78%/);
    });
});

describe('the decimal sign', () => {
    // The hours are written by the card, not by Home Assistant, so the card
    // has to follow the profile's number format itself: "2.3 h" next to
    // German sensor states reads like a typo.
    const shownIn = async (locale) => {
        const hass = { ...oralbHass({ runtime: '8422' }), locale };
        return (await render(hass, asCorner)).match(/corner-val[^>]*>\s*([^<]+?)\s*</)?.[1];
    };

    test('follows the language', async () => {
        assert.equal(await shownIn({ language: 'de' }), '2,3 h');
        assert.equal(await shownIn({ language: 'en' }), '2.3 h');
    });

    test('and the number format the profile chose over it', async () => {
        assert.equal(await shownIn({ language: 'de', number_format: 'comma_decimal' }), '2.3 h');
        assert.equal(await shownIn({ language: 'en', number_format: 'decimal_point' }), '2,3 h');
    });
});
