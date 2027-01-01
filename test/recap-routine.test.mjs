// The routine a recap is measured against when the card did not watch the
// session: only the duration reading still stands, and the mode may have been
// switched since. The recorder knows what was in force when it ended.

import test, { describe } from 'node:test';
import assert from 'node:assert/strict';
import { loadCard } from './helpers/replay.mjs';
import { laifenHass } from './helpers/laifen-integration.mjs';

const NOW = Date.now();
const at = (minutesAgo, state) => ({ s: String(state), lu: (NOW - minutesAgo * 60_000) / 1000 });
const tick = () => new Promise((resolve) => setImmediate(resolve));

/** An idle Laifen whose timer stands, opened after the session; `history` answers by entity. */
async function opened({ timer = 120, minutes, history, config = {} }) {
    const Card = await loadCard();
    const el = new Card();
    el.requestUpdate = () => {};
    el.setConfig({ type: 'custom:toothbrush-card', device_id: 'dev1', idle_view: 'teeth', ...config });
    const calls = [];
    const show = (next = {}) => {
        const hass = laifenHass({ model: 'wave', status: 'Idle', timer, routineMinutes: minutes, ...next });
        const timerId = Object.keys(hass.states).find((id) => id.endsWith('_timer'));
        const routineId = Object.keys(hass.states)
            .find((id) => id.startsWith('number.') && id.includes('brushing_duration'));
        hass.states[timerId].last_changed = new Date(NOW).toISOString();
        hass.callWS = async (msg) => {
            calls.push(msg);
            return history({ timerId, routineId });
        };
        el.hass = hass;
        el.render();
    };
    show();
    await tick();
    el.render();
    return { el, calls, show };
}

/** Brushed an hour ago with one routine, switched to another half an hour ago. */
const switched = (duration, before, after) => ({ timerId, routineId }) => ({
    [timerId]: [at(62, 0), at(61, 60), at(60, duration)],
    [routineId]: [at(600, before), at(30, after)],
});

describe('a session the card did not watch, the mode switched since', () => {
    test('is complete by the routine it was brushed with', async () => {
        const { el } = await opened({ minutes: 3, history: switched(120, 2, 3) });
        assert.equal(el._completedSource, 'reading');
        assert.equal(el._completedTarget, 120);
        assert.equal(el._completedIsFull, true);
    });

    test('and stays stopped early when a shorter one is set', async () => {
        const { el } = await opened({ minutes: 2, history: switched(120, 3, 2) });
        assert.equal(el._completedTarget, 180);
        assert.equal(el._completedIsFull, false);
    });

    test('a restart that writes the reading again does not date it by that', async () => {
        const { el } = await opened({
            minutes: 3,
            history: (ids) => {
                const rows = switched(120, 2, 3)(ids);
                rows[ids.timerId].push(at(5, 'unavailable'), at(4, 120));
                return rows;
            },
        });
        assert.equal(el._completedTarget, 120);
    });

    test('asks the recorder once, not on every render', async () => {
        const { el, calls } = await opened({ minutes: 3, history: switched(120, 2, 3) });
        for (let i = 0; i < 5; i++) { el.render(); await tick(); }
        assert.equal(calls.length, 1);
    });

    test('a newer session gets its own answer', async () => {
        const { el, calls, show } = await opened({ minutes: 3, history: switched(120, 2, 3) });
        show({ timer: 100 });
        assert.equal(el._completedTarget, 0);
        await tick();
        assert.equal(calls.length, 2);
        assert.equal(el._completedTarget, 0, 'the recorder only knows the one before');
    });
});

describe('where the recorder cannot say', () => {
    for (const [name, history] of [
        ['no rows', () => ({})],
        ['a last session of another length', switched(90, 2, 3)],
        ['a query that fails', () => { throw new Error('recorder down'); }],
    ]) {
        test(`${name}: the routine set now, and no asking on every render`, async () => {
            const { el, calls } = await opened({ minutes: 3, history });
            for (let i = 0; i < 5; i++) { el.render(); await tick(); }
            assert.equal(el._completedTarget, 0);
            assert.equal(el._completedIsFull, false);
            assert.equal(calls.length, 1);
        });
    }

    test('a configured routine or history_recap: false asks nothing', async () => {
        for (const config of [{ routine_length: 120 }, { history_recap: false }]) {
            const { calls } = await opened({ minutes: 3, history: switched(120, 2, 3), config });
            assert.equal(calls.length, 0);
        }
    });

    test('tries again after half a minute, three times at most', async (t) => {
        t.mock.timers.enable({ apis: ['Date'], now: NOW });
        const { el, calls } = await opened({ minutes: 3, history: () => ({}) });
        for (let i = 0; i < 6; i++) {
            t.mock.timers.tick(31_000);
            el.render();
            await tick();
        }
        assert.equal(calls.length, 3);
    });
});
