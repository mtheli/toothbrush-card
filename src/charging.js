// When the charging screen takes the place of the teeth or the day views.

/** The level, in percent, up to which it shows when nothing is configured. */
export const CHARGING_UNTIL = 80;

/**
 * Up to which level the charging screen shows (charging_until).
 *
 * A brush that goes back on its charger after every session is nearly full
 * all the time and reports "charging" for hours: the battery would hide the
 * sessions for nothing (#32). A brush charged only when it runs low is well
 * below the limit, and there the level is worth the room.
 */
export function chargingUntil(config) {
    const value = config?.charging_until;
    if (value === undefined || value === null || value === '') return CHARGING_UNTIL;
    const n = Number(value);
    return Number.isFinite(n) ? Math.min(100, Math.max(0, n)) : CHARGING_UNTIL;
}
