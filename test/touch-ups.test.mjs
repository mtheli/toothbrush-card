// Touch-ups: a run soon after another, in the same place, counts as part of
// it (merge_touch_ups, on by default), as a handle that resumes a paused
// session does.

import test, { describe } from 'node:test';
import assert from 'node:assert/strict';
import { loadCard } from './helpers/replay.mjs';
import { markup } from './helpers/markup.mjs';
import { dayParts, foldTouchUps, touchUpSplit, TOUCH_UP_GAP_MS } from '../src/week-history.js';

// 18:00 local time: room for a morning and an afternoon session today.
const NOW = new Date(2026, 11, 1, 18, 0, 0);
const at = (h, m) => new Date(2026, 11, 1, h, m, 0).getTime() / 1000;
const ws = (state, epochSeconds) => ({ s: String(state), lu: epochSeconds });
/** A session of `peak` seconds ending at `end` (epoch seconds). */
const mountain = (end, peak) => [ws(0, end - peak - 30), ws(peak, end), ws(0, end + 11)];

async function idleCard(t, { config = {}, rows = null, routineRows = null, routine = '120' } = {}) {
    t.mock.timers.enable({ apis: ['Date'], now: NOW });
    const Card = await loadCard();
    const el = new Card();
    el.requestUpdate = () => {};
    const entities = {
        'sensor.b_state': { entity_id: 'sensor.b_state', device_id: 'dev1', platform: 'sonicare', translation_key: 'toothbrush_state' },
        'sensor.b_time': { entity_id: 'sensor.b_time', device_id: 'dev1', platform: 'sonicare', translation_key: 'brushing_time' },
        'sensor.b_routine': { entity_id: 'sensor.b_routine', device_id: 'dev1', platform: 'sonicare', translation_key: 'routine_length' },
    };
    const iso = NOW.toISOString();
    const states = {
        'sensor.b_state': { state: 'idle', attributes: {}, last_changed: iso, last_updated: iso },
        'sensor.b_time': { state: '0', attributes: { device_class: 'duration' }, last_changed: iso, last_updated: iso },
        'sensor.b_routine': { state: routine, attributes: {}, last_changed: iso, last_updated: iso },
    };
    const calls = [];
    const hass = {
        language: 'en',
        locale: { language: 'en', time_format: '24' },
        devices: { dev1: { id: 'dev1', name: 'Prestige', manufacturer: 'Philips', config_entries: ['ce1'] } },
        entities,
        states,
        callWS: async (msg) => {
            calls.push(msg);
            const out = {};
            if (rows) out['sensor.b_time'] = rows;
            if (routineRows) out['sensor.b_routine'] = routineRows;
            return out;
        },
    };
    el.setConfig({ type: 'custom:toothbrush-card', device_id: 'dev1', history_recap: false, ...config });
    el.hass = hass;
    return { el, hass, calls };
}

/** Render, let the history query answer, render again. */
async function settle(el) {
    el.render();
    await new Promise((r) => setImmediate(r));
    return markup(el.render());
}

const T = (h, m, s = 0) => new Date(2026, 11, 1, h, m, s).getTime();
/** A run of `duration` seconds that started at `start` (ms). */
const run = (start, duration, extra = {}) => ({
    startedAt: start, endedAt: start + duration * 1000, duration, target: 120, source: 'device', ...extra,
});

describe('folding touch-ups', () => {
    test('a run within 5 minutes joins the one before it', () => {
        const first = run(T(7, 0), 125);
        const touch = run(first.endedAt + TOUCH_UP_GAP_MS, 15);
        const [s, ...rest] = foldTouchUps([first, touch]);
        assert.equal(rest.length, 0);
        assert.equal(s.duration, 140);
        assert.equal(s.endedAt, touch.endedAt);
        assert.equal(s.startedAt, first.startedAt);
        assert.deepEqual(s.parts.map((p) => p.duration), [125, 15]);
    });

    test('a second later it is a session of its own', () => {
        const first = run(T(7, 0), 125);
        const later = run(first.endedAt + TOUCH_UP_GAP_MS + 1000, 15);
        assert.equal(foldTouchUps([first, later]).length, 2);
    });

    test('not across the morning and the evening', () => {
        const morning = run(T(13, 57), 120);
        const evening = run(T(14, 0, 30), 30);
        assert.equal(foldTouchUps([morning, evening]).length, 2);
    });

    test('a chain: each gap counts from the part before', () => {
        const a = run(T(19, 0), 100);
        const b = run(a.endedAt + 4 * 60_000, 20);
        const c = run(b.endedAt + 4 * 60_000, 10);
        const [s, ...rest] = foldTouchUps([c, a, b]);
        assert.equal(rest.length, 0, 'in any order');
        assert.equal(s.duration, 130);
        assert.deepEqual(s.parts.map((p) => p.duration), [100, 20, 10]);
    });

    test('written as the longest part and the rest', () => {
        const a = run(T(9, 56), 20);
        const b = run(a.endedAt + 90_000, 125);
        const c = run(b.endedAt + 30_000, 15);
        assert.deepEqual(touchUpSplit(foldTouchUps([a, b, c])[0]), { main: 125, rest: 35 });
        assert.equal(touchUpSplit(a), null);
    });

    test('high pressure adds up only where every part knows it', () => {
        const a = run(T(7, 0), 100, { pressureSeconds: 10 });
        const b = run(a.endedAt + 60_000, 20, { pressureSeconds: 4 });
        assert.equal(foldTouchUps([a, b])[0].pressureSeconds, 14);
        const c = run(a.endedAt + 60_000, 20, { pressureSeconds: null });
        assert.equal(foldTouchUps([a, c])[0].pressureSeconds, null, 'unknown stays unknown');
    });

    test('not across the start of midday, where the card has one', () => {
        const list = [run(T(10, 57), 120), run(T(11, 1), 15)];
        assert.equal(foldTouchUps(list).length, 1);
        assert.equal(foldTouchUps(list, undefined, undefined, dayParts({ daily_sessions: 3 })).length, 2);
    });

    test('leaves the list it was given alone', () => {
        const list = [run(T(7, 0), 125), run(T(7, 3), 15)];
        foldTouchUps(list);
        assert.equal(list.length, 2);
        assert.equal(list[0].duration, 125);
        assert.equal(list[0].parts, undefined);
    });
});

describe('a touch-up in the card', () => {
    const rows = [...mountain(at(7, 12), 125), ...mountain(at(7, 14), 15)];

    test('today: one ring, "2:05" with "+ 0:15", complete', async (t) => {
        const { el } = await idleCard(t, { config: { idle_view: 'today' }, rows });
        const html = await settle(el);
        const list = el._dailySessionList();
        assert.equal(list.length, 1);
        assert.equal(list[0].duration, 140);
        assert.match(html, /class="daily-ring full"/);
        assert.match(html, /daily-ring-text">2:05</);
        assert.match(html, /daily-ring-touchup">\+ 0:15</);
        assert.match(html, /2:05 \+ 0:15 · /, 'the banner below says it too');
        assert.ok(!html.includes('done-badge show day severe'), 'not "stopped early"');
    });

    test('switched off, they stay two sessions', async (t) => {
        const { el } = await idleCard(t, { config: { idle_view: 'today', merge_touch_ups: false }, rows });
        const html = await settle(el);
        assert.equal(el._dailySessionList().length, 2);
        assert.ok(!html.includes('daily-ring-touchup'));
    });

    test('a short first run with its touch-up counts as complete together', async (t) => {
        const { el } = await idleCard(t, {
            config: { idle_view: 'today' },
            rows: [...mountain(at(7, 12), 90), ...mountain(at(7, 14), 40)],
        });
        const html = await settle(el);
        assert.match(html, /class="daily-ring full"/);
        assert.match(html, /1:30 \+ 0:40/);
    });

    test('opened: the teeth show the parts, the line "2:05 + 0:15" without the target', async (t) => {
        const { el } = await idleCard(t, { config: { idle_view: 'today' }, rows });
        await settle(el);
        el._openDailySession(el._dailySessionList()[0]);
        const html = markup(el.render());
        assert.match(html, /timer-touchup">\+ 0:15</);
        assert.match(html.replace(/<[^>]*>/g, '').replace(/\s+/g, ' '), /2:05 \+ 0:15/);
        assert.doesNotMatch(html.replace(/<[^>]*>/g, ''), /\/ 2:00/, 'reads as a target of 2:15');
        assert.ok(html.includes('done-badge show'), 'a recap');
        assert.ok(!/done-badge show [a-z ]*severe/.test(html), 'complete, not stopped early');
    });

    test('the latched touch-up is shown as the whole session', async (t) => {
        const { el } = await idleCard(t, { config: { idle_view: 'today' }, rows });
        await settle(el);
        const folded = el._dailySessionList()[0];
        // The card saw the touch-up end: 15 s, stopped early on its own.
        el._completed = true;
        el._completedAt = folded.endedAt;
        el._completedDuration = 15;
        el._completedTarget = 120;
        el._completedIsFull = false;
        el._completedFace = { color: 'red', path: 'M0' };
        const rec = el._recFor(folded, 4);
        assert.equal(rec.duration, 140);
        assert.equal(rec.isFull, true);
        assert.equal(rec.face, null, "the handle's face judged the last part only");
        assert.equal(rec.at, el._completedAt);
        assert.equal(el._latchedWithTouchUps(el._dailySessionList(), 4).duration, 140);
    });
});
