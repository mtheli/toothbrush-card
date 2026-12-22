// One brush, several people: each run of a morning or an evening is given to
// a person by the rules in `people`, and the day views can show one of them.

import test, { describe } from 'node:test';
import assert from 'node:assert/strict';
import { attribute, sessionsForPerson, peopleNames } from '../src/people.js';
import { loadCard } from './helpers/replay.mjs';
import { markup } from './helpers/markup.mjs';

const run = (d, h, m, duration = 120) => ({ endedAt: new Date(2026, 11, d, h, m, duration).getTime(), duration });
const two = [{ name: 'Alex', match: { order: 1, min_runs: 2 } }, { name: 'Sam' }];
const who = (sessions, people = two) => attribute(sessions, people).map((s) => s.person);

describe('attribute', () => {
    test('two in an evening: the first is one person, the second the other', () => {
        assert.deepEqual(who([run(8, 22, 23), run(8, 22, 35)]), ['Alex', 'Sam']);
    });
    test('one alone goes to the person without a rule', () => {
        assert.deepEqual(who([run(8, 7, 0), run(8, 22, 0)]), ['Sam', 'Sam']);
    });
    test('a run past midnight belongs to the evening before it', () => {
        assert.deepEqual(who([run(8, 22, 0), run(9, 0, 30)]), ['Alex', 'Sam']);
    });
    test('sorted by time, whatever order they come in', () => {
        assert.deepEqual(who([run(8, 22, 35), run(8, 22, 23)]), ['Alex', 'Sam']);
    });
    test('by the half of the day', () => {
        const people = [{ name: 'Early', match: { part: 'morning' } }, { name: 'Late', match: { part: 'evening' } }];
        assert.deepEqual(who([run(8, 7, 0), run(8, 22, 0)], people), ['Early', 'Late']);
    });
    test('nobody matches and nobody is the rest: unattributed', () => {
        assert.deepEqual(who([run(8, 7, 0)], [{ name: 'Alex', match: { order: 2 } }]), [null]);
    });
});

describe('sessionsForPerson', () => {
    test('a short run soon after is a touch-up of the same person', () => {
        const list = [run(8, 22, 0), run(8, 22, 3, 20), run(8, 22, 10)];
        const alex = sessionsForPerson(list, two, 'Alex', true);
        assert.equal(alex.length, 1);
        assert.equal(alex[0].duration, 140);
        assert.equal(sessionsForPerson(list, two, 'Sam', true).length, 1);
    });
    test('two full runs back to back stay two people', () => {
        const list = [run(8, 22, 0), run(8, 22, 3)];
        assert.equal(sessionsForPerson(list, two, 'Alex', true).length, 1);
        assert.equal(sessionsForPerson(list, two, 'Sam', true).length, 1);
    });
});

test('peopleNames ignores a broken or missing list', () => {
    assert.deepEqual(peopleNames(undefined), []);
    assert.deepEqual(peopleNames('Sam'), []);
    assert.deepEqual(peopleNames([{}, { name: 'Sam' }]), ['Sam']);
});

test('a false start before a full run is folded into it, not counted as a person', () => {
    const list = [run(8, 22, 0, 20), run(8, 22, 1), run(8, 22, 5)];
    assert.equal(sessionsForPerson(list, two, 'Alex', true)[0].duration, 140);
    assert.equal(sessionsForPerson(list, two, 'Sam', true).length, 1);
});

describe('card', () => {
    const card = async (config) => {
        const Card = await loadCard();
        const el = new Card();
        el.requestUpdate = () => {};
        el.setConfig({ type: 'custom:toothbrush-card', device_id: 'dev1', ...config });
        el._daily = { sessions: [run(8, 22, 23), run(8, 22, 35)] };
        return el;
    };
    test('everybody by default, one person once picked', async () => {
        const el = await card({ people: two });
        assert.equal(el._dailySessionList().length, 2);
        el._pickPerson('Alex');
        assert.deepEqual(el._dailySessionList().map((s) => s.endedAt), [run(8, 22, 23).endedAt]);
        el._pickPerson(null);
        assert.equal(el._dailySessionList().length, 2);
    });
    test('`person` fixes the card to one of them', async () => {
        const el = await card({ people: two, person: 'Sam' });
        assert.deepEqual(el._dailySessionList().map((s) => s.endedAt), [run(8, 22, 35).endedAt]);
    });
    test('without `people` nothing changes', async () => {
        const el = await card({ person: 'Sam' });
        assert.equal(el._dailySessionList().length, 2);
    });
    test('under All, two full runs back to back stay two', async () => {
        const el = await card({ people: two });
        el._daily = { sessions: [run(8, 22, 0), run(8, 22, 3)] };
        assert.equal(el._dailySessionList().length, 2);
    });
    test('somebody else\'s latched run is not taken for the picked person\'s', async () => {
        const el = await card({ people: two });
        const a = run(8, 22, 0, 100), b = run(8, 22, 1, 100);
        el._daily = { sessions: [a, b] };
        Object.assign(el, { _completed: true, _completedAt: b.endedAt, _completedDuration: 100, _completedSource: 'live' });
        el._pickPerson('Alex');
        assert.equal(el._isNearest(el._dailySessionList()[0], b.endedAt), false);
        assert.equal(el._latchedIsSomebodyElses(), true);
        el._pickPerson('Sam');
        assert.equal(el._latchedIsSomebodyElses(), false);
        el._pickPerson(null);
        assert.equal(el._latchedIsSomebodyElses(), false);
    });
    test('buttons only while the card is not fixed to one person', async () => {
        const hass = { language: 'en' };
        assert.match(markup((await card({ people: two }))._renderPeople(hass)), /people-row/);
        assert.equal((await card({ people: two, person: 'Sam' }))._renderPeople(hass), '');
    });
});
