// A brush head counted from a reset (oclean_ble): the handle knows how many
// days ago its counter was last set back, not what is left of the head.
//
// Plain data in and out, as in week-history.js.

/** Oclean recommends a new brush head every three months. */
export const HEAD_LIFE_DAYS = 90;

const DAY_MS = 86400000;
const reading = (st) => (st && st.state !== 'unknown' && st.state !== 'unavailable' ? parseFloat(st.state) : NaN);

/**
 * Days since the head was changed, or null where the handle does not say.
 *
 * After a reset the integration zeroes its session count at once and reads
 * the new age only with its next poll. Until then the age is the one of the
 * old head, so the time of the press counts instead. The press alone proves
 * nothing: Home Assistant stamps the button before the handle has answered.
 */
export function headAge(states, entityIds, now = Date.now()) {
    const st = states?.[entityIds?.head_age];
    const age = reading(st);
    if (!Number.isFinite(age) || age < 0) return null;
    const pressed = Date.parse(states[entityIds.head_reset]?.state);
    const readAt = Date.parse(st.last_updated || st.last_changed);
    if (pressed > readAt && reading(states[entityIds.head_sessions]) === 0) {
        return Math.max(0, Math.floor((now - pressed) / DAY_MS));
    }
    return age;
}

/** Days left of the recommended three months, never below zero. */
export const headDaysLeft = (age) => (age === null ? null : Math.max(0, HEAD_LIFE_DAYS - age));
