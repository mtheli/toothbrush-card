// `language` in the card config stands in for the profile language in
// everything the card writes: zone and mode names and dates included.

import test from 'node:test';
import assert from 'node:assert/strict';
import { loadCard } from './helpers/replay.mjs';
import { formatClock, formatDecimal, formatWeekday } from '../src/locale.js';

const TUESDAY_EVENING = new Date(2026, 11, 22, 20, 30).getTime();

async function card(language, locale = {}) {
    const Card = await loadCard();
    const el = new Card();
    el.requestUpdate = () => {};
    el.setConfig({ type: 'custom:toothbrush-card', device_id: 'dev1', ...(language ? { language } : {}) });
    el._hass = { language: 'en', locale: { language: 'en', ...locale }, states: {} };
    return el;
}

test('zone and mode names follow the option', async () => {
    const el = await card('de');
    assert.equal(el._getSectorLabel('sector_1', 0, ['lower_right']), 'Unten rechts');
    assert.equal(el._getSectorLabel('success', -1, []), 'Fertig');
    assert.equal(el._getModeLabel('deep_clean'), 'Tiefenreinigung');
});

test('without the option they follow the profile', async () => {
    const el = await card();
    assert.equal(el._getSectorLabel('sector_1', 0, ['lower_right']), 'Lower right');
    assert.equal(el._getModeLabel('deep_clean'), 'Deep Clean');
});

test('day names follow the option', async () => {
    assert.match(formatWeekday((await card('de'))._textHass, TUESDAY_EVENING), /^Di/);
    assert.match(formatWeekday((await card())._textHass, TUESDAY_EVENING), /^Tue/);
});

test('an explicit clock and number format in the profile stay', async () => {
    const hass = (await card('de', { time_format: '12', number_format: 'comma_decimal' }))._textHass;
    assert.match(formatClock(hass, TUESDAY_EVENING), /^8:30/);
    assert.equal(formatDecimal(hass, 5.7, 1), '5.7');
});
