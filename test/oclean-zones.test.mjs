// The recap of an Oclean session with the zones the brush rated itself, and
// the card waiting for a session still to be read.

import test, { describe } from 'node:test';
import assert from 'node:assert/strict';
import { loadCard } from './helpers/replay.mjs';
import { markup } from './helpers/markup.mjs';
import { resetStorage } from './helpers/dom-shim.mjs';
import { ocleanHass } from './helpers/oclean-integration.mjs';
import { quipHass } from './helpers/quip-integration.mjs';

const P = 'sensor.oclean_x_pro_elite_';
const C = 'covered', S = 'too_short', N = 'not_brushed';
// upper left out/in, lower left out/in, upper right out/in, lower right out/in
const GAPS = [C, S, C, N, C, C, C, S];
const ago = (s) => new Date(Date.now() - s * 1000).toISOString();

async function card(hass, config = {}) {
    resetStorage();
    const Card = await loadCard();
    const el = new Card();
    el.requestUpdate = () => {};
    el.setConfig({ type: 'custom:toothbrush-card', device_id: 'dev1', idle_view: 'teeth', ...config });
    el.hass = hass;
    return el;
}
const shown = async (opts, config) => markup((await card(ocleanHass({ stamp: ago(240), duration: 125, ...opts }), config)).render());
const count = (html, part) => html.split(part).length - 1;

describe('eight rated zones', () => {
    test('gaps are named and the title says so', async () => {
        const html = await shown({ levels: GAPS, score: 78 });
        assert.match(html, /Brushed, with gaps/);
        assert.doesNotMatch(html, /Brushing complete|All zones finished/);
        assert.match(html, /Outer 4 of 4 · Inner 1 of 4/);
        assert.match(html, /Too short:<\/b> upper left inner, lower right inner</);
        assert.match(html, /Not brushed:<\/b> lower left inner</);
        assert.equal(count(html, 'class="rated '), 8);
        assert.equal(count(html, 'class="zone-strip '), 8);
        assert.equal(count(html, 'class="zone-strip too_short"'), 2);
        assert.doesNotMatch(html, /role="progressbar"/);
    });
    test('a good score does not paint gaps green', async () => {
        assert.match(await shown({ levels: GAPS, score: 92 }), /done-badge show aborted/);
    });
    test('everything covered reads as before', async () => {
        const html = await shown({ levels: Array(8).fill(C) });
        assert.match(html, /Brushing complete!/);
        assert.match(html, /All zones finished/);
        assert.doesNotMatch(html, /zone-list|done-badge show aborted/);
    });
    test('a quadrant with both sides missed is named once', async () => {
        const html = await shown({ levels: [C, C, C, C, N, N, C, C], duration: 70 });
        assert.match(html, /Brushing stopped early/);
        assert.match(html, /Outer 3 of 4 · Inner 3 of 4/);
        assert.match(html, /Not brushed:<\/b> upper right</);
        assert.match(html, /done-badge show severe/);
    });
    test('the tile names the gaps, and the timer-only look keeps the list', async () => {
        assert.match(await shown({ levels: GAPS }, { view: 'tile' }), /Brushed, with gaps/);
        assert.match(await shown({ levels: GAPS }, { tooth_style: 'none' }), /zone-list/);
    });
    test('six zones in the configuration do not disturb it', async () => {
        assert.equal(count(await shown({ levels: GAPS }, { num_sectors: 6 }), 'class="rated '), 8);
    });
    test('without ratings, or with one unknown, the time decides', async () => {
        for (const levels of [null, [C, S, C, N, C, C, C, 'new']]) {
            const html = await shown({ levels });
            assert.match(html, /All zones finished/);
            assert.match(html, /role="progressbar"/);
            assert.doesNotMatch(html, /class="rated /);
        }
    });
    test('they belong to the last session only, and not to one with touch-ups', async () => {
        const hass = ocleanHass({ stamp: ago(240), duration: 125, levels: GAPS });
        const el = await card(hass);
        el.render();
        const rec = el._latchedRec();
        assert.ok(el._zonesFor(hass, rec));
        assert.equal(el._zonesFor(hass, { ...rec, at: rec.at - 12 * 3600000 }), null);
        assert.equal(el._zonesFor(hass, { ...rec, duration: 40 }), null);
        assert.equal(el._zonesFor(hass, { ...rec, parts: [{}, {}] }), null);
    });
});

describe('the quadrants of an Oclean One', () => {
    const quadrants = { upper_left: 36, lower_left: 17, upper_right: 34, lower_right: 38 };
    test('whole teeth, the seconds, three of four', async () => {
        const html = await shown({ quadrants });
        assert.equal(count(html, 'class="rated '), 4);
        assert.match(html, />17 s</);
        assert.match(html, /3 of 4 zones finished/);
        assert.match(html, /Too short:<\/b> lower left</);
    });
    test('the seconds never read higher than they were rated', async () => {
        const html = await shown({ quadrants: { ...quadrants, lower_left: 19.6, lower_right: 35.4 } });
        assert.match(html, />19 s</);
        assert.match(html, /Too short:<\/b> lower left</);
    });
    test('seconds of another session are not shown', async () => {
        assert.doesNotMatch(await shown({ quadrants, duration: 150 }), /class="rated /);
    });
});

describe('the end screen of a session read late', () => {
    // The end screen gives way to the week once its 20 seconds are over.
    const open = (el) => el._summaryAnchor() + el._summaryMs() > Date.now();
    const at = async (hass) => { const el = await card(hass, { idle_view: 'week' }); el.render(); return el; };
    test('counts from the moment the session arrived', async () => {
        assert.equal(open(await at(ocleanHass({ stamp: ago(425), duration: 125, polledAfter: 295 }))), true);
    });
    test('is over once that is past, after a reload too', async () => {
        assert.equal(open(await at(ocleanHass({ stamp: ago(425), duration: 125, polledAfter: 240 }))), false);
    });
    test('nor does a restart bring it back, which writes the record but reads nothing', async () => {
        for (const poll of [ago(1600), 'unknown']) {
            const hass = ocleanHass({ stamp: ago(1925), duration: 125 });
            hass.states[`${P}last_session`].last_changed = ago(2);
            hass.states[`${P}last_poll`].state = poll;
            assert.equal(open(await at(hass)), false);
        }
    });
    test('the same for quip', async () => {
        assert.equal(open(await at(quipHass({ startedAt: ago(425), duration: 125, syncedAfter: 295 }))), true);
        assert.equal(open(await at(quipHass({ startedAt: ago(425), duration: 125, syncedAfter: 200 }))), false);
    });
    test('does not come back with a restart hours later', async () => {
        assert.equal(open(await at(ocleanHass({ stamp: ago(5 * 3600), duration: 125, polledAfter: 5 * 3600 - 130 }))), false);
    });
});

describe('waiting for the session', () => {
    const old = { stamp: ago(12 * 3600), duration: 125 };
    test('the brush was heard and not read since', async () => {
        const html = await shown({ ...old, signal: { value: -61, at: Date.now() - 60000 } }, { hold_duration: 1 });
        assert.match(html, /Toothbrush is awake/);
    });
    test('after a restart, when the last poll is not known', async () => {
        const hass = ocleanHass({ ...old, signal: { value: -61, at: Date.now() } });
        hass.states[`${P}last_poll`].state = 'unknown';
        assert.match(markup((await card(hass, { hold_duration: 1 })).render()), /Toothbrush is awake/);
    });
    test('not when asleep, heard long ago, or read just before', async () => {
        for (const opts of [old, { ...old, signal: { value: 'unknown', at: Date.now() } },
            { ...old, signal: { value: -61, at: Date.now() - 20 * 60000 } },
            { ...old, polledAfter: 12 * 3600 - 300, signal: { value: -61, at: Date.now() } }]) {
            assert.doesNotMatch(await shown(opts, { hold_duration: 1 }), /Toothbrush is awake/);
        }
    });
    test('not because a poll wrote the same value again', async () => {
        const hass = ocleanHass({ ...old, signal: { value: -61, at: Date.now() - 3600000 } });
        hass.states[`${P}signal_strength`].last_updated = ago(1);
        assert.doesNotMatch(markup((await card(hass, { hold_duration: 1 })).render()), /Toothbrush is awake/);
    });
    test('not over a session or a person picked in the week', async () => {
        const el = await card(ocleanHass({ ...old, signal: { value: -61, at: Date.now() } }), { idle_view: 'week' });
        el.render();
        await new Promise((r) => setTimeout(r, 20));
        assert.match(markup(el.render()), /Toothbrush is awake/);
        for (const [key, value] of [['_pick', { t: Date.now(), at: 1, duration: 1 }], ['_giveDone', { t: Date.now(), person: 'person.x' }]]) {
            el[key] = value;
            assert.doesNotMatch(markup(el.render()), /Toothbrush is awake/, key);
            el[key] = null;
        }
    });
    test('not on the week and today cards', async () => {
        for (const view of ['week', 'today']) {
            assert.doesNotMatch(await shown({ ...old, signal: { value: -61, at: Date.now() } }, { view }), /Toothbrush is awake/);
        }
    });
    test('lights the radio waves even under a recap that stays', async () => {
        const waves = async (signal) => (await card(ocleanHass({ ...old, signal }), { hold_duration: 0 }));
        const lit = await waves({ value: -61, at: Date.now() });
        assert.notEqual(markup(lit.render()), markup((await waves(null)).render()));
    });
    test('ends by itself when no poll gets through', async () => {
        const hass = ocleanHass({ ...old, signal: { value: -61, at: Date.now() } });
        const el = await card(hass, { hold_duration: 1 });
        assert.match(markup(el.render()), /Toothbrush is awake/);
        el._awaitSince -= 7 * 60000;
        assert.doesNotMatch(markup(el.render()), /Toothbrush is awake/);
    });
});
