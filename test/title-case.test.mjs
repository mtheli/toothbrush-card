// Title Case on every word is for English texts only: "Lower Front", but
// "Unten vorne" and "Долу отпред". The stylesheet keys it to a class.

import test from 'node:test';
import assert from 'node:assert/strict';
import { readsEnglish } from '../src/translations.js';
import { loadCard } from './helpers/replay.mjs';
import { markup } from './helpers/markup.mjs';

async function titleCase(language, config = {}) {
    const Card = await loadCard();
    const el = new Card();
    el.requestUpdate = () => {};
    el.setConfig({ type: 'custom:toothbrush-card', device_id: 'dev1', history_recap: false, ...config });
    el.hass = {
        language, locale: { language },
        devices: { dev1: { id: 'dev1', manufacturer: 'Philips', name: 'Brush', config_entries: ['ce1'] } },
        entities: {
            'sensor.s_state': {
                entity_id: 'sensor.s_state', device_id: 'dev1',
                platform: 'philips_sonicare_ble', translation_key: 'handle_state',
            },
        },
        states: { 'sensor.s_state': { state: 'standby', attributes: {}, last_changed: null } },
        callWS: async () => ({}),
    };
    return /<ha-card[^>]*class="[^"]*\btitle-case\b/.test(markup(el.render()));
}

test('an English profile gets Title Case', async () => {
    assert.equal(await titleCase('en'), true);
});

test('a translated card does not', async () => {
    for (const language of ['bg', 'de', 'zh-Hans']) {
        assert.equal(await titleCase(language), false, language);
    }
});

test('a language without a translation shows English texts, so it does', async () => {
    assert.equal(await titleCase('fr'), true);
    assert.equal(readsEnglish(undefined), true);
});

test('the language option decides, not the profile', async () => {
    assert.equal(await titleCase('en', { language: 'bg' }), false);
    assert.equal(await titleCase('bg', { language: 'en' }), true);
});
