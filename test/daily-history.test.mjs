// The sessions of a day, read from recorder history for the idle view.

import test, { describe } from 'node:test';
import assert from 'node:assert/strict';
import {
    sessionsFromHistory, routineAt, classifySession, mergeSession,
    startOfDay, nextDay, sessionsOnDay,
} from '../src/daily-history.js';
import { foldTouchUps } from '../src/week-history.js';
import { framesFromFixture, decodeFrame } from './helpers/oralb-integration.mjs';

const ws = (state, epochSeconds) => ({ s: String(state), lu: epochSeconds });

/** A session of `peak` seconds ending at `end` (epoch seconds), then a wipe. */
const mountain = (end, peak) => [
    ws(0, end - peak - 30), ws(Math.round(peak / 2), end - Math.round(peak / 2)),
    ws(peak, end), ws(0, end + 11),
];

describe('every session in the history', () => {
    test('two sessions come back oldest first', () => {
        const rows = [...mountain(1000, 130), ...mountain(9000, 124)];
        assert.deepEqual(sessionsFromHistory(rows, 10), [
            { duration: 130, endedAt: 1000 * 1000 },
            { duration: 124, endedAt: 9000 * 1000 },
        ]);
    });

    test('the state a recorder window opens with is no session', () => {
        // Left standing at 120 since last night; the window opens at 500.
        const rows = [ws(120, 500), ...mountain(9000, 124)];
        assert.deepEqual(sessionsFromHistory(rows, 10, 500 * 1000).map((s) => s.duration), [124]);
        // Without the window start it would read as a session at 500.
        assert.equal(sessionsFromHistory(rows, 10).length, 2);
    });

    test('a button fumble between them is left out', () => {
        const rows = [...mountain(1000, 130), ...mountain(2000, 4), ...mountain(9000, 124)];
        assert.deepEqual(sessionsFromHistory(rows, 10).map((s) => s.duration), [130, 124]);
    });

    test('two sessions without a wipe in between are still two', () => {
        const rows = [ws(0, 0), ws(130, 130), ws(5, 400), ws(124, 520)];
        assert.deepEqual(sessionsFromHistory(rows, 10).map((s) => s.duration), [130, 124]);
    });

    test('a touch-up after a short run is a run of its own', () => {
        // 1:00, then the counter starts again at 1 with no wipe in between:
        // it falls back by less than a minute.
        const rows = [ws(0, 0), ws(60, 60), ws(1, 90), ws(60, 150)];
        assert.deepEqual(sessionsFromHistory(rows, 10), [
            { duration: 60, endedAt: 60000 },
            { duration: 60, endedAt: 150000 },
        ]);
    });

    test('a run first seen part-way through is a run of its own', () => {
        // A short run of 0:33, then one the link only caught at 0:17.
        const rows = [ws(0, 0), ws(33, 33), ws(17, 300), ws(22, 305)];
        assert.deepEqual(sessionsFromHistory(rows, 10).map((s) => s.duration), [33, 22]);
    });

    test('a late reading that the counter makes good at once is no run', () => {
        // Older advertisements arriving after newer ones, within a second.
        const rows = [ws(0, 0), ws(64, 64), ws(42, 64.1), ws(62, 64.2), ws(63, 64.3),
            ws(64, 64.4), ws(120, 120), ws(0, 130)];
        assert.deepEqual(sessionsFromHistory(rows, 10).map((s) => s.duration), [120]);
    });

    test('a 0 that the session peak overtakes at once is no second run', () => {
        // Sonicare, 15.12.: the handle clock set after the session wrote the
        // held 120 back over the 0 the timer had just been reset to.
        const rows = [ws(0, 0), ws(8, 8), ws(60, 60), ws(120, 120),
            ws(0, 124.229), ws(120, 124.233), ws(0, 531)];
        assert.deepEqual(sessionsFromHistory(rows, 10),
            [{ duration: 120, endedAt: 120 * 1000 }]);
    });

    test('a run started again right after a 0 stays a run of its own', () => {
        // Wiped, then a new run first seen at 0:03 - not the old 0:20 back.
        const rows = [ws(0, 0), ws(20, 20), ws(0, 21), ws(3, 24), ws(20, 41), ws(0, 60)];
        assert.deepEqual(sessionsFromHistory(rows, 10).map((s) => s.duration), [20, 20]);
    });

    test('an Oral-B iO 10 capture with late advertisements is its two sessions', () => {
        const frames = framesFromFixture(new URL('./fixtures/oralb-io10-issue3.json', import.meta.url));
        const rows = frames.map((f) => ({ s: String(decodeFrame(f.bytes, '1.1.3').brushTime),
            lu: Date.parse(f.ts.replace(' ', 'T')) / 1000 }));
        assert.deepEqual(sessionsFromHistory(rows, 10).map((s) => s.duration), [74, 123]);
    });

    test('unavailable readings are skipped, not read as zero', () => {
        const rows = [ws(0, 0), ws(60, 60), ws('unavailable', 70), ws(125, 125), ws(0, 140)];
        assert.deepEqual(sessionsFromHistory(rows, 10), [{ duration: 125, endedAt: 125000 }]);
    });

    test('no rows, no sessions', () => {
        assert.deepEqual(sessionsFromHistory([], 10), []);
        assert.deepEqual(sessionsFromHistory(undefined, 10), []);
    });
});

describe('the routine a session ran against', () => {
    test('the last reading before the session ended', () => {
        const rows = [ws(120, 100), ws(180, 500), ws(120, 900)];
        assert.equal(routineAt(rows, 600 * 1000, false), 180);
    });
    test('minutes are converted', () => {
        assert.equal(routineAt([ws(3, 100)], 600 * 1000, true), 180);
    });
    test('unknown when nothing was recorded before it', () => {
        assert.equal(routineAt([ws(120, 900)], 600 * 1000, false), 0);
    });
});

describe('complete or stopped early', () => {
    test('a three-minute routine stopped at 2:27 is not complete', () => {
        // The Prestige on the recap screenshot: a ring against a fixed 2:00
        // would read this as a full session, the banner says it stopped.
        assert.deepEqual(classifySession(147, 180, 6),
            { full: false, zonesDone: 4, target: 180, zones: 6 });
    });
    test('within the tolerance counts as complete', () => {
        assert.equal(classifySession(108, 120, 4).full, true);
        assert.equal(classifySession(107, 120, 4).full, false);
    });
    test('a complete session has every zone', () => {
        assert.equal(classifySession(135, 120, 4).zonesDone, 4);
    });
    test('no known routine falls back to two minutes and four zones', () => {
        assert.deepEqual(classifySession(64, 0, 0),
            { full: false, zonesDone: 2, target: 120, zones: 4 });
    });
});

describe('one session from two sources', () => {
    const SLACK = 120_000;
    test('the handle\'s record replaces the rebuilt session it matches', () => {
        const list = [{ duration: 120, endedAt: 1_000_000, source: 'history' }];
        const merged = mergeSession(list, { duration: 126, endedAt: 1_060_000, source: 'device' }, SLACK);
        assert.deepEqual(merged, [{ duration: 126, endedAt: 1_060_000, source: 'device' }]);
    });
    test('a rebuild does not displace the record', () => {
        const list = [{ duration: 126, endedAt: 1_060_000, source: 'device' }];
        const merged = mergeSession(list, { duration: 120, endedAt: 1_000_000, source: 'history' }, SLACK);
        assert.equal(merged[0].source, 'device');
    });
    test('a distinct session is added in order', () => {
        const list = [{ duration: 120, endedAt: 9_000_000, source: 'history' }];
        const merged = mergeSession(list, { duration: 90, endedAt: 1_000_000, source: 'live' }, SLACK);
        assert.deepEqual(merged.map((s) => s.endedAt), [1_000_000, 9_000_000]);
    });
    test('the record meets the nearest of two runs within the slack, not the first', () => {
        // Two runs 71 s apart, both seen by the recorder; the handle's record
        // of the second arrives. Taking the first in reach replaced the short
        // run and left the second twice.
        const list = [
            { duration: 15, endedAt: 1_000_000, source: 'history' },
            { duration: 40, endedAt: 1_071_000, source: 'history' },
        ];
        const merged = mergeSession(list, { duration: 41, endedAt: 1_072_000, source: 'device' }, SLACK);
        assert.deepEqual(merged.map((s) => [s.duration, s.source]),
            [[15, 'history'], [41, 'device']]);
    });
});

describe('the sessions of one day', () => {
    test('only those that ended between local midnights', () => {
        const day = startOfDay(new Date(2026, 11, 1, 15, 0).getTime());
        const list = [
            { endedAt: new Date(2026, 11, 1, 0, 0).getTime() - 1 },
            { endedAt: new Date(2026, 11, 1, 7, 12).getTime() },
            { endedAt: new Date(2026, 11, 1, 21, 48).getTime() },
            { endedAt: new Date(2026, 11, 2, 0, 0).getTime() },
        ];
        assert.equal(sessionsOnDay(list, day).length, 2);
    });
    test('the next day is a calendar day, not 24 hours', () => {
        const day = startOfDay(new Date(2026, 2, 29, 12).getTime());
        assert.equal(new Date(nextDay(day)).getDate(), 30);
        assert.equal(new Date(nextDay(day)).getHours(), 0);
    });
});

describe('a reading repeated after the session', () => {
    test('does not move its end (a restart restores the last value)', () => {
        const t0 = Date.parse('2026-12-13T06:41:45Z') / 1000;
        const rows = [
            { s: '0', lu: t0 - 60 },
            { s: '1', lu: t0 },
            { s: '160', lu: t0 + 160 },
            { s: '160', lu: Date.parse('2026-12-13T09:04:24Z') / 1000 },
            { s: '160', lu: Date.parse('2026-12-13T09:10:47Z') / 1000 },
        ];
        const out = sessionsFromHistory(rows, 10);
        assert.equal(out.length, 1);
        assert.equal(out[0].endedAt, (t0 + 160) * 1000);
    });
});

describe('two runs close together', () => {
    const T = Date.parse('2026-12-13T09:30:49Z');
    test('a touch-up after a session stays a run of its own', () => {
        const main = { duration: 160, endedAt: T, source: 'device' };
        const touch = { duration: 12, endedAt: T + 20_000, source: 'live' };
        assert.equal(mergeSession([main], touch, 120_000).length, 2);
    });
    test('two runs of the recorder stay two, however alike', () => {
        // 1:00, then a 1:00 touch-up 86 s later; no record from the handle.
        const a = { duration: 60, endedAt: T, source: 'history' };
        const b = { duration: 60, endedAt: T + 86_000, source: 'history' };
        assert.equal([a, b].reduce((l, s) => mergeSession(l, s, 120_000, { recorderRuns: true }), []).length, 2);
        // Also once a record has joined the first of them.
        const rec = { duration: 61, endedAt: T + 5_000, source: 'device' };
        assert.equal([a, b].reduce((l, s) => mergeSession(l, s, 120_000, { recorderRuns: true }), [rec]).length, 2);
    });
    test('the badge\'s session rebuilt from history is one of the recorder\'s runs', () => {
        const a = { duration: 74, endedAt: T, source: 'history' };
        const b = { duration: 123, endedAt: T + 165_000, source: 'history' };
        assert.equal(mergeSession([a, b], { ...b }, 120_000).length, 2);
    });
    test('readings that stopped part-way through are still the same session', () => {
        const main = { duration: 160, endedAt: T, source: 'device' };
        const partial = { duration: 90, endedAt: T - 70_000, source: 'history' };
        assert.equal(mergeSession([main], partial, 120_000).length, 1);
    });
});


describe('a run taken back a little by the next reading (#31)', () => {
    // Oral-B Live, iO 10, 20.12.: the integration counted on to 22 between
    // two handle readings; the handle's 20 came 943 ms after the 22 and stood
    // for 33.7 s before the wipe. One run of 20 s, one record of 20 s.
    const t0 = 1000;
    const climb = Array.from({ length: 19 }, (_, i) => ws(i, t0 + i));
    const trace = [...climb, ws(20, t0 + 20), ws(21, t0 + 21), ws(22, t0 + 22),
        ws(20, t0 + 22.943), ws(0, t0 + 56.669)];
    const durations = (rows, windowStart) =>
        sessionsFromHistory(rows, 10, windowStart).map((s) => s.duration);

    test('is one run of what the handle read', () => {
        assert.deepEqual(sessionsFromHistory(trace, 10),
            [{ duration: 20, endedAt: (t0 + 22.943) * 1000 }]);
    });

    test('also from REST-style rows', () => {
        const rest = trace.map((r) => ({ state: r.s, last_updated: new Date(r.lu * 1000).toISOString() }));
        assert.deepEqual(durations(rest), [20]);
    });

    test('also in a window that opens before it or in the middle of it', () => {
        assert.deepEqual(durations([ws(0, t0 - 100), ...trace], (t0 - 100) * 1000), [20]);
        // Opened at 0:10: the run is seen from there, the correction still folds.
        assert.deepEqual(durations(trace, (t0 + 10) * 1000), [20]);
    });

    test('shows once next to the record, not as 0:20 + 0:20', () => {
        const record = { duration: 20, endedAt: (t0 + 23) * 1000, source: 'device' };
        const runs = sessionsFromHistory(trace, 10).map((s) => ({ ...s, source: 'history' }));
        const merged = runs.reduce((l, s) => mergeSession(l, s, 120_000, { recorderRuns: true }), [record]);
        const shown = foldTouchUps(merged);
        assert.equal(shown.length, 1);
        assert.equal(shown[0].duration, 20);
    });

    test('two real 20 s runs with a reset between stay two', () => {
        // The reporter's control; it passes through 0, so it guards the
        // wipe, not the new rule.
        const second = Array.from({ length: 21 }, (_, i) => ws(i, t0 + 60 + i));
        const rows = [...climb, ws(20, t0 + 20), ws(0, t0 + 25), ...second, ws(0, t0 + 90)];
        assert.deepEqual(durations(rows), [20, 20]);
    });

    test('a correction in the middle of a run is still no second run', () => {
        // Counted on to 42, taken back to 40, caught up only 7 s later.
        const rows = [ws(0, 0), ws(40, 40), ws(41, 41), ws(42, 42), ws(40, 42.9),
            ws(48, 50), ws(120, 122), ws(0, 140)];
        assert.deepEqual(durations(rows), [120]);
    });

    test('a chain of small corrections folds into one run', () => {
        const rows = [...climb, ws(22, t0 + 22), ws(20, t0 + 22.5), ws(18, t0 + 23), ws(0, t0 + 50)];
        assert.deepEqual(durations(rows), [18]);
        // Each correction is when the run stood there: the 18 is measured
        // from the 20 at 39.9, not from the 22 at 22.
        const spaced = [ws(0, 0), ws(22, 22), ws(20, 39.9), ws(18, 40.5), ws(0, 60)];
        assert.deepEqual(durations(spaced), [18]);
    });

    test('a correction does not take a run under the minimum', () => {
        // A 12 s run, the last reading heard a late 9: still a run, of 9 s.
        const rows = [...Array.from({ length: 13 }, (_, i) => ws(i, i)), ws(9, 12.5), ws(0, 30)];
        assert.deepEqual(sessionsFromHistory(rows, 10), [{ duration: 9, endedAt: 12500 }]);
    });

    test('a touch-up from 1 after a corrected run stays a run of its own', () => {
        const rows = [...trace.slice(0, -1), ws(1, t0 + 30), ws(15, t0 + 44), ws(0, t0 + 60)];
        assert.deepEqual(durations(rows), [20, 15]);
    });
});

describe('a fall that is not a correction (#31)', () => {
    // Only a fall of at most 5 s that comes too soon for a run started again
    // is folded. Anything else stays a run of its own, as before: a touch-up
    // must never vanish into the run before it.

    test('a larger fall stays a run of its own, however soon', () => {
        // 25 → 20 is 5 s: a correction.
        assert.deepEqual(sessionsFromHistory([ws(0, 0), ws(25, 25), ws(20, 25.5), ws(0, 40)], 10)
            .map((s) => s.duration), [20]);
        // 26 → 20 is 6 s: two runs, the 20 short of the minimum or not.
        assert.deepEqual(sessionsFromHistory([ws(0, 0), ws(26, 26), ws(20, 26.5), ws(0, 40)], 10)
            .map((s) => s.duration), [26, 20]);
    });

    test('a small fall with time enough for a new run stays two', () => {
        // 57 s after the 60: a run started since could stand at 57.
        assert.deepEqual(sessionsFromHistory([ws(0, 0), ws(60, 60), ws(57, 118), ws(0, 130)], 10)
            .map((s) => s.duration), [60, 57]);
    });

    test('the leeway for the reading\'s timestamp is 2 s', () => {
        const at = (t) => sessionsFromHistory([ws(0, 0), ws(60, 60), ws(57, t), ws(0, 130)], 10)
            .map((s) => s.duration);
        assert.deepEqual(at(115), [60, 57]);
        assert.deepEqual(at(114.9), [57]);
    });

    // The value written again - restored after a restart, back from
    // unavailable - must not count as when the run reached it.
    test('a touch-up just below the run, right after the value is written again', () => {
        const rows = [ws(0, 0), ws(60, 60), ws(60, 1000), ws(58, 1010), ws(90, 1042), ws(0, 1050)];
        assert.deepEqual(sessionsFromHistory(rows, 10).map((s) => s.duration), [60, 90]);
    });

    test('also when it comes back from unavailable', () => {
        const rows = [ws(0, 0), ws(60, 60), ws('unavailable', 900), ws(60, 1000),
            ws(58, 1010), ws(90, 1042), ws(0, 1050)];
        assert.deepEqual(sessionsFromHistory(rows, 10).map((s) => s.duration), [60, 90]);
    });

    test('a corrected value is when the run stood there', () => {
        // Taken back to 20 at 22.9; a touch-up first seen at 18 by 42 s could
        // have started since then, so it is a run of its own.
        const rows = [ws(0, 0), ws(22, 22), ws(20, 22.9), ws(18, 42), ws(25, 49), ws(0, 60)];
        assert.deepEqual(sessionsFromHistory(rows, 10).map((s) => s.duration), [20, 25]);
    });

    test('the value a window opens with, written again, is no session', () => {
        const rows = [ws(120, 1000), ws('unavailable', 5000), ws(120, 5060)];
        assert.deepEqual(sessionsFromHistory(rows, 10, 1000 * 1000), []);
        // Nor does it hide the one brushed after it.
        const after = [...rows, ws(0, 6000), ws(60, 6060), ws(0, 6070)];
        assert.deepEqual(sessionsFromHistory(after, 10, 1000 * 1000),
            [{ duration: 60, endedAt: 6060 * 1000 }]);
        // A run under way as the window opens still counts.
        assert.deepEqual(sessionsFromHistory([ws(50, 1000), ws(120, 1070), ws(0, 1080)], 10, 1000 * 1000),
            [{ duration: 120, endedAt: 1070 * 1000 }]);
    });

    test('a correction of the value a window opens with is no session', () => {
        // The window opens on 60, stamped 1000: a 57 at 1010 cannot be a run
        // started since, so it corrects the last session - not one of this window.
        const rows = [ws(60, 1000), ws(57, 1010), ws(0, 1030)];
        assert.deepEqual(sessionsFromHistory(rows, 10, 1000 * 1000), []);
        // 60 s later it could be a run of its own.
        const later = [ws(60, 1000), ws(57, 1060), ws(0, 1080)];
        assert.deepEqual(sessionsFromHistory(later, 10, 1000 * 1000).map((s) => s.duration), [57]);
    });

    test('a wipe the recorder missed still joins two runs, as before', () => {
        // Corrected to 20, then no reading until a run first seen at 45: a
        // rise without a 0 is the same run. Without the overshoot the old
        // parser said the same; the 20 s run is not told apart.
        const rows = [...Array.from({ length: 23 }, (_, i) => ws(i, i)), ws(20, 22.943),
            ws('unavailable', 30), ws(45, 70), ws(120, 145), ws(0, 160)];
        assert.deepEqual(sessionsFromHistory(rows, 10).map((s) => s.duration), [120]);
    });
});
