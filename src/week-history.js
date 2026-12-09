// Sessions over several days, and how hard each one was brushed.
//
// Two sources give the same list: an integration that keeps the sessions
// itself and answers for them (philips_sonicare_ble's get_sessions), or the
// recorder, from which the sessions are rebuilt the way the daily view does.
// Like daily-history.js, plain data in and out, so it can be tested alone.

import { BRUSHING_DURATION } from './session-state.js';
import { startOfDay } from './daily-history.js';

/** Integrations that answer get_sessions, by platform. */
export const SESSION_SERVICES = { philips_sonicare_ble: 'get_sessions' };

/**
 * A pressure reading as the card shows it: 'high', 'normal', or the raw
 * value when it is neither. null for no reading at all.
 */
export function normalizePressure(raw) {
    if (raw === undefined || raw === null || raw === ''
        || raw === 'unavailable' || raw === 'unknown' || raw === 'N/A') return null;
    if (raw === 'on' || raw === 'too_high' || raw === 'high') return 'high';
    if (raw === 'off' || raw === 'ok' || raw === 'optimal' || raw === 'normal') return 'normal';
    return raw;
}

/**
 * The sessions a get_sessions response holds, in the card's shape and
 * oldest first. null when the response is no answer for this brush (another
 * status, or no list), so the caller falls back to the recorder.
 *
 * The start is kept to the minute by the handle; the end is start plus
 * duration, which is what the daily view compares by.
 */
export function sessionsFromService(response) {
    if (!response || response.status !== 'ok' || !Array.isArray(response.sessions)) {
        return null;
    }
    const out = [];
    for (const s of response.sessions) {
        const startedAt = Date.parse(s?.started_at);
        const duration = Number(s?.duration);
        if (!Number.isFinite(startedAt) || !(duration > 0)) continue;
        const seconds = s.pressure_seconds;
        out.push({
            duration,
            startedAt,
            endedAt: startedAt + duration * 1000,
            target: Number(s.routine_length) > 0 ? Number(s.routine_length) : BRUSHING_DURATION,
            source: 'device',
            // Unknown stays unknown: a missing value is not "never too hard".
            pressureSeconds: typeof seconds === 'number' && Number.isFinite(seconds) ? seconds : null,
        });
    }
    return out.sort((a, b) => a.endedAt - b.endedAt);
}

const rowTime = (row) => (row.lu !== undefined
    ? row.lu * 1000
    : Date.parse(row.last_updated) || 0);
const rowState = (row) => (row.s !== undefined ? row.s : row.state);

/**
 * How long the pressure entity read too hard between start and end, in
 * seconds - the same measure the handle's own record gives, so both are
 * judged by one rule. null when it gave no reading in that time at all: no
 * entity, not recorded, or unavailable throughout.
 *
 * The reading in force at the start counts from the start, so one left
 * standing from the session before is cut off at the next reading.
 */
export function pressureSecondsFromHistory(rows, startMs, endMs) {
    let current = null;
    let known = false;
    let since = startMs;
    let high = 0;
    for (const row of rows || []) {
        const ts = rowTime(row);
        if (ts > endMs) break;
        const p = normalizePressure(rowState(row));
        if (ts <= startMs) {
            current = p;
            continue;
        }
        if (current === 'high') high += ts - since;
        if (current !== null) known = true;
        current = p;
        since = ts;
    }
    if (current === 'high') high += endMs - since;
    if (current !== null) known = true;
    return known ? Math.round(high / 100) / 10 : null;
}

/**
 * How hard a session was brushed, for its dot: 'high', 'normal' or null
 * (no data). A session from the handle carries the seconds brushed too
 * hard; it counts as too hard when they are more than `share` of the
 * session - the same line the recap draws for its own verdict. The share
 * is the card's choice, not the handle's.
 */
export const PRESSURE_SHARE = 0.1;
export function pressureVerdict(session, share = PRESSURE_SHARE) {
    if (!session) return null;
    if (session.pressureSeconds !== undefined && session.pressureSeconds !== null) {
        if (!(session.duration > 0)) return null;
        return session.pressureSeconds / session.duration > share ? 'high' : 'normal';
    }
    return session.pressure ?? null;
}

/** Local midnights of the last `count` days, oldest first, today last. */
export function lastDays(now, count = 7) {
    const days = [];
    const d = new Date(startOfDay(now));
    for (let i = 0; i < count; i++) {
        days.unshift(d.getTime());
        d.setDate(d.getDate() - 1);
    }
    return days;
}
