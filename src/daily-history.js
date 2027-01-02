// The sessions of a day, as the idle card shows them.
//
// Everything here works on plain data - recorder rows in, a list of sessions
// out - so that the recap and the daily view read history the same way and
// can be tested without a card around them.

import { BRUSHING_DURATION, COMPLETION_TOLERANCE } from './session-state.js';

const rowTime = (row) => (row.lu !== undefined
    ? row.lu * 1000
    : Date.parse(row.last_updated) || 0);
const rowValue = (row) => parseFloat(row.s !== undefined ? row.s : row.state);

/**
 * Longer than this nobody brushes: the end was missed, as a brush that only
 * broadcasts can be out of range when it is switched off.
 */
export const SWITCH_MAX_S = 15 * 60;
// How close to the end of a run the integration writes how long it was.
const RESULT_MS = 5000;

/**
 * Every session in the history of a brushing switch (on while the brush
 * runs), oldest first, for handles that report no elapsed time. Runs at most
 * `gapS` apart are one session, as far as the integration counts them so.
 *
 * `durationAt(ms)`, where given, is the integration's own figure written at
 * that moment, or NaN. It knows about a start the switch came late for.
 */
export function sessionsFromSwitch(rows, minDuration, { windowStart = null, gapS = 0, durationAt = null } = {}) {
    const runs = [];
    let since = null;
    let known = false;
    let before = null;
    for (const row of rows || []) {
        const state = row.s !== undefined ? row.s : row.state;
        const ts = rowTime(row);
        if (state === 'on') {
            // Still on from a run whose end was missed: this is the next one.
            if (since === null || ts - since > SWITCH_MAX_S * 1000) {
                since = ts;
                // Already on as the window opens: when it began is not known.
                known = windowStart === null || ts > windowStart;
            }
        } else if (state === 'off') {
            const seconds = (ts - since) / 1000;
            // Straight after unavailable it is Home Assistant starting, not the
            // motor stopping: when that was is not known.
            if (since !== null && known && before !== 'unavailable' && seconds <= SWITCH_MAX_S) {
                const figure = durationAt ? durationAt(ts) : NaN;
                const told = figure > 0 && figure <= SWITCH_MAX_S ? figure : null;
                const last = runs[runs.length - 1];
                // The integration measures the gap from the start it worked
                // out, which is before the switch came on by what its figure
                // holds beyond both runs.
                const lead = last && told ? Math.max(0, told - seconds - last.duration) : 0;
                if (last && (since - last.endedAt) / 1000 - lead <= gapS) {
                    last.duration = told >= last.duration ? told : last.duration + seconds;
                    last.endedAt = ts;
                } else {
                    runs.push({ duration: told ?? seconds, endedAt: ts });
                }
            }
            since = null;
        }
        // Unavailable says nothing about the motor: it ends no run.
        before = state;
    }
    return runs.map((run) => ({ ...run, duration: Math.round(run.duration) }))
        .filter((s) => s.duration >= minDuration);
}

/** The reading written as a session ended, in the entity's own unit; NaN for none. */
export function readingAt(rows, endedAt) {
    const row = (rows || []).filter((r) => Math.abs(rowTime(r) - endedAt) <= RESULT_MS).at(-1);
    return row ? rowValue(row) : NaN;
}

/** When a history row was written, in ms; null when it says nothing usable. */
export function rowTimeMs(row) {
    const ms = row ? rowTime(row) : 0;
    return ms > 0 ? ms : null;
}

/**
 * Every session in a run of duration readings, oldest first.
 *
 * rows: chronological history states; WS compressed keys are s/lu (state /
 * last_updated epoch seconds), REST-style objects use state/last_updated.
 * A session is a "mountain": a rise out of zero, or a fall while still
 * positive (two sessions without an observed wipe in between), starts a new
 * one; its peak is the duration, and the moment of the peak is when it ended.
 * Mountains below minDuration are button fumbles and are left out.
 *
 * windowStart (ms), when the rows are a recorder window from that moment:
 * rows up to it are the state the window opened with, not a session.
 */
// How soon a late reading is overtaken again by the one it fell behind.
const ECHO_MS = 5000;

/** Whether readings[i], below `prev`, is back at `prev` within ECHO_MS. */
function isEcho(readings, i, prev) {
    for (let j = i + 1; j < readings.length && readings[j].ts - readings[i].ts <= ECHO_MS; j++) {
        if (readings[j].v >= prev) return true;
    }
    return false;
}

// How far a run counted on between two readings can be taken back by the next;
// a larger fall is always read as a run started again.
const CORRECTION_S = 5;
// Leeway between a reading's timestamp and the counter value it carries.
const READING_SLACK_MS = 2000;

/**
 * Whether a fall from the reading at prevTs to v at ts is too quick for a new
 * run: one standing at v seconds must have started v seconds before ts, so
 * after the last reading of the old one.
 */
function tooSoonForNewRun(v, ts, prevTs) {
    return ts - prevTs + READING_SLACK_MS < v * 1000;
}

/** Whether readings[i], a 0, is back at exactly `prev` within ECHO_MS. */
function isRestored(readings, i, prev) {
    for (let j = i + 1; j < readings.length && readings[j].ts - readings[i].ts <= ECHO_MS; j++) {
        if (readings[j].v === prev) return true;
        if (readings[j].v > 0) return false;
    }
    return false;
}

export function sessionsFromHistory(rows, minDuration, windowStart = null) {
    const sessions = [];
    let peak = 0;
    let peakTs = 0;
    // The run's highest reading, a correction left aside: whether it was
    // long enough to count is not undone by the handle taking 2 s back.
    let top = 0;
    let prev = 0;
    let prevTs = 0;
    const readings = (rows || [])
        .map((row) => ({ v: rowValue(row), ts: rowTime(row) }))
        .filter((r) => Number.isFinite(r.v));
    for (const [i, { v, ts }] of readings.entries()) {
        // The recorder opens a window with the state in force at its start,
        // stamped with the start: a reading left standing from the last
        // session, not a new one. It only sets where the run begins, and the
        // same value written again later is no new peak.
        if (windowStart !== null && ts <= windowStart) {
            peak = v;
            peakTs = ts;
            prev = v;
            prevTs = ts;
            continue;
        }
        // The counter only counts up within a run, but a reading can arrive
        // late: an Oral-B handle's older advertisements show up after newer
        // ones (64, 42, 62, 63, 64 within a second). A fall that the counter
        // makes good within seconds is such an echo, not a run. Any other
        // fall is a run started again - a touch-up at 1 after a 1:00 run, or
        // a run first seen at 0:17 after one of 0:33.
        if (v > 0 && prev > 0 && v < prev && isEcho(readings, i, prev)) continue;
        // A small fall that comes too soon for a run started again is a
        // correction of the same run: an integration that counts on between
        // the handle's readings (Oral-B Live, 18, 20, 21, 22, then the
        // handle's 20 within a second). The handle's value stands. Only small
        // ones: a larger fall stays a run of its own, as before, so that a
        // touch-up is never folded into the session before it.
        if (v > 0 && prev > 0 && v < prev && prev - v <= CORRECTION_S
            && tooSoonForNewRun(v, ts, prevTs)) {
            peak = v;
            peakTs = ts;
            prev = v;
            prevTs = ts;
            continue;
        }
        // A 0 that the same reading overtakes again within seconds is no wipe
        // either: written over by a value held from before (a Sonicare handle
        // whose clock was set after a session read 120, 0, 120 within 4 ms).
        // A run started again climbs from the bottom; it cannot stand at the
        // last one's peak that soon.
        if (v <= 0 && prev > 0 && isRestored(readings, i, prev)) continue;
        if (v > 0 && (prev <= 0 || v < prev)) {
            if (top >= minDuration) sessions.push({ duration: peak, endedAt: peakTs });
            peak = v;
            peakTs = ts;
            top = v;
        } else if (v > peak) {
            // The moment the peak was first reached is when it ended: the
            // same reading again - restored after a restart, or written once
            // more on reconnect - must not move the session to that hour.
            peak = v;
            peakTs = ts;
            top = Math.max(top, v);
        }
        // When the counter first stood at this value: the same reading
        // written again (restored after a restart, back from unavailable)
        // says nothing about when the run reached it.
        if (v !== prev) prevTs = ts;
        prev = v;
    }
    if (top >= minDuration) sessions.push({ duration: peak, endedAt: peakTs });
    return sessions;
}

/**
 * The routine length in force when a session ended, in seconds - the last
 * reading at or before that moment. 0 means history could not say (entity
 * not recorded, or only written after the session).
 */
export function routineAt(rows, endedAt, minutes) {
    let seconds = 0;
    for (const row of rows || []) {
        if (rowTime(row) > endedAt) break;
        const v = rowValue(row);
        // Skips unavailable/unknown, which is the whole point here.
        if (Number.isFinite(v) && v > 0) {
            seconds = Math.round(v * (minutes ? 60 : 1));
        }
    }
    return seconds;
}

/**
 * Whether a session ran its routine, and how many zones that covers.
 *
 * The same rule the recap banner uses: finished within the completion
 * tolerance, otherwise the zones the elapsed time reaches at an even pace.
 * Kept in one place so that a ring and the banner can never disagree about
 * one session.
 */
export function classifySession(duration, target, zones) {
    const routine = target > 0 ? target : BRUSHING_DURATION;
    const count = zones > 0 ? zones : 4;
    const full = duration >= routine * COMPLETION_TOLERANCE;
    const zonesDone = full
        ? count
        : Math.min(count, Math.floor(duration / (routine / count)));
    return { full, zonesDone, target: routine, zones: count };
}

/**
 * Add a session to a list, or let it stand in for the one it duplicates.
 *
 * The same session can arrive twice - rebuilt from history, and watched or
 * read from the handle's record - with end times up to `slackMs` apart. The
 * newcomer replaces the entry it matches when its source ranks at least as
 * high; the list stays sorted by end time.
 */
const SOURCE_RANK = { history: 0, reading: 1, live: 2, device: 3 };
// What one account of a session may know and the other not: the winner
// keeps its own, and takes these from the other where it has none.
// `uid` and `person`: the integration's own name for it, and who it was given to by hand.
const CARRIED = ['pressureSeconds', 'pressure', 'startedAt', 'uid', 'person'];
/**
 * Whether two durations can be one session told twice: a few seconds apart
 * (a watched end lags, a record rounds), never 0:12 against 2:40 - a
 * touch-up seconds after a session is inside any clock slack, and only its
 * length tells it apart. Measured on two Sonicare handles over ten days, the
 * handle's record and the recorder's run of one session were 0 s apart in
 * every pair; the margin is room for a reading lost at the end, not a
 * correction of any measured difference.
 */
export function sameDuration(a, b) {
    const x = Number(a) || 0;
    const y = Number(b) || 0;
    return Math.abs(x - y) <= Math.max(10, 0.25 * Math.max(x, y));
}

/**
 * Whether two accounts close in time can be one run: as long, or the
 * shorter lying mostly inside the longer (readings that stopped part-way
 * through). A touch-up after a session is neither - it starts once the
 * session is over.
 */
function oneRun(a, b) {
    if (sameDuration(a.duration, b.duration)) return true;
    const span = (s) => [s.endedAt - (Number(s.duration) || 0) * 1000, s.endedAt];
    const [a0, a1] = span(a);
    const [b0, b1] = span(b);
    const overlap = Math.max(0, Math.min(a1, b1) - Math.max(a0, b0));
    const shorter = Math.min(a1 - a0, b1 - b0);
    return shorter > 0 && overlap >= shorter / 2;
}

const ACCOUNTS = Symbol('accounts');
const accountsOf = (s) => s[ACCOUNTS] || new Set([s.source || 'history']);

/**
 * Folds one account of a session into a list of sessions. `recorderRuns`:
 * the list is being built from the recorder's rebuild, which names every
 * run once - two of its runs are never one session. `nextPersonS`: several
 * people brush one after the other, so a run this long or longer that ended
 * about its own length after the other began only once that was over: the
 * next person's, however alike. Not judged by a reading left standing, whose
 * time is not the session's.
 */
export function mergeSession(list, session, slackMs, { recorderRuns = false, nextPersonS = Infinity } = {}) {
    const nextPerson = (a, b) => {
        const later = (a.endedAt > b.endedAt ? a : b).duration;
        return later >= nextPersonS && a.source !== 'reading' && b.source !== 'reading'
            && Math.abs(a.endedAt - b.endedAt) >= later * 1000;
    };
    const rank = (s) => SOURCE_RANK[s.source] ?? 0;
    const combine = (winner, other) => {
        const out = { ...winner };
        for (const key of CARRIED) {
            if ((out[key] === undefined || out[key] === null)
                    && other[key] !== undefined && other[key] !== null) {
                out[key] = other[key];
            }
        }
        // The brush head: null says that none was read, which is an answer.
        if (out.head === undefined && other.head !== undefined) out.head = other.head;
        // Remembered out of sight (not enumerable, so the session itself
        // compares as before): which accounts already went into it.
        Object.defineProperty(out, ACCOUNTS, {
            value: new Set([...accountsOf(winner), ...accountsOf(other)]),
        });
        return out;
    };
    // The nearest entry within the slack is the same session seen twice; the
    // first one in it could be a neighbour, and two runs a minute apart would
    // then swap one for the other and show the second twice.
    let match = -1;
    let gap = Infinity;
    (list || []).forEach((existing, i) => {
        const d = Math.abs(existing.endedAt - session.endedAt);
        // The recorder's rebuild names every run once: two of its runs are
        // two runs, however alike - 1:00 and a 1:00 touch-up 80 s later. Not
        // so the session on the badge: rebuilt from history, it is one of
        // those runs.
        const twice = recorderRuns && session.source === 'history'
            && accountsOf(existing).has('history');
        if (d <= slackMs && d < gap && !twice && oneRun(existing, session) && !nextPerson(existing, session)) {
            match = i; gap = d;
        }
    });
    const out = (list || []).map((existing, i) => (i !== match ? existing
        : rank(session) >= rank(existing)
            ? combine(session, existing) : combine(existing, session)));
    if (match < 0) out.push(session);
    return out.sort((a, b) => a.endedAt - b.endedAt);
}

/** Local midnight at the start of the day `ms` falls on. */
export function startOfDay(ms) {
    const d = new Date(ms);
    d.setHours(0, 0, 0, 0);
    return d.getTime();
}

/** Local midnight one calendar day later - 23 or 25 hours across DST. */
export function nextDay(dayStart) {
    const d = new Date(dayStart);
    d.setDate(d.getDate() + 1);
    return d.getTime();
}

/** The sessions that ended on the day starting at `dayStart`. */
export function sessionsOnDay(list, dayStart) {
    const end = nextDay(dayStart);
    return (list || []).filter((s) => s.endedAt >= dayStart && s.endedAt < end);
}
