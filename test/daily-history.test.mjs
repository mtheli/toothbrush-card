// The sessions of a day, read from recorder history for the idle view.

import test, { describe } from 'node:test';
import assert from 'node:assert/strict';
import {
    sessionsFromHistory, routineAt, classifySession, mergeSession,
    startOfDay, nextDay, sessionsOnDay,
} from '../src/daily-history.js';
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

