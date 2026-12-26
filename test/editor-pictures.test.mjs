// The pictures the editor offers for the position of the chips.

import test from 'node:test';
import assert from 'node:assert/strict';
import { chipsPositionImage } from '../src/editor-pictures.js';

const svg = (url) => {
    const [head, body] = url.split(',');
    assert.equal(head, 'data:image/svg+xml');
    return decodeURIComponent(body);
};
/** How far down the marked chips sit. */
const chipsY = (text) => [...text.matchAll(/<rect x="\d+" y="(\d+)"[^>]*fill="#009ac7"/g)].map((m) => Number(m[1]));

test('the chips are marked above the teeth or below them, in both themes', () => {
    for (const key of ['src', 'src_dark']) {
        const [top, bottom] = ['top', 'bottom'].map((p) => svg(chipsPositionImage(p)[key]));
        const middle = (text) => Number(/<circle cx="48" cy="(\d+)"/.exec(text)[1]);
        assert.equal(chipsY(top).length, 3);
        assert.equal(chipsY(bottom).length, 3);
        assert.ok(chipsY(top)[0] < middle(top));
        assert.ok(chipsY(bottom)[0] > middle(bottom));
    }
});

test('without the teeth the picture shows the timer', () => {
    for (const position of ['top', 'bottom']) {
        assert.doesNotMatch(svg(chipsPositionImage(position, false).src), /stroke-dasharray/);
    }
});
