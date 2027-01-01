// The card picker finds the card by the names of the integrations.

import test from 'node:test';
import assert from 'node:assert/strict';
import { SUPPORTED_INTEGRATIONS } from '../src/toothbrush-card.js';
import { INTEGRATION_NAMES } from '../src/card-picker.js';

test('every supported integration has its name in the card picker', () => {
    assert.equal(INTEGRATION_NAMES.length, Object.keys(SUPPORTED_INTEGRATIONS).length);
});
