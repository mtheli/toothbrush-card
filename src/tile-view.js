// The views next to the full card (view), and for the one-row tile which of the many things the card knows is
// said in its single line. Pure rules, so they can be tested without a card.

/** Below this the battery is worth the line. */
export const LOW_BATTERY = 15;
/** From this wear, in percent, the head is due; earlier is the full card's business. */
export const HEAD_DUE_WEAR = 95;
/** A brush used every day is heard from every day: silence beyond this is worth saying. */
export const SILENT_MS = 48 * 3600_000;

export const isTile = (config) => config?.view === 'tile';
/** Only the last seven days, also while brushing (view: week). */
export const isWeekCard = (config) => config?.view === 'week';
/** Only today's sessions, also while brushing (view: today). */
export const isTodayCard = (config) => config?.view === 'today';
/** Either of them: a card of the past sessions alone. */
export const isHistoryCard = (config) => isWeekCard(config) || isTodayCard(config);

/**
 * What a brush at rest has to say, the most pressing first: 'charging',
 * 'battery', 'head', 'silent' or null for an ordinary day.
 */
export function tileNotice({ charging, battery, headWear, headDays, seenAt, now }) {
    if (charging) return 'charging';
    if (Number.isFinite(battery) && battery <= LOW_BATTERY) return 'battery';
    if (headWear !== null && headWear !== undefined ? headWear >= HEAD_DUE_WEAR
        : headDays !== null && headDays !== undefined && headDays <= 0) return 'head';
    if (Number.isFinite(seenAt) && now - seenAt > SILENT_MS) return 'silent';
    return null;
}

// Dialogs open over the page, not in the card: a click in one is not a click
// next to the tile.
const inDialog = (node) => /dialog/.test(node.localName || '') || node.getAttribute?.('role') === 'dialog';

/** Whether a click landed next to the card, not in it or in a dialog. */
export const isOutside = (card, ev) => {
    const path = ev.composedPath();
    return !path.includes(card) && !path.some(inDialog);
};
