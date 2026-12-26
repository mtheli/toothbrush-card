// The card picker finds a card by its type, name and description. Whoever
// searches for a supported integration has to find this one, in any language.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { cardDescription, cardSuggestions, INTEGRATION_NAMES } from '../src/card-picker.js';

const languages = readdirSync(new URL('../src/locales/', import.meta.url))
    .map((file) => file.replace('.json', ''));

test('the description names every integration in every language', () => {
    for (const language of languages) {
        const text = cardDescription({ language });
        for (const name of INTEGRATION_NAMES) assert.ok(text.includes(name), `${language}: ${name}`);
    }
});

test('the description follows the language, and is English without one', () => {
    assert.match(cardDescription({ language: 'de' }), /Zahnbürste/);
    assert.match(cardDescription(undefined), /electric toothbrushes/);
});

test('a brush is suggested as the full card and in each variant', () => {
    const [full, compact, tile, today, week, ...more] = cardSuggestions({ language: 'de' }, 'brush1');
    assert.deepEqual(full, { config: { type: 'custom:toothbrush-card', device_id: 'brush1' } });
    assert.deepEqual(compact, {
        label: 'Kompakt',
        config: { type: 'custom:toothbrush-card', device_id: 'brush1', tooth_style: 'none' },
    });
    assert.deepEqual(tile, {
        label: 'Kachel',
        config: { type: 'custom:toothbrush-card', device_id: 'brush1', view: 'tile' },
    });
    assert.deepEqual(today, {
        label: 'Heute',
        config: { type: 'custom:toothbrush-card', device_id: 'brush1', view: 'today' },
    });
    assert.deepEqual(week, {
        label: 'Woche',
        config: { type: 'custom:toothbrush-card', device_id: 'brush1', view: 'week' },
    });
    assert.equal(more.length, 0);
});
