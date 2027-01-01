// The zones a brush rated itself, for the recap of its last session.
//
// oclean_ble is the only integration that reports them. Most of its models
// rate eight zones, the outer and the inner side of each quadrant, as
// `zone_levels` on the Cleaned Zones sensor (v1.9.0). The Oclean One measures
// the quadrants only, as `quadrant_seconds` on the Coverage sensor (v1.11.0).
// The raw per-zone numbers beside them are left alone: seconds on one model,
// pressure or shares on another, and nothing says which.

export const ZONE_QUADRANTS = ['upper_left', 'upper_right', 'lower_left', 'lower_right'];
const RATINGS = ['covered', 'too_short', 'not_brushed'];
// From how many seconds the Oclean One counts a quadrant as brushed.
const QUADRANT_SECONDS = 20;

/**
 * { split, levels, seconds, gaps }, or null where the brush rated nothing or
 * not everything. `levels` is keyed `upper_left_out` ... where the sides are
 * rated apart (`split`), else by quadrant.
 */
export function readZones(hass, ids, duration) {
    const attrs = (id) => (id ? hass.states[id]?.attributes : null) || {};
    const done = (split, levels, seconds = null) => ({
        split, levels, seconds, gaps: Object.values(levels).some((v) => v !== 'covered'),
    });
    const rated = attrs(ids?.zone_levels).zone_levels;
    if (rated) {
        const names = ZONE_QUADRANTS.flatMap((q) => [`${q}_out`, `${q}_in`]);
        return names.every((n) => RATINGS.includes(rated[n]))
            ? done(true, Object.fromEntries(names.map((n) => [n, rated[n]]))) : null;
    }
    const seconds = attrs(ids?.quadrant_seconds).quadrant_seconds;
    if (!seconds || !ZONE_QUADRANTS.every((q) => Number.isFinite(seconds[q]))) return null;
    // The four add up to the session they were measured in. The integration
    // keeps them when a later session comes without any.
    const sum = ZONE_QUADRANTS.reduce((n, q) => n + seconds[q], 0);
    if (Math.abs(sum - duration) > 2) return null;
    return done(false, Object.fromEntries(ZONE_QUADRANTS.map((q) => [q,
        seconds[q] >= QUADRANT_SECONDS ? 'covered' : seconds[q] > 0 ? 'too_short' : 'not_brushed'])), seconds);
}

/** How many of the four quadrants are covered: on one side, or as a whole. */
export function coveredCount(zones, side = null) {
    return ZONE_QUADRANTS.filter((q) => zones.levels[side ? `${q}_${side}` : q] === 'covered').length;
}

// How long the card says it is waiting: a little over the five minutes
// between two polls.
export const AWAIT_MS = 6 * 60_000;
// A brush the integration reached this recently has nothing new to hand over
// that would be worth announcing.
const POLLED_MS = 10 * 60_000;

/**
 * Whether the brush was heard from while the integration has not read it
 * since. Its signal strength is written as its advertisements arrive, between
 * the polls too; the brush sleeps silently, so after a long silence this is
 * somebody using it.
 */
export function awaitsPoll(hass, ids, now) {
    const signal = ids?.signal ? hass.states[ids.signal] : null;
    if (!signal || !Number.isFinite(parseFloat(signal.state))) return false;
    // When the value changed: every poll writes the sensor again, and its
    // attributes alone may differ then.
    const heard = Date.parse(signal.last_changed);
    const polled = Date.parse(hass.states[ids.last_sync]?.state);
    // Unknown after a restart of Home Assistant, until the brush is read again.
    return now - heard < AWAIT_MS && !(heard - polled <= POLLED_MS);
}
