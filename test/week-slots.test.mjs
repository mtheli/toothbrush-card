// The week's places: a morning and an evening per day.

import test, { describe } from 'node:test';
import assert from 'node:assert/strict';
import { dayParts, slotOf, slotBounds, weekSlots, pageDays, sessionStart, brushStreak } from '../src/week-history.js';

const at = (d, h, m = 0) => new Date(2026, 11, d, h, m, 0).getTime();
const day = (d) => new Date(2026, 11, d).getTime();
const session = (d, h, m, duration = 120) => ({
    startedAt: at(d, h, m), endedAt: at(d, h, m) + duration * 1000, duration, target: 120,
});

describe('which place a session belongs to', () => {
    test('morning runs from three to two in the afternoon', () => {
        assert.deepEqual(slotOf(at(9, 3)), { day: day(9), part: 'morning' });
        assert.deepEqual(slotOf(at(9, 13, 59)), { day: day(9), part: 'morning' });
        assert.deepEqual(slotOf(at(9, 14)), { day: day(9), part: 'evening' });
    });

    test('half past twelve at night is the evening before', () => {
        assert.deepEqual(slotOf(at(9, 0, 30)), { day: day(8), part: 'evening' });
        assert.deepEqual(slotOf(at(9, 2, 59)), { day: day(8), part: 'evening' });
    });

    test('the start counts, not the end', () => {
        // Begun at 13:59, ended at 14:01: still the morning's.
        const s = session(9, 13, 59);
        assert.equal(slotOf(sessionStart(s)).part, 'morning');
        // Without a start of its own, the end minus the duration.
        assert.equal(sessionStart({ endedAt: at(9, 14, 1), duration: 120 }), at(9, 13, 59));
    });

    test('the evening ends at three the next morning', () => {
        assert.deepEqual(slotBounds(day(9), 'evening'), { start: at(9, 14), end: at(10, 3) });
    });
});

describe('three parts of the day', () => {
    const parts3 = dayParts({ daily_sessions: 3 });
    test('midday runs from eleven to five', () => {
        assert.deepEqual([at(9, 10, 59), at(9, 11), at(9, 16, 59), at(9, 17)].map((ms) => slotOf(ms, parts3).part),
            ['morning', 'midday', 'midday', 'evening']);
        assert.deepEqual(slotOf(at(9, 0, 30), parts3), { day: day(8), part: 'evening' });
        assert.deepEqual(slotBounds(day(9), 'midday', parts3), { start: at(9, 11), end: at(9, 17) });
        assert.deepEqual(slotBounds(day(9), 'evening', parts3), { start: at(9, 17), end: at(10, 3) });
    });
    test('its hours can be set; what does not fit leaves both at their default', () => {
        const from = (config) => dayParts({ daily_sessions: 3, ...config }).map((p) => p.from);
        assert.deepEqual(from({ midday_from: 12, evening_from: 16 }), [3, 12, 16]);
        for (const bad of [{ midday_from: 18, evening_from: 12 }, { midday_from: 18 }, { midday_from: 'x' }]) {
            assert.deepEqual(from(bad), [3, 11, 17], JSON.stringify(bad));
        }
        assert.deepEqual(from({ daily_sessions: 2, midday_from: 12, evening_from: 16 }), [3, 14]);
    });
    test('a day in the streak needs all three', () => {
        const all = (d) => [session(d, 7, 0), session(d, 12, 30), session(d, 20, 0)];
        const streak = (list) => brushStreak(list, at(13, 21), -Infinity, day(1), undefined, [], parts3);
        assert.deepEqual(streak([...all(11), ...all(12), ...all(13)]), { days: 3, capped: false });
        assert.deepEqual(streak([...all(11), session(12, 7, 0), session(12, 20, 0), ...all(13)]), { days: 1, capped: false });
    });
});

describe('the places of a week', () => {
    const days = pageDays(at(9, 18));

    test('seven days ending today', () => {
        assert.equal(days.length, 7);
        assert.equal(days[0], day(3));
        assert.equal(days[6], day(9));
        assert.equal(pageDays(at(9, 18), -1)[6], day(2));
    });

    test('done, missed and open', () => {
        const week = weekSlots([session(8, 7, 0), session(9, 7, 5)], days, at(9, 18));
        const [mon, tue] = [week[5], week[6]];
        assert.equal(mon.morning.state, 'done');
        assert.equal(mon.evening.state, 'missed');
        assert.equal(tue.morning.state, 'done');
        assert.equal(tue.evening.state, 'open', 'today until three tonight');
    });

    test('the session to prefer is the nearest in reach, not the first', () => {
        // A short run, then the one just finished 71 s later: both are within
        // the two minutes of slack, the place shows the one preferred.
        const short = session(9, 7, 0, 15);
        const long = { ...session(9, 7, 0, 130), endedAt: short.endedAt + 71_000 };
        const week = weekSlots([short, long], days, at(9, 18), -Infinity, long.endedAt);
        assert.equal(week[6].morning.session.duration, 130);
    });

    test('a short run after a complete session does not undo the place', () => {
        const full = session(9, 7, 0, 150);
        const short = session(9, 7, 10, 25);
        const complete = (s) => s.duration >= 108;
        const week = weekSlots([full, short], days, at(9, 8), -Infinity, short.endedAt, 120_000, complete);
        assert.equal(week[6].morning.session.duration, 150);
        assert.equal(week[6].morning.count, 2);
        // Nothing complete before it: the run just finished is what shows.
        const first = session(9, 7, 0, 30);
        const again = weekSlots([first, short], days, at(9, 8), -Infinity, short.endedAt, 120_000, complete);
        assert.equal(again[6].morning.session.duration, 25);
    });

    test('this morning is open until two, then missed', () => {
        assert.equal(weekSlots([], days, at(9, 13, 0))[6].morning.state, 'open');
        assert.equal(weekSlots([], days, at(9, 14, 1))[6].morning.state, 'missed');
    });

    test('where the data does not reach, a place is unknown, not missed', () => {
        const week = weekSlots([], days, at(9, 18), at(6, 20));
        assert.equal(week[2].morning.state, 'unknown', 'Saturday');
        assert.equal(week[3].morning.state, 'unknown', 'Sunday morning, before the data');
        assert.equal(week[3].evening.state, 'unknown', 'Sunday evening began before it too');
        assert.equal(week[4].morning.state, 'missed', 'Monday is covered');
    });

    test('several in one place: the longest shows, the rest is counted', () => {
        const short = session(6, 12, 0, 45);
        const long = session(6, 7, 0, 125);
        const evening = session(6, 21, 0, 123);
        const week = weekSlots([short, long, evening], days, at(9, 18));
        assert.equal(week[3].morning.session, long);
        assert.equal(week[3].extra, 1);
    });

    test('but the session the line describes wins its place', () => {
        const short = session(9, 12, 0, 45);
        const long = session(9, 7, 0, 125);
        const week = weekSlots([long, short], days, at(9, 18), -Infinity, short.endedAt);
        assert.equal(week[6].morning.session, short);
    });
});

describe('the streak: days in a row with both places brushed', () => {
    const both = (d) => [session(d, 7, 0), session(d, 20, 0)];
    test('counts back to the first day with a place missed', () => {
        const list = [session(10, 7, 0), ...both(11), ...both(12), ...both(13)];
        // The 14th at noon: the evening is still to come and breaks nothing.
        const s = brushStreak([...list, session(14, 7, 0)], at(14, 12), -Infinity, day(1));
        assert.deepEqual(s, { days: 3, capped: false });
    });

    test('today counts once both its places are brushed', () => {
        const list = [...both(12), ...both(13)];
        assert.equal(brushStreak(list, at(13, 21), -Infinity, day(1)).days, 2);
    });

    test('a morning gone by unbrushed today ends it', () => {
        const list = [...both(12), ...both(13)];
        assert.deepEqual(brushStreak(list, at(14, 15), -Infinity, day(1)), { days: 0, capped: false });
    });

    test('a run that reaches the loaded data may go on further back', () => {
        const list = [...both(12), ...both(13)];
        assert.deepEqual(brushStreak(list, at(13, 21), -Infinity, day(12)), { days: 2, capped: true });
        // Or reaches what the data cannot answer for.
        assert.deepEqual(brushStreak(list, at(13, 21), day(12), day(1)), { days: 2, capped: true });
    });
});
