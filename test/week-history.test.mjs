// Sessions over several days: from an integration's get_sessions or rebuilt
// from the recorder, and how hard each one was brushed.

import test, { describe } from 'node:test';
import assert from 'node:assert/strict';
import {
    sessionsFromService, pressureSecondsFromHistory, pressureVerdict, normalizePressure, lastDays,
} from '../src/week-history.js';
import { mergeSession } from '../src/daily-history.js';

const ws = (state, epochSeconds) => ({ s: String(state), lu: epochSeconds });

const session = (sid, started, extra = {}) => ({
    session_id: sid, started_at: started, time_source: 'handle_clock',
    duration: 120, routine_length: 120, brushing_mode: 'clean', intensity: 'low',
    ...extra,
});

describe('sessions from get_sessions', () => {
    test('come back oldest first, ending start plus duration', () => {
        const out = sessionsFromService({
            status: 'ok',
            sessions: [
                session(2, '2026-12-08T18:47:00+00:00', { pressure_seconds: 19.7 }),
                session(1, '2026-12-08T06:12:00+00:00', { duration: 90, pressure_seconds: 0 }),
            ],
        });
        assert.deepEqual(out.map((s) => s.duration), [90, 120]);
        assert.equal(out[0].endedAt, Date.parse('2026-12-08T06:13:30Z'));
        assert.equal(out[0].pressureSeconds, 0);
        assert.equal(out[1].pressureSeconds, 19.7);
        assert.equal(out[1].source, 'device');
        assert.equal(out[1].target, 120);
    });

    test('a run under ten seconds is not a session', () => {
        // The handle switched on and off again: dropped as the recorder path
        // and the recap drop it, so it cannot make a place count as brushed.
        const out = sessionsFromService({
            status: 'ok',
            sessions: [
                session(1, '2026-12-08T06:12:00+00:00', { duration: 5 }),
                session(2, '2026-12-08T06:14:00+00:00', { duration: 10 }),
            ],
        });
        assert.deepEqual(out.map((s) => s.duration), [10]);
    });

    test('how far back the handle answers counts the short runs too', () => {
        // Its total counts every run it holds; compared with the filtered
        // list, a short run would read as older sessions it did not return.
        const out = sessionsFromService({
            status: 'ok',
            sessions: [
                session(1, '2026-12-08T06:12:00+00:00', { duration: 5 }),
                session(2, '2026-12-08T18:14:00+00:00'),
            ],
        });
        assert.equal(out.length, 1);
        assert.deepEqual(out.answered,
            { count: 2, oldest: Date.parse('2026-12-08T06:12:00Z') });
    });

    test('a missing pressure value stays unknown', () => {
        const [s] = sessionsFromService({ status: 'ok', sessions: [session(1, '2026-12-08T06:12:00Z')] });
        assert.equal(s.pressureSeconds, null);
        assert.equal(pressureVerdict(s), null);
    });

    test('no routine length falls back to two minutes', () => {
        const [s] = sessionsFromService({ status: 'ok',
            sessions: [session(1, '2026-12-08T06:12:00Z', { routine_length: null })] });
        assert.equal(s.target, 120);
    });

    test('anything but an ok answer is no answer', () => {
        assert.equal(sessionsFromService({ status: 'no_history', sessions: [] }), null);
        assert.equal(sessionsFromService({ status: 'no_device', sessions: [] }), null);
        assert.equal(sessionsFromService(undefined), null);
        assert.equal(sessionsFromService({ status: 'ok' }), null);
    });

    test('an ok answer without sessions is an empty week, not no answer', () => {
        assert.deepEqual(sessionsFromService({ status: 'ok', sessions: [] }), []);
    });

    test('the same session watched live is not counted twice', () => {
        // The handle keeps the start to the minute; the live session ended
        // when the duration sensor peaked, seconds off from start + duration.
        const [stored] = sessionsFromService({ status: 'ok',
            sessions: [session(7, '2026-12-08T18:47:00Z')] });
        const live = { duration: 121, endedAt: Date.parse('2026-12-08T18:49:41Z'), source: 'live' };
        const merged = mergeSession([stored], live, 120_000);
        assert.equal(merged.length, 1);
    });
});

describe('how hard a session was brushed', () => {
    const s = (pressureSeconds, duration = 120) => ({ duration, pressureSeconds });

    test('the seconds too hard count against the share', () => {
        assert.equal(pressureVerdict(s(0)), 'normal');
        assert.equal(pressureVerdict(s(12)), 'normal');
        assert.equal(pressureVerdict(s(12.1)), 'firm');
        assert.equal(pressureVerdict(s(48)), 'firm');
        assert.equal(pressureVerdict(s(48.1)), 'high');
        assert.equal(pressureVerdict(s(8.9, 20)), 'high');
    });

    test('the share is the card\'s choice', () => {
        assert.equal(pressureVerdict(s(30), 0.3), 'normal');
        assert.equal(pressureVerdict(s(1), 0), 'firm');
        assert.equal(pressureVerdict(s(60), 0.5), 'normal');
        assert.equal(pressureVerdict(s(61), 0.5), 'high');
        assert.equal(pressureVerdict(s(0), 0), 'normal');
    });

    test('a session from the recorder carries its verdict already', () => {
        assert.equal(pressureVerdict({ duration: 120, pressure: 'high' }), 'high');
        assert.equal(pressureVerdict({ duration: 120, pressure: null }), null);
        assert.equal(pressureVerdict({ duration: 120 }), null);
    });
});

describe('pressure from the recorder', () => {
    // A session from 1000 to 1120 (epoch seconds).
    const START = 1000 * 1000;
    const END = 1120 * 1000;
    const secs = (rows) => pressureSecondsFromHistory(rows, START, END);

    test('the time it read too hard in the session', () => {
        assert.equal(secs([ws('ok', 900), ws('too_high', 1050), ws('ok', 1060)]), 10);
    });

    test('too hard to the end of the session counts to its end', () => {
        assert.equal(secs([ws('ok', 900), ws('high', 1100)]), 20);
    });

    test('a reading without too hard is none', () => {
        assert.equal(secs([ws('ok', 1010), ws('optimal', 1030)]), 0);
        assert.equal(secs([ws('off', 500)]), 0);
    });

    test('too hard left standing from before is cut off at the next reading', () => {
        // The last session ended on "too hard"; this one reads ok a second in.
        assert.equal(secs([ws('on', 990), ws('off', 1001)]), 1);
        assert.equal(pressureVerdict({ duration: 120, pressureSeconds: secs([ws('on', 990), ws('off', 1001)]) }),
            'normal');
    });

    test('too hard only after the session does not count', () => {
        assert.equal(secs([ws('ok', 900), ws('too_high', 1200)]), 0);
    });

    test('no readings, or only unavailable ones, are no data', () => {
        assert.equal(secs([]), null);
        assert.equal(secs(undefined), null);
        assert.equal(secs([ws('unavailable', 900), ws('unknown', 1010)]), null);
    });

    test('judged by the same share as the handle\'s own seconds', () => {
        const rows = [ws('ok', 900), ws('too_high', 1050), ws('ok', 1065)];
        assert.equal(pressureVerdict({ duration: 120, pressureSeconds: secs(rows) }), 'firm');
        assert.equal(pressureVerdict({ duration: 120, pressureSeconds: secs(rows) }, 0.2), 'normal');
    });

    test('the readings the card knows', () => {
        assert.equal(normalizePressure('too_high'), 'high');
        assert.equal(normalizePressure('on'), 'high');
        assert.equal(normalizePressure('optimal'), 'normal');
        assert.equal(normalizePressure('unavailable'), null);
        assert.equal(normalizePressure('low'), 'low');
    });
});

describe('the last days', () => {
    test('seven local midnights, today last', (t) => {
        t.mock.timers.enable({ apis: ['Date'], now: new Date(2026, 11, 9, 18, 30) });
        const days = lastDays(Date.now());
        assert.equal(days.length, 7);
        assert.equal(days[6], new Date(2026, 11, 9).getTime());
        assert.equal(days[0], new Date(2026, 11, 3).getTime());
    });

    test('across the change to summer time', () => {
        const days = lastDays(new Date(2027, 2, 30, 12).getTime(), 3);
        assert.deepEqual(days.map((d) => new Date(d).getDate()), [28, 29, 30]);
        assert.ok(days.every((d) => new Date(d).getHours() === 0));
    });
});
