// Sessions over several days, and how hard each one was brushed.
//
// Two sources give the same list: an integration that keeps the sessions
// itself and answers for them (philips_sonicare_ble's get_sessions), or the
// recorder, from which the sessions are rebuilt the way the daily view does.
// Like daily-history.js, plain data in and out, so it can be tested alone.

import { BRUSHING_DURATION, MIN_RECAP_SECONDS } from './session-state.js';
import { startOfDay, sameDuration } from './daily-history.js';
import { headsFromService, sameHead } from './brush-heads.js';

/** Integrations that answer get_sessions, by platform. */
export const SESSION_SERVICES = {
    philips_sonicare_ble: 'get_sessions',
    // Same request and answer; it holds the runs it read back from the handle.
    quip_ble: 'get_sessions',
    // From v1.8.0: the sessions it read in the last 30 days, at most 100.
    oclean_ble: 'get_sessions',
    // From v0.7.51b2: summaries of the sessions it saw or read back from the
    // handle, kept 30 days from the update on. Merged with the recorder like
    // the others, so a session it does not hold yet still counts.
    oralb_live: 'get_sessions',
};

/**
 * Integrations whose sessions the card can read from the long-term
 * statistics they write, by platform: where there is no get_sessions to ask
 * and the recorder cannot tell the sessions apart (a handle with no live
 * state). oclean_ble files every session it reads under its real time, also
 * those read after Home Assistant or the handle was away, as one row per
 * hour named after the handle's address.
 */
export const SESSION_STATISTICS = {
    // Filed under the hour of the session's stamp.
    oclean_ble: { duration: (slug) => `oclean_ble:${slug}_brush_duration` },
};

/** A Bluetooth address as oclean_ble spells it in a statistic id. */
export function statisticSlug(mac) {
    if (typeof mac !== 'string' || !/^[0-9a-f]{2}([:_-][0-9a-f]{2}){5}$/i.test(mac.trim())) {
        return null;
    }
    return mac.trim().replace(/[:-]/g, '_').toLowerCase();
}

const HOUR_MS = 3600000;
const statTime = (v) => (typeof v === 'number' ? v : Date.parse(v));

/**
 * The sessions a statistics response holds for one duration statistic, in
 * the card's shape and oldest first. null when the response has no list for
 * it, so the caller can fall back.
 *
 * A row is one session, filed under the hour it was stamped in: the start
 * is taken as that hour, not the minute (`hourOnly`). Two sessions in one
 * hour leave one row, the one filed last - which can be a short run after
 * the real session, then dropped like any run under MIN_RECAP_SECONDS. The handle's record, where it is one of
 * them, gives its exact time back: `exact` is that record ({stamp,
 * duration}, the stamp in ms), `stampedAt` says whether a stamp is the
 * session's 'start' or its 'end'.
 */
export function sessionsFromStatistics(response, statisticId,
    { exact = null, stampedAt = 'start' } = {}) {
    const rows = response?.[statisticId];
    if (!Array.isArray(rows)) return null;
    const out = [];
    let count = 0;
    let oldest = Infinity;
    for (const row of rows) {
        const hour = statTime(row?.start);
        const duration = Math.round(Number(row?.state ?? row?.mean));
        if (!Number.isFinite(hour) || !(duration > 0)) continue;
        count += 1;
        oldest = Math.min(oldest, hour);
        if (duration < MIN_RECAP_SECONDS) continue;
        const isRecord = !!exact && Number.isFinite(exact.stamp)
            && Math.floor(exact.stamp / HOUR_MS) * HOUR_MS === hour
            && sameDuration(exact.duration, duration);
        const startedAt = !isRecord ? hour
            : stampedAt === 'end' ? exact.stamp - duration * 1000 : exact.stamp;
        out.push({
            duration,
            startedAt,
            endedAt: startedAt + duration * 1000,
            target: BRUSHING_DURATION,
            source: 'device',
            pressureSeconds: null,
            hourOnly: !isRecord,
        });
    }
    out.sort((a, b) => a.endedAt - b.endedAt);
    Object.defineProperty(out, 'answered', { value: { count, oldest } });
    return out;
}

/**
 * A pressure reading as the card shows it: 'high', 'normal', or the raw
 * value when it is neither. null for no reading at all.
 */
export function normalizePressure(raw) {
    if (raw === undefined || raw === null || raw === ''
        || raw === 'unavailable' || raw === 'unknown' || raw === 'N/A') return null;
    if (raw === 'on' || raw === 'too_high' || raw === 'high' || raw === 'hard') return 'high';
    if (raw === 'off' || raw === 'ok' || raw === 'optimal' || raw === 'normal'
        // Playbrush: thresholds from one brush, so only too hard is told apart.
        || raw === 'none' || raw === 'light' || raw === 'medium') return 'normal';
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
    // What the handle answered before the short runs were dropped: how far
    // back the data reaches is a question about its memory, not about what
    // counts as a session.
    let count = 0;
    let oldest = Infinity;
    for (const s of response.sessions) {
        const startedAt = Date.parse(s?.started_at);
        const duration = Number(s?.duration);
        if (!Number.isFinite(startedAt) || !(duration > 0)) continue;
        count += 1;
        oldest = Math.min(oldest, startedAt);
        // A handle switched on and off again is not a session: the recap and
        // the recorder path drop it too, so a place does not count as brushed
        // because somebody tried a mode.
        if (duration < MIN_RECAP_SECONDS) continue;
        const seconds = s.pressure_seconds;
        out.push({
            duration,
            startedAt,
            endedAt: startedAt + duration * 1000,
            target: Number(s.routine_length) > 0 ? Number(s.routine_length) : BRUSHING_DURATION,
            source: 'device',
            // Unknown stays unknown: a missing value is not "never too hard".
            pressureSeconds: typeof seconds === 'number' && Number.isFinite(seconds) ? seconds : null,
            // The handle's own score, where it gives one (oclean_ble).
            ...(typeof s.score === 'number' && s.score > 0 ? { score: s.score } : {}),
            // Without the key the head was not asked for; null: none read.
            ...(s.brushhead_serial !== undefined ? { head: s.brushhead_serial } : {}),
            // A session that can be given to a person by hand (assign_session)
            // has a name of its own. Only there `person` says so, and not
            // where a Sonicare says that it only follows from the brush head.
            ...(typeof s.session_uid === 'string' && s.session_uid ? { uid: s.session_uid,
                ...(s.person_source !== 'brushhead' && typeof s.person === 'string' && s.person.startsWith('person.') ? { person: s.person } : {}) } : {}),
        });
    }
    out.sort((a, b) => a.endedAt - b.endedAt);
    Object.defineProperty(out, 'answered', { value: { count, oldest } });
    Object.defineProperty(out, 'heads', { value: headsFromService(response) });
    return out;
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
// Above this share it is too hard, between the two a little firm - the
// steps of the manufacturer's app (up to 10 % great, up to 40 % good, above
// that fair), so 23 % and 69 % no longer look the same.
export const PRESSURE_HARD_SHARE = 0.4;
export function pressureVerdict(session, share = PRESSURE_SHARE, hard = PRESSURE_HARD_SHARE) {
    if (!session) return null;
    if (session.pressureSeconds !== undefined && session.pressureSeconds !== null) {
        if (!(session.duration > 0)) return null;
        const pressed = session.pressureSeconds / session.duration;
        if (pressed > Math.max(share, hard)) return 'high';
        return pressed > share ? 'firm' : 'normal';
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

// The week has a morning and an evening place per day, and one around midday
// where a card counts three. Of two, morning is from three in the morning to
// two in the afternoon; the evening runs on past midnight to three, so a
// session at half past twelve at night still counts for the evening before it.
export const MORNING_FROM_HOUR = 3;
export const EVENING_FROM_HOUR = 14;
export const MIDDAY_FROM_HOUR = 11;
// Of three, where the evening begins.
export const EVENING_OF_THREE_HOUR = 17;

/** The parts of a day, each from its hour to the next one's; the last runs to MORNING_FROM_HOUR. */
export const TWO_PARTS = [
    { part: 'morning', from: MORNING_FROM_HOUR },
    { part: 'evening', from: EVENING_FROM_HOUR },
];

/** The parts of the day a card counts by: three with `daily_sessions: 3`, else two. */
export function dayParts(config) {
    if (Number(config?.daily_sessions) !== 3) return TWO_PARTS;
    const from = Number(config.midday_from ?? MIDDAY_FROM_HOUR);
    const until = Number(config.evening_from ?? EVENING_OF_THREE_HOUR);
    const fits = Number.isInteger(from) && Number.isInteger(until)
        && MORNING_FROM_HOUR < from && from < until && until < 24;
    return [
        { part: 'morning', from: MORNING_FROM_HOUR },
        { part: 'midday', from: fits ? from : MIDDAY_FROM_HOUR },
        { part: 'evening', from: fits ? until : EVENING_OF_THREE_HOUR },
    ];
}

/** Local time `hour` o'clock on the day starting at `dayStart`. */
function atHour(dayStart, hour) {
    const d = new Date(dayStart);
    d.setHours(hour, 0, 0, 0);
    return d.getTime();
}

/** When a session began: its own start where known, else end minus duration. */
export function sessionStart(session) {
    if (Number.isFinite(session?.startedAt)) return session.startedAt;
    return session.endedAt - (Number(session.duration) || 0) * 1000;
}

/** The day (local midnight) and the place (one of `parts`) a moment belongs to. */
export function slotOf(ms, parts = TWO_PARTS) {
    const d = new Date(ms);
    const hour = d.getHours();
    if (hour < MORNING_FROM_HOUR) {
        const prev = new Date(startOfDay(ms));
        prev.setDate(prev.getDate() - 1);
        return { day: prev.getTime(), part: parts.at(-1).part };
    }
    return { day: startOfDay(ms), part: parts.filter(({ from }) => from <= hour).at(-1).part };
}

/** Start and end of one place: of two, morning 03:00–14:00, evening 14:00–03:00. */
export function slotBounds(day, part, parts = TWO_PARTS) {
    const i = parts.findIndex((p) => p.part === part);
    const start = atHour(day, parts[i].from);
    if (i < parts.length - 1) return { start, end: atHour(day, parts[i + 1].from) };
    const next = new Date(day);
    next.setDate(next.getDate() + 1);
    return { start, end: atHour(next.getTime(), MORNING_FROM_HOUR) };
}

/** How long after one run a new one still counts as touching up: 5 minutes. */
export const TOUCH_UP_GAP_MS = 5 * 60_000;

/**
 * Touch-ups folded into the run before them: a run that starts at most
 * `gapMs` after the previous one ended, in the same place (one of
 * `dayparts`), counts as part of it - as a handle that resumes a paused session
 * does. Not with another brush head, and not a run given by hand to somebody
 * the run before was not: that is somebody else. The folded session ends with its last part, runs as long as its
 * parts together and keeps them in `parts` ({duration, endedAt}); its high
 * pressure is the parts' sum only where every part reports one. The list
 * given is not changed. `shorterThan` (seconds): a run that long or longer is
 * no touch-up, for people brushing right after one another.
 */
export function foldTouchUps(sessions, gapMs = TOUCH_UP_GAP_MS, shorterThan = Infinity, dayparts = TWO_PARTS) {
    const out = [];
    for (const s of [...(sessions || [])].sort((a, b) => a.endedAt - b.endedAt)) {
        const prev = out[out.length - 1];
        const start = sessionStart(s);
        if (prev && start - prev.endedAt <= gapMs && s.duration < shorterThan && sameHead(prev, s)
                && (!s.person || s.person === prev.person)) {
            const a = slotOf(sessionStart(prev), dayparts);
            const b = slotOf(start, dayparts);
            if (a.day === b.day && a.part === b.part) {
                const part = (x) => ({ duration: x.duration, endedAt: x.endedAt, ...(x.uid ? { uid: x.uid } : {}) });
                const parts = [...(prev.parts || [part(prev)]), part(s)];
                const known = (x) => x !== undefined && x !== null && Number.isFinite(Number(x));
                out[out.length - 1] = {
                    ...prev,
                    startedAt: sessionStart(prev),
                    endedAt: s.endedAt,
                    duration: prev.duration + s.duration,
                    pressureSeconds: known(prev.pressureSeconds) && known(s.pressureSeconds)
                        ? Number(prev.pressureSeconds) + Number(s.pressureSeconds) : null,
                    // A reading without seconds: too hard in one part is too
                    // hard for the session.
                    pressure: prev.pressure === 'high' || s.pressure === 'high'
                        ? 'high' : (prev.pressure ?? s.pressure ?? null),
                    parts,
                    ...(prev.head === undefined && s.head !== undefined ? { head: s.head } : {}),
                };
                continue;
            }
        }
        out.push(s);
    }
    return out;
}

/**
 * The integration's names for a session, all of them for a folded one: what
 * to give somebody. Empty where one is missing, which a run only Home
 * Assistant has seen so far is.
 */
export function sessionUids(session) {
    const uids = (session?.parts || [session]).map((p) => p?.uid);
    return uids.every(Boolean) ? uids : [];
}

/**
 * A folded session as it is written: its longest part, and what the others
 * add - "2:05 + 0:35" for 0:20, 2:05 and 0:15. null for a single run.
 */
export function touchUpSplit(session) {
    const parts = session?.parts;
    if (!(parts?.length > 1)) return null;
    const main = Math.max(...parts.map((p) => Number(p.duration) || 0));
    return { main, rest: Math.max(0, (Number(session.duration) || 0) - main) };
}

/**
 * The week as places: for every day in `days` (local midnights, oldest
 * first) one for each of `parts`, by its name, each one of
 *   'done'    - a session; the longest one in it, or `prefer` (an end time)
 *               where that one is in it, so the place the card marks as new
 *               is the session its line describes - unless the place was
 *               already brushed in full (`complete`, a test on a session):
 *               a short run after that does not undo it,
 *   'unsure'  - only sessions nobody can be named for (`unsure`, see
 *               brush-heads.js); one of the person's own goes first,
 *   'open'    - nothing yet, and the place is not over,
 *   'missed'  - nothing, the place is over and the data reaches back to it,
 *   'unknown' - nothing, and the data does not reach back that far
 *               (`coverage`: the earliest moment any source answers for),
 *   'off'     - nothing, and nothing due: a part of the day in `off`,
 * whether it is `due` at all, and `extra`, how many more sessions the day had than it shows.
 */
export function weekSlots(sessions, days, now, coverage = -Infinity, prefer = null, slackMs = 120_000,
    complete = null, off = [], parts = TWO_PARTS) {
    const byPlace = new Map();
    for (const s of sessions || []) {
        const { day, part } = slotOf(sessionStart(s), parts);
        const key = `${day}|${part}`;
        if (!byPlace.has(key)) byPlace.set(key, []);
        byPlace.get(key).push(s);
    }
    const place = (day, part) => {
        const all = byPlace.get(`${day}|${part}`) || [];
        const own = all.filter((s) => !s.unsure);
        const list = own.length ? own : all;
        const bounds = slotBounds(day, part, parts);
        if (list.length) {
            // The nearest within the slack: two runs a minute apart are both
            // in reach, and the first of them need not be the one meant.
            let preferred = null;
            if (prefer !== null) {
                let gap = Infinity;
                for (const s of list) {
                    const d = Math.abs(s.endedAt - prefer);
                    if (d <= slackMs && d < gap) { preferred = s; gap = d; }
                }
            }
            const longest = list.reduce((a, b) => (b.duration > a.duration ? b : a));
            if (preferred && complete && !complete(preferred)
                && list.some((s) => s !== preferred && complete(s))) preferred = null;
            const shown = preferred || longest;
            // Somebody else's unclear session does not make a part of the
            // day due that this person does not use the brush in.
            return { state: own.length ? 'done' : 'unsure', session: shown, count: all.length,
                due: own.length > 0 || !off.includes(part), ...bounds };
        }
        if (off.includes(part)) return { state: 'off', session: null, count: 0, due: false, ...bounds };
        if (now < bounds.end) return { state: 'open', session: null, count: 0, due: true, ...bounds };
        if (bounds.start < coverage) return { state: 'unknown', session: null, count: 0, due: true, ...bounds };
        return { state: 'missed', session: null, count: 0, due: true, ...bounds };
    };
    return days.map((day) => {
        const out = { day, extra: 0 };
        for (const { part } of parts) {
            out[part] = place(day, part);
            out.extra += Math.max(0, out[part].count - 1);
        }
        return out;
    });
}

/**
 * The days of one page of the week view: seven days ending today for page 0,
 * the seven before that for page -1, and so on. The last day of a page is
 * the one whose evening may still be open.
 */
export function pageDays(now, page = 0) {
    const end = new Date(startOfDay(now));
    end.setDate(end.getDate() + 7 * page);
    return lastDays(end.getTime());
}

/**
 * How many days in a row every place was brushed, up to today. Today counts
 * once all its places are brushed; a place of today's still to come neither
 * counts nor breaks the run, and neither does one brushed by nobody knows
 * whom; one gone by unbrushed does. `from` is
 * where the loaded sessions begin: a run that reaches it, or a place the data
 * cannot answer for, is `capped` - it may go on further back. `off`: parts of
 * the day this person does not use the brush in, which a day does not need.
 */
export function brushStreak(sessions, now, coverage = -Infinity, from = -Infinity, maxDays = 60, off = [],
    parts = TWO_PARTS) {
    let day = slotOf(now).day;
    let days = 0;
    for (let i = 0; i < maxDays; i++) {
        if (day < from) return { days, capped: true };
        const [d] = weekSlots(sessions, [day], now, coverage, null, undefined, null, off, parts);
        const states = parts.map(({ part }) => d[part]).filter((p) => p.due).map((p) => p.state);
        if (states.includes('unknown')) return { days, capped: true };
        if (states.length && states.every((s) => s === 'done')) days++;
        else if (states.includes('unsure') && !states.includes('missed')) { /* neither */ }
        else if (i > 0 || states.includes('missed')) return { days, capped: false };
        const prev = new Date(day);
        prev.setDate(prev.getDate() - 1);
        day = startOfDay(prev.getTime());
    }
    return { days, capped: true };
}
