// An Oclean's brush head, programme and score per session.
//
// The handle counts the days since its brush head counter was last set back.
// The card shows what is left of the three months Oclean recommends, and
// sets the counter back from there, through the integration's own button.

import test, { describe } from 'node:test';
import assert from 'node:assert/strict';
import { findDeviceEntities, normalizeLayout, resolveLayoutForDevice } from '../src/toothbrush-card.js';
import { headAge, headDaysLeft } from '../src/head-age.js';
import { sessionsFromService } from '../src/week-history.js';
import { loadCard } from './helpers/replay.mjs';
import { markup } from './helpers/markup.mjs';
import { ocleanHass } from './helpers/oclean-integration.mjs';

const P = 'oclean_x_pro_elite';
const AGE = `sensor.${P}_head_age`;
const USED = `sensor.${P}_head_sessions`;
const RESET = `button.${P}_reset_brush_head`;
const HOUR = 3600000;

async function card(hass, config = {}) {
    const Card = await loadCard();
    const el = new Card();
    el.requestUpdate = () => {};
    el.setConfig({ type: 'custom:toothbrush-card', device_id: 'dev1', idle_view: 'teeth', ...config });
    el.hass = hass;
    return el;
}

describe('oclean_ble brush head', () => {
    test('the reset button is found without a translation_key, and no other button', () => {
        const ids = findDeviceEntities(ocleanHass(), 'dev1');
        assert.equal(ids.head_age, AGE);
        assert.equal(ids.head_sessions, USED);
        assert.equal(ids.head_reset, RESET);
    });

    test('shows the days left of three months, not the age', async () => {
        const text = markup((await card(ocleanHass({ headAge: 62 }))).render());
        assert.match(text, /28 d/);
        assert.doesNotMatch(text, /62 d/);
    });

    test('an overdue head has no days left', () => {
        assert.equal(headDaysLeft(90), 0);
        assert.equal(headDaysLeft(200), 0);
        assert.equal(headDaysLeft(null), null);
    });

    test('a handle that gives no age has no head reading', async () => {
        const hass = ocleanHass();
        hass.states[AGE].state = 'unknown';
        assert.doesNotMatch(markup((await card(hass)).render()), /Head · days/);
    });

    test('the button of a second brush, and a renamed one, are found too', () => {
        for (const id of [`${RESET}_2`, 'button.neuer_kopf']) {
            const hass = ocleanHass();
            hass.entities[id] = { ...hass.entities[RESET], entity_id: id };
            hass.states[id] = { ...hass.states[RESET], entity_id: id, attributes: { icon: 'mdi:toothbrush-paste' } };
            delete hass.entities[RESET]; delete hass.states[RESET];
            assert.equal(findDeviceEntities(hass, 'dev1').head_reset, id);
        }
    });

    test('the arrow is there only with a button to press', async () => {
        assert.match(markup((await card(ocleanHass({ headAge: 62 }))).render()), /28 d[^▾]*▾/);
        const hass = ocleanHass({ headAge: 62 });
        hass.states[RESET].state = 'unavailable';
        const text = markup((await card(hass)).render());
        assert.match(text, /28 d/);
        assert.doesNotMatch(text, /▾/);
    });
});

describe('the age right after a reset', () => {
    const now = Date.now();
    const ids = { head_age: 'a', head_sessions: 's', head_reset: 'r' };
    const states = ({ pressed, used, readAt = now - HOUR }) => ({
        a: { state: '62', last_updated: new Date(readAt).toISOString() },
        s: { state: String(used) },
        r: { state: pressed ? new Date(pressed).toISOString() : 'unknown' },
    });

    test('is not the old one the integration still holds', () => {
        assert.equal(headAge(states({ pressed: now - 60000, used: 0 }), ids, now), 0);
    });
    test('stays while the handle has not confirmed the press', () => {
        assert.equal(headAge(states({ pressed: now - 60000, used: 118 }), ids, now), 62);
    });
    test('is the reading again once that is newer', () => {
        assert.equal(headAge(states({ pressed: now - 2 * HOUR, used: 0 }), ids, now), 62);
    });
    test('without any press it is the reading', () => {
        assert.equal(headAge(states({ used: 0 }), ids, now), 62);
    });
    test('goes on by the day while the brush is out of reach', () => {
        const s = { ...states({ used: 118 }), p: { state: new Date(now - 10 * 24 * HOUR - HOUR).toISOString() } };
        assert.equal(headAge(s, { ...ids, last_sync: 'p' }, now), 72);
    });
});

describe('resetting from the card', () => {
    test('asks first, presses once, and says it is done', async () => {
        const hass = ocleanHass({ headAge: 62 });
        const calls = [];
        let confirm;
        hass.callService = (...args) => { calls.push(args); return new Promise((res) => { confirm = res; }); };
        const el = await card(hass);
        assert.doesNotMatch(markup(el.render()), /heads-panel/);
        el._toggleReset();
        assert.match(markup(el.render()), /Days left: 28/);
        el._resetStep('ask');
        assert.match(markup(el.render()), /cannot be undone/);
        assert.equal(calls.length, 0, 'nothing pressed before the answer');
        const done = el._resetHead();
        assert.match(markup(el.render()), /Resetting/);
        assert.deepEqual(calls[0].slice(0, 3), ['button', 'press', { entity_id: RESET }]);
        hass.states[USED].state = '0';
        hass.states[RESET].state = new Date(Date.now() + 1000).toISOString();
        confirm();
        await done;
        const text = markup(el.render());
        assert.match(text, /Reset\. Days left: 90/);
        assert.equal(calls.length, 1);
    });

    test('a handle that does not answer: says so, keeps the old days', async () => {
        const hass = ocleanHass({ headAge: 62 });
        hass.callService = async () => { throw new Error('not reachable'); };
        const el = await card(hass);
        el._toggleReset();
        await el._resetHead();
        const text = markup(el.render());
        assert.match(text, /did not answer/);
        assert.match(text, /28 d/);
    });

    test('opened again while waiting, it is still the same press', async () => {
        const hass = ocleanHass();
        let calls = 0, confirm;
        hass.callService = () => { calls++; return new Promise((res) => { confirm = res; }); };
        const el = await card(hass);
        const done = el._resetHead();
        el._toggleReset(false);
        el._toggleReset();
        assert.match(markup(el.render()), /Resetting/);
        await el._resetHead();
        assert.equal(calls, 1);
        confirm();
        await done;
        assert.match(markup(el.render()), /Reset\./);
    });

    test('without permission, the brush is not blamed', async () => {
        const hass = ocleanHass();
        hass.callService = async () => { throw Object.assign(new Error('x'), { code: 'unauthorized' }); };
        const el = await card(hass);
        await el._resetHead();
        assert.doesNotMatch(markup(el.render()), /did not answer/);
        assert.match(markup(el.render()), /did not work/);
    });

    test('a question left open does not come back with the button', async () => {
        const hass = ocleanHass({ headAge: 62 });
        const el = await card(hass);
        el._resetStep('ask');
        const was = hass.states[RESET].state;
        hass.states[RESET].state = 'unavailable';
        el.render();
        hass.states[RESET].state = was;
        assert.doesNotMatch(markup(el.render()), /New brush head fitted/);
    });

    test('a day of another year says so', async () => {
        const el = await card(ocleanHass({ headAge: 800 }));
        el._toggleReset();
        assert.match(markup(el.render()), /in use since [^<]*20\d\d/);
    });

    test('closed while waiting, it stays closed', async () => {
        const hass = ocleanHass();
        let confirm;
        hass.callService = () => new Promise((res) => { confirm = res; });
        const el = await card(hass);
        const done = el._resetHead();
        el._toggleReset(false);
        confirm();
        await done;
        assert.equal(el._reset, null);
    });
});

describe('oclean_ble programme', () => {
    test('the default keeps the score and puts the head in the corner, as elsewhere', () => {
        const ids = findDeviceEntities(ocleanHass(), 'dev1');
        const { chips, corners } = resolveLayoutForDevice(normalizeLayout({}), ids);
        assert.deepEqual(chips, ['battery', 'score', 'mode']);
        assert.deepEqual(corners, { top_right: 'brush_head' });
    });
    test('a layout of one\'s own is left alone', () => {
        const ids = findDeviceEntities(ocleanHass(), 'dev1');
        const { chips } = resolveLayoutForDevice(normalizeLayout({ layout: { chips: ['battery', 'pressure'] } }), ids);
        assert.deepEqual(chips, ['battery', 'pressure']);
    });
    test('shows the last session\'s programme by its name', async () => {
        assert.match(markup((await card(ocleanHass({ scheme: 'Strong Whitening' }))).render()), /Strong Whitening/);
    });
    for (const scheme of ['12', 'unknown', 'unavailable']) {
        test(`no mode chip for "${scheme}"`, async () => {
            assert.doesNotMatch(markup((await card(ocleanHass({ scheme }))).render()), /mode-chip-wrap/);
        });
    }
});

describe('score per session', () => {
    const at = (h) => new Date(Date.now() - h * HOUR).toISOString();
    test('is read from the list, and only where there is one', () => {
        const [a, b, c] = sessionsFromService({ status: 'ok', sessions: [
            { started_at: at(30), duration: 120, score: 74 },
            { started_at: at(20), duration: 120 },
            { started_at: at(10), duration: 120, score: 0 },
        ] });
        assert.equal(a.score, 74);
        assert.equal('score' in b, false);
        assert.equal('score' in c, false);
    });
    test('an older session carries its own, a folded one none', async () => {
        const el = await card(ocleanHass());
        const s = { duration: 120, target: 120, endedAt: Date.now() - 30 * HOUR, source: 'device', score: 74 };
        assert.equal(el._recFor(s, 4).score, 74);
        const part = { duration: 60, endedAt: s.endedAt };
        assert.equal(el._recFor({ ...s, parts: [part, part] }, 4).score, null);
    });
});
