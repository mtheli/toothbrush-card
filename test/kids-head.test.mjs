// The brush head of a Sonicare for Kids. The handle cannot read it, so
// philips_sonicare_ble counts the sessions since the change told by hand, and
// offers a button and a date on the brush head device.

import test, { afterEach, describe } from 'node:test';
import assert from 'node:assert/strict';
import { findDeviceEntities } from '../src/toothbrush-card.js';
import { loadCard } from './helpers/replay.mjs';
import { markup } from './helpers/markup.mjs';

const WEAR = 'sensor.kids_head_wear', LEFT = 'sensor.kids_head_left';
const NEW = 'button.kids_head_new', CHANGED = 'date.kids_head_changed';

function kidsHass({ wear = '12.0', left = '158', changed = '2026-12-10', pressed = 'unknown', button = true } = {}) {
    const entities = {}, states = {};
    const add = (id, device, tk, state, attributes = {}) => {
        entities[id] = { entity_id: id, device_id: device, platform: 'philips_sonicare_ble', translation_key: tk };
        states[id] = { entity_id: id, state, attributes, last_changed: '2026-12-31T10:00:00Z', last_updated: '2026-12-31T10:00:00Z' };
    };
    add('sensor.kids_state', 'dev1', 'handle_state', 'off');
    add('sensor.kids_battery', 'dev1', 'battery', '80', { device_class: 'battery' });
    add('sensor.kids_model', 'dev1', 'model_number', 'HX6340');
    add(WEAR, 'dev2', 'brushhead_wear', wear);
    add(LEFT, 'dev2', 'brushhead_sessions_left', left);
    if (button) {
        add(NEW, 'dev2', 'brushhead_new', pressed);
        add(CHANGED, 'dev2', 'brushhead_changed', changed);
    }
    return {
        devices: { dev1: { id: 'dev1', name: 'Kids', config_entries: ['ce'] }, dev2: { id: 'dev2', name: 'Kids Brush Head', via_device_id: 'dev1', config_entries: ['ce'] } },
        entities, states, services: {}, language: 'en', locale: { language: 'en', time_format: '24' }, callWS: async () => ({}),
    };
}

async function card(hass, config = {}) {
    const Card = await loadCard();
    const el = new Card();
    el.requestUpdate = () => {};
    el.setConfig({ type: 'custom:toothbrush-card', device_id: 'dev1', idle_view: 'teeth', ...config });
    el.hass = hass;
    return el;
}

describe('the brush head of a Sonicare for Kids', () => {
    test('button and date are found on the brush head device', () => {
        const ids = findDeviceEntities(kidsHass(), 'dev1');
        assert.equal(ids.head_reset, NEW);
        assert.equal(ids.head_changed, CHANGED);
    });

    test('shows what is left, and the arrow', async () => {
        assert.match(markup((await card(kidsHass())).render()), /88%[^▾]*▾/);
    });

    test('a head the handle reads itself has no arrow', async () => {
        const text = markup((await card(kidsHass({ button: false }))).render());
        assert.match(text, /88%/);
        assert.doesNotMatch(text, /88%[^▾]*▾/);
    });

    test('the panel names the sessions left and the day of the change', async () => {
        const el = await card(kidsHass());
        el._toggleReset();
        const text = markup(el.render());
        assert.match(text, /Sessions left: 158/);
        assert.match(text, /in use since Dec 10/);
        assert.doesNotMatch(text, /NaN|Days left/);
    });

    test('nothing entered yet: the panel is open and says what for', async () => {
        const hass = kidsHass({ wear: 'unknown', left: 'unknown', changed: 'unknown' });
        const el = await card(hass);
        const text = markup(el.render());
        assert.match(text, /\+[^▾]*▴/);
        assert.match(text, /cannot tell when its head is changed/);
        assert.match(text, /Enter date[^]*Just changed/);
        assert.doesNotMatch(text, /NaN|Invalid|in use since|New brush head/);
    });

    describe('the question for the day', () => {
        const KEY = 'toothbrush-card-head-asked-dev1';
        const unset = { wear: 'unknown', left: 'unknown', changed: 'unknown' };
        const ASK = /cannot tell when its head is changed/;
        afterEach(() => localStorage.removeItem(KEY));

        test('put away it stays away, and a plus is left', async () => {
            const el = await card(kidsHass(unset));
            el.render();
            el._toggleReset(false);
            assert.doesNotMatch(markup(el.render()), ASK);
            const text = markup((await card(kidsHass(unset))).render());
            assert.doesNotMatch(text, ASK);
            assert.match(text, /\+[^▾]*▾/);
        });
        test('goes once the day is entered', async () => {
            const el = await card(kidsHass(unset));
            el.render();
            el.hass = kidsHass();
            assert.doesNotMatch(markup(el.render()), /heads-panel/);
        });
        test('is not asked while brushing, starting up, with a day, or where the head is not shown', async () => {
            const brushing = kidsHass(unset);
            brushing.states['sensor.kids_state'].state = 'run';
            const layout = { chips: ['battery', 'mode'], corners: {} };
            for (const el of [await card(brushing), await card(kidsHass({ ...unset, changed: 'unavailable' })),
                await card(kidsHass()), await card(kidsHass(unset), { layout }),
                await card(kidsHass(unset), { view: 'week' })]) {
                assert.doesNotMatch(markup(el.render()), ASK);
            }
        });
    });

    test('the day in the panel can be tapped', async () => {
        const el = await card(kidsHass());
        el._toggleReset();
        assert.match(markup(el.render()), /class="head-date"[^]*>in use since Dec 10<\/button>/);
    });

    test('a day without sessions counted yet stays without a number', async () => {
        const el = await card(kidsHass({ wear: 'unknown', left: 'unknown' }));
        el._toggleReset();
        const text = markup(el.render());
        assert.match(text, /in use since Dec 10/);
        assert.doesNotMatch(text, /NaN|cannot tell/);
    });

    test('asks first, then presses the button once', async () => {
        const hass = kidsHass();
        const calls = [];
        hass.callService = async (...a) => { calls.push(a.slice(0, 3)); };
        const el = await card(hass);
        el._resetStep('ask');
        assert.match(markup(el.render()), /wear then starts at zero/);
        assert.equal(calls.length, 0);
        await el._resetHead();
        assert.deepEqual(calls, [['button', 'press', { entity_id: NEW }]]);
    });

    test('a failure does not blame the brush', async () => {
        const hass = kidsHass();
        hass.callService = async () => { throw new Error('x'); };
        const el = await card(hass);
        await el._resetHead();
        const text = markup(el.render());
        assert.match(text, /did not work/);
        assert.doesNotMatch(text, /did not answer/);
    });
});
