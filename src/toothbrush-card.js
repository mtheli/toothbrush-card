import { LitElement, html, svg, css, unsafeCSS, nothing } from 'lit';
import { classMap } from 'lit-html/directives/class-map.js';
import { ToothSVG, ToothSVGZones } from './toothbrush-svg.js';
import { ZONE_QUADRANTS, readZones, coveredCount, awaitsPoll, AWAIT_MS } from './zones.js';
import { MODE_ICONS, LINK_ICONS, PATH_ICONS, NAV_ICONS, smileyTier, SMILEY_TIERS } from './icons.js';
import { readsEnglish, t } from './translations.js';
import { chargingUntil } from './charging.js';
import { isHistoryCard, isOutside, isTile, isTodayCard, isWeekCard, tileNotice } from './tile-view.js';
import { formatDateTime, formatClock, formatWeekday, formatDayMonth, formatDayMonthYear, formatDecimal, formatDaysAgo } from './locale.js';
import { readingAt, sessionsFromHistory, sessionsFromSwitch, routineAt, startOfDay, classifySession, mergeSession, rowTimeMs,
    sessionsOnDay, nextDay, sameDuration } from './daily-history.js';
import { filesHeads, headAsks, headFromSelect, headOwner, isHeadless, knownHeads, shortSerial, unsureReason, headsMark, headsPending, listedHeads, ownHead } from './brush-heads.js';
import { HEAD_LIFE_DAYS, headAge, headDaysLeft } from './head-age.js';
import { assignSessions, noteSessions, PARTS, partsOff, PERSON_RUN_S, usesOrder, watchRule } from './brush-order.js';
import { SESSION_SERVICES, sessionsFromService, SESSION_STATISTICS, sessionsFromStatistics, statisticSlug,
    pressureSecondsFromHistory, pressureVerdict, PRESSURE_HARD_SHARE,
    PRESSURE_SHARE, weekSlots, pageDays, sessionStart, dayParts, slotOf, slotBounds,
    foldTouchUps, sessionUids, touchUpSplit, brushStreak } from './week-history.js';

// Morning and evening, in the week's rows and under today's rings.
// The legend's ⓘ (mdi information-outline).
const INFO_PATH = 'M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z';
const CHEVRON_LEFT_PATH = 'M15.41 16.58 10.83 12l4.58-4.59L14 6l-6 6 6 6z';
const CHEVRON_RIGHT_PATH = 'M8.59 16.58 13.17 12 8.59 7.41 10 6l6 6-6 6z';
const CHECK_PATH = 'M21 7 9 19l-5.5-5.5 1.41-1.41L9 16.17 19.59 5.59z';
// A toothbrush seen from the side, for the place being brushed right now.
const BRUSH_PATH = 'M2.8 11h18.4a1.8 1.8 0 0 1 0 3.6H2.8a1.8 1.8 0 0 1 0-3.6zM13 5.5h1.7v5H13zM15.6 5.5h1.7v5h-1.7zM18.2 5.5h1.7v5h-1.7zM20.8 5.5h1.7v5h-1.7z';
const FIRE_PATH = 'M17.66 11.2c-.23-.3-.51-.56-.77-.82-.67-.6-1.43-1.03-2.07-1.66C13.33 7.26 13 4.85 13.95 3c-.95.23-1.78.75-2.49 1.32-2.59 2.08-3.61 5.75-2.39 8.9.04.1.08.2.08.33 0 .22-.15.42-.35.5-.23.1-.47.04-.66-.12a.6.6 0 0 1-.14-.17c-1.13-1.43-1.31-3.48-.55-5.12C5.78 10 4.87 12.3 5 14.47c.06.5.12 1 .29 1.5.14.6.41 1.2.71 1.73 1.08 1.73 2.95 2.97 4.96 3.22 2.14.27 4.43-.12 6.07-1.6 1.83-1.66 2.47-4.32 1.53-6.6l-.13-.26c-.21-.46-.77-1.26-.77-1.26m-3.16 6.3c-.28.24-.74.5-1.1.6-1.12.4-2.24-.16-2.9-.82 1.19-.28 1.9-1.16 2.11-2.05.17-.8-.15-1.46-.28-2.23-.12-.74-.1-1.37.17-2.06.19.38.39.76.63 1.06.77 1 1.98 1.44 2.24 2.8.04.14.06.28.06.43.03.82-.33 1.72-.93 2.27z';
// A brush head: bristles on a neck.
const PEOPLE_PATH = 'M16 17v2H2v-2s0-4 7-4 7 4 7 4m-3.5-9.5A3.5 3.5 0 1 0 9 11a3.5 3.5 0 0 0 3.5-3.5m3.44 5.5A5.32 5.32 0 0 1 18 17v2h4v-2s0-3.63-6.06-4M15 4a3.39 3.39 0 0 0-1.93.59 5 5 0 0 1 0 5.82A3.39 3.39 0 0 0 15 11a3.5 3.5 0 0 0 0-7z';
const PERSON_PATH = 'M12 4a4 4 0 1 1 0 8 4 4 0 0 1 0-8m0 10c4.42 0 8 1.79 8 4v2H4v-2c0-2.21 3.58-4 8-4z';
// A magic wand: back to what the card works out by itself.
const AUTO_PATH = 'M7.5 5.6 5 7l1.4-2.5L5 2l2.5 1.4L10 2 8.6 4.5 10 7 7.5 5.6m12 9.8L22 14l-1.4 2.5L22 19l-2.5-1.4L17 19l1.4-2.5L17 14l2.5 1.4M22 2l-1.4 2.5L22 7l-2.5-1.4L17 7l1.4-2.5L17 2l2.5 1.4L22 2m-8.66 10.78 2.44-2.44-2.12-2.12-2.44 2.44 2.12 2.12m1.03-5.49 2.34 2.34c.39.37.39 1.02 0 1.41L5.04 22.71c-.39.39-1.04.39-1.41 0l-2.34-2.34c-.39-.37-.39-1.02 0-1.41L12.96 7.29c.39-.39 1.04-.39 1.41 0z';
const HEAD_PATH = 'M8 2h8a1 1 0 0 1 1 1v6a3 3 0 0 1-3 3v8a2 2 0 0 1-4 0v-8a3 3 0 0 1-3-3V3a1 1 0 0 1 1-1zm1 2v2h1.4V4zm2.3 0v2h1.4V4zM13.6 4v2H15V4z';
const SUN_PATH = 'M12 4v2M12 18v2M4 12h2M18 12h2M6.3 6.3l1.4 1.4M16.3 16.3l1.4 1.4M6.3 17.7l1.4-1.4M16.3 7.7l1.4-1.4M12 8.5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0-7z';
const MOON_PATH = 'M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z';
// Knife and fork: the sun already stands for the morning.
const MIDDAY_PATH = 'M8 4v16M5 4v4a3 3 0 0 0 6 0V4M17 20V4c-2 1.5-3 4-3 8h3';
const PART_ICONS = { morning: SUN_PATH, midday: MIDDAY_PATH, evening: MOON_PATH };
import { nextSessionState, initialSessionState, isVerdictFace,
         BRUSHING_DURATION, COMPLETION_TOLERANCE, MIN_RECAP_SECONDS } from './session-state.js';
import { resolveSector, initialSectorState, resetCorrection, correctSectorIndex,
         trackVisitedSector, parseRawSectorIndex, decodesAllSectors } from './sector-state.js';
import styles from 'bundle-text:./toothbrush-card.css';

export const CARD_VERSION = "0.53.0";
// BUILD_DATE is stamped into src/build-info.js by scripts/gen_build_info.mjs,
// which the "build" script runs first. That file is generated (gitignored), so
// the value is "dev" only for editor/dev use before a build. Shown in the
// editor footer so it is obvious whether a new bundle actually loaded.
export { BUILD_DATE } from './build-info.js';

// BRUSHING_DURATION and MIN_RECAP_SECONDS live with the latch that defines
// them; the renderer needs both for the fallbacks it applies when a device
// reports no routine of its own.

// Integration domain -> matcher for the main state entity the card binds to.
// A device is supported iff it carries that entity — exactly the condition
// under which the card can render it, and one that sub-devices (e.g. the
// Sonicare Brush Head/Connection) never meet. Drives both the editor's
// device picker and getStubConfig; new integrations only need a line here
// plus their entity mapping in findDeviceEntities. Most integrations are
// matched by translation_key; xiaomi_ble names its entities library-side
// (no translation_key), so its main entity is recognized by entity_id
// suffix instead (entity_ids are language-independent). laifen_ble carries
// both matchers: releases up to 3.0.2 name entities via _attr_name and so
// always create English entity_ids, 3.0.3+ moved to translation_keys and
// ships de.json, so entity_ids are localized on non-English installs.
// `broadcast: true` marks an integration that only listens for advertisements
// and never holds a connection. It matters for the Bluetooth icon: there is no
// link to report the state of, and the entities keep their last values instead
// of going unavailable, so "the state is readable" says nothing about whether
// the brush is still there. Those handles are judged by when they were last
// heard from instead — see BROADCAST_SILENCE_SECONDS.
// `live: false` marks an integration with no live brushing state at all:
// the handle files each session and the integration reads it back afterwards.
// Its main entity is that record, the card never sees it running, and it does
// not rebuild sessions from the recorder - see findDeviceEntities.
// `switchGap` marks one that only says brushing or not. Its sessions are read
// from the recorded history of that switch, runs at most so many seconds
// apart as one.
export const SUPPORTED_INTEGRATIONS = {
    oralb: { translationKey: 'toothbrush_state', broadcast: true },
    // Oral-B Live (custom integration) mirrors the built-in oralb translation
    // keys on purpose, so every reading below maps through the shared branch
    // in findDeviceEntities and no separate handling is needed. It does hold a
    // connection, though, and reports the handle as unavailable when it drops.
    oralb_live: { translationKey: 'toothbrush_state' },
    philips_sonicare_ble: { translationKey: 'handle_state' },
    xiaomi_ble: { idSuffix: '_toothbrush', broadcast: true, switchGap: 0 },
    laifen_ble: { translationKey: 'status', idSuffix: '_status' },
    // quip_ble (quip Rev Smart): the handle advertises only around a session
    // and the integration connects briefly afterwards to read the runs it
    // stored, so its entities keep their values between sessions like a
    // broadcasting handle's - and nothing moves while somebody brushes.
    quip_ble: { translationKey: 'last_session', broadcast: true, live: false },
    // oclean_ble (Oclean X, X Pro, Air 1 ...): the handle stores its sessions
    // and the integration polls it every few minutes, connecting only for
    // that, so nothing moves while somebody brushes either. The record is a
    // timestamp of its own (Last Session) with the readings beside it, and
    // the sessions it read stay as long-term statistics - see
    // SESSION_STATISTICS in week-history.js.
    // Whether its record is stamped as the session starts or as it ends is
    // not settled: read as the start, like every other record, until it is
    // (an integration stamped at the end would add `stampedAt: 'end'`).
    oclean_ble: { translationKey: 'last_brush_time', broadcast: true, live: false },
    // gum (GUM Playbrush): on while the motor runs, and no elapsed time. Its
    // record is a timestamp of the end, with the duration beside it. It adds
    // up runs at most a minute apart, as a dropped connection leaves them.
    gum: { translationKey: 'brushing', stampedAt: 'end', switchGap: 60 },
};

// How long a broadcasting handle may stay quiet before the card stops claiming
// it is there.
//
// A resting handle does not advertise at all, so this only has to cover the
// tail after a session: a capture from two iO handles on 2026-08-13 showed one
// going silent the moment its session ended and the other carrying on for 96 s.
// Two minutes clears that with room to spare, and being generous costs nothing
// - the icon simply goes dark a little later.
//
// The consequence is deliberate: for a handle that only broadcasts, this icon
// is dark almost all day and lights up around a session. That is the truth of
// it. There is no connection to a brush sitting in its holder, and the old
// behaviour - permanently "connected" because the last advertised values were
// still readable - was the alternative.
const BROADCAST_SILENCE_SECONDS = 120;
// How long a finished session's teeth stay before a day view takes over
// (summary_duration): as long as an Oral-B handle shows its face.
const SUMMARY_SECONDS = 20;

// The states a result face may be adopted in, beside the motor actually
// running. The handle stops before it shows its verdict, so the face arrives
// in whatever state follows the session - and which state that is differs by
// model. The Sonicare-style handles announce a summary; an iO drops straight
// back to plain `idle` and shows its face there, for about a minute, which is
// why `idle` belongs here: without it the face of every iO session was thrown
// away in the same render it appeared in.
//
// `idle` is safe to open the window on because a face is only ever adopted
// when the smiley sensor actually names one: between sessions it reads `off`,
// which never latches. It says nothing about whether a session is finished -
// that is decided in session-state.js from the session having been active.
export const FACE_STATUSES = new Set([
    'idle',
    'session_summary',
    'post_brushing_summary',
    'post_brushing_statistics',
]);

/**
 * Whether the handle can be said to be there, for the header's Bluetooth icon.
 *
 * Three ways of answering, in descending order of how much the integration
 * actually knows:
 *
 *   - An explicit connection sensor is the whole answer where one exists
 *     (philips_sonicare_ble, laifen_ble).
 *   - An integration that holds a connection reports the handle unavailable
 *     when it is gone, so a readable state means it is there (oralb_live).
 *     Whether it is connected is another question, see handleIsLinked.
 *   - A broadcasting one does neither. It freezes its last values and stays
 *     available, which is why this used to claim a connection to a handle
 *     switched off days ago. Only recency says anything there, and it has to
 *     be `last_updated`: an idle handle repeats the same state, so
 *     `last_changed` would go stale while the brush was still broadcasting.
 */
export function handleIsPresent({ integration, connectionState, status,
                                  lastUpdated, now }) {
    if (connectionState !== undefined && connectionState !== null) {
        return connectionState === 'on';
    }
    if (SUPPORTED_INTEGRATIONS[integration]?.broadcast === true) {
        const at = Date.parse(lastUpdated);
        return Number.isFinite(at)
            && (now - at) / 1000 < BROADCAST_SILENCE_SECONDS;
    }
    return status !== 'unavailable' && status !== 'unknown';
}

/**
 * Whether a handle that is there is also connected, or only heard from.
 *
 * An integration that never holds a connection cannot be connected. Oral-B
 * Live can do both, depending on its connection mode, and says so on its main
 * entity; a version that does not say is taken at its old word.
 */
export function handleIsLinked({ integration, liveConnection }) {
    return SUPPORTED_INTEGRATIONS[integration]?.broadcast !== true && liveConnection !== false;
}

// True when this entity is the main state entity of a supported integration.
export function isMainStateEntity(entity) {
    const m = SUPPORTED_INTEGRATIONS[entity.platform];
    if (!m) return false;
    return (m.translationKey && entity.translation_key === m.translationKey)
        || (m.idSuffix && entity.entity_id.endsWith(m.idSuffix))
        || false;
}

// The config entries a device belongs to. HA 2026.8 gives every device one
// `config_entry_id`; the old `config_entries` list goes away in 2027.8.
export function deviceConfigEntries(device) {
    if (device?.config_entry_id) return [device.config_entry_id];
    return device?.config_entries || [];
}

// The device a sub-device hangs off: `via_device_id`, or `parent_device_id`
// on the child devices HA 2026.9 added, which have no `via_device_id`.
export function deviceParentId(device) {
    return device?.via_device_id ?? device?.parent_device_id ?? null;
}

/**
 * How long a recorded session was brushed too hard, or null.
 *
 * Not every record carries it, and a missing reading is not a reading of
 * none - so an absent, empty or unreadable value stays null rather than
 * turning into zero, which would praise a session nobody measured.
 */
/**
 * A duration reading in seconds, whatever unit Home Assistant shows it in.
 * Most integrations publish seconds, but a sensor may suggest another
 * display unit (oclean_ble suggests minutes), and Home Assistant then
 * converts the state itself. NaN for no reading.
 */
const DURATION_UNIT_SECONDS = { s: 1, min: 60, h: 3600, ms: 0.001 };
export function durationSeconds(stateObj) {
    const n = parseFloat(stateObj?.state);
    if (!Number.isFinite(n)) return NaN;
    const factor = DURATION_UNIT_SECONDS[stateObj?.attributes?.unit_of_measurement] ?? 1;
    return Math.round(n * factor);
}

/**
 * When the session a record describes ended. The record's state is a
 * timestamp: when the session began for most handles, when it ended where
 * the integration is marked `stampedAt: 'end'`. NaN for no timestamp.
 */
export function recordEndedAt(stamp, duration, integration) {
    const at = Date.parse(stamp);
    if (!Number.isFinite(at)) return NaN;
    return SUPPORTED_INTEGRATIONS[integration]?.stampedAt === 'end'
        ? at : at + duration * 1000;
}

function pressureSeconds(attrs) {
    const raw = attrs?.pressure_seconds;
    if (raw === null || raw === undefined || raw === '') return null;
    const value = Number(raw);
    return Number.isFinite(value) && value >= 0 ? value : null;
}

// The intensity gauge sweeps 240° of a circle of radius 8.5 around (12, 13):
// from the lower left, clockwise over the top, to the lower right. Declared
// once because the track and the filled arc trace the same line, and
// `pathLength="100"` lets the fill be set as a percentage.
const INTENSITY_ARC = 'M4.64 17.25 A8.5 8.5 0 1 1 19.36 17.25';

export const QUADRANT_ZONES = ['lower_left', 'lower_right', 'upper_left', 'upper_right'];
export const SEXTANT_ZONES = ['lower_left', 'lower_front', 'lower_right', 'upper_right', 'upper_front', 'upper_left'];

export const ACCENT_COLORS = [
    { name: 'Blue',         color: '#0085FF' },
    { name: 'Light Blue',   color: '#AEF0FF' },
    { name: 'Turquoise',    color: '#4CEAC8' },
    { name: 'Light Green',  color: '#CBF68F' },
    { name: 'Yellow',       color: '#FFDC00' },
    { name: 'Orange',       color: '#FF782C' },
    { name: 'Pink',         color: '#F825BB' },
    { name: 'Purple',       color: '#7036CF' },
    { name: 'Light Purple', color: '#D9C1FF' },
    { name: 'White',        color: '#FFFFFF' },
];

// The colour the card paints with when neither the configuration nor the
// handle names one.
export const DEFAULT_ACCENT_COLOR = '#FFFFFF';

// The `#RRGGBB` an integration reports for the handle's own light ring.
const RING_COLOR_PATTERN = /^#[0-9a-f]{6}$/i;

// What an Oral-B handle stores for its ring is not a screen colour but the
// drive level of three LEDs behind a diffuser, and the three are not equally
// bright per unit of drive. The handle's own "white" is the calibration: the
// drive that makes the ring look white says how much each channel is worth.
//
// Measured on two iO handles by stepping through the colour menu and reading
// the value back for each name (21 August 2026):
//
//   white   44CF63     yellow  80FF00     blue   0F5BCC
//   pink    B2091A     orange  FC7000     turquoise 00FF3D
//
// Scaling each channel by 255/white and clamping turns white into white by
// construction - and then puts yellow at hue 60 and orange at hue 32, exactly
// where their names say. Five colours the factors were not derived from land
// on their own names, which is what makes this a measurement rather than a
// fit.
const RING_LED_WHITE = [0x44, 0xCF, 0x63];

// Only Oral-B handles are known to report drive levels. Another integration
// that one day reports a real screen colour must not have it stretched.
const RING_LED_PLATFORM = /^oralb/;

/** A drive-level triple as the colour the ring shows. */
function correctRingDrive(value) {
    const channels = [1, 3, 5].map((i) => parseInt(value.slice(i, i + 2), 16));
    return '#' + channels
        .map((channel, i) => Math.min(255, Math.round(channel * 255 / RING_LED_WHITE[i])))
        .map((channel) => channel.toString(16).padStart(2, '0').toUpperCase())
        .join('');
}

/**
 * The colour the device says its own ring is set to, or null.
 *
 * Only a six-digit hex colour counts, so `unknown`, `unavailable` and an
 * integration that reports something else read as "no colour" rather than
 * reaching the stylesheet.
 */
export function readRingColor(hass, entityIds) {
    const ringEntityId = entityIds?.ring_color;
    const ring = ringEntityId ? hass?.states?.[ringEntityId]?.state : null;
    if (typeof ring !== 'string') return null;
    const value = ring.trim();
    if (!RING_COLOR_PATTERN.test(value)) return null;
    const platform = hass?.entities?.[ringEntityId]?.platform || '';
    return RING_LED_PLATFORM.test(platform) ? correctRingDrive(value) : value;
}

/**
 * The accent colour for a card: a colour set in the configuration wins, then
 * the handle's own ring colour, then the card default.
 */
export function resolveAccentColor(config, hass, entityIds) {
    const configured = (config?.accent_color || '').trim();
    if (configured) return configured;
    return readRingColor(hass, entityIds) || DEFAULT_ACCENT_COLOR;
}

// The tallest the mode list gets (max-height in the CSS) plus its gap.
const MODE_DROPDOWN_HEIGHT = 268;
// Its width (min-width in the CSS) and the card's padding beside it.
const MODE_DROPDOWN_WIDTH = 192;

/** Trigger clicks on Enter/Space for non-button role="button" elements, matching HA tile cards. */
function pressKey(e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const target = e.target.closest('[role="button"]');
    if (!target || target !== e.target) return;
    e.preventDefault();
    target.click();
}

// Placeable readings and the four corner slots — shared by the card renderer
// and the editor so both agree on what can go where.
// Theme-backed tier colours for card-rendered glyphs, matching the stylesheet tokens.
export const TIER_COLOR = {
    green: 'var(--success-color, #43a047)',
    amber: 'var(--warning-color, #ffa600)',
    red: 'var(--error-color, #db4437)',
};


export const LAYOUT_PROPS = ['battery', 'pressure', 'intensity', 'mode', 'score', 'brush_head', 'head_time', 'head_type', 'battery_time'];
export const CORNER_SLOTS = ['top_left', 'top_right', 'bottom_left', 'bottom_right'];

/**
 * Contact-feedback is exposed as either pressure or intensity, never both, and
 * which one a handle reports isn't known until a device is selected. The stored
 * layout uses a neutral `pressure` token by default; here we swap it to the one
 * the device actually provides (and vice-versa), then drop any duplicate the
 * swap may create, so the card and editor agree on the concrete reading.
 */
export function resolveLayoutForDevice(layout, ids) {
    if (!ids) return layout;
    const hasPressure = !!(ids.pressure_state || ids.pressure);
    const hasIntensity = !!ids.intensity;
    // Devices with neither contact feedback nor a mode reading (e.g. Xiaomi)
    // would render a lone battery chip under the classic default; give them a
    // battery/score/brush-head row instead. Only the untouched default is
    // rewritten — an explicit layout is respected as-is.
    if (layout.defaulted && !hasPressure && !hasIntensity
        && !ids.mode && !ids.mode_select && ids.score) {
        return { chips: ['battery', 'score', 'brush_head'], corners: {} };
    }
    // An Oclean has a mode, but no contact feedback: its score takes that chip.
    if (layout.defaulted && ids.integration === 'oclean_ble' && ids.score) {
        return { ...layout, chips: layout.chips.map((p) => (p === 'pressure' ? 'score' : p)) };
    }
    // Only the neutral default 'pressure' is rewritten, and only for handles
    // that have intensity but no pressure — an explicit choice is left intact so
    // a device exposing both can carry either (or both).
    const swap = (p) => {
        if (p === 'pressure' && !hasPressure && hasIntensity) return 'intensity';
        return p;
    };
    const seen = new Set();
    const keep = (p) => {
        const q = swap(p);
        if (seen.has(q)) return null;
        seen.add(q);
        return q;
    };
    const chips = layout.chips.map(keep).filter(Boolean);
    const corners = {};
    for (const [k, v] of Object.entries(layout.corners)) {
        const q = keep(v);
        if (q) corners[k] = q;
    }
    return { chips, corners };
}

/**
 * Resolve the configurable property placement. Without `layout:` the card keeps
 * its historical arrangement, so existing dashboards render unchanged. A
 * property may appear once across chips and corners (first occurrence wins) and
 * the chip row is capped at four.
 */
export function normalizeLayout(config) {
    const raw = config?.layout;
    if (!raw || typeof raw !== 'object') {
        // `defaulted` lets resolveLayoutForDevice swap in a device-appropriate
        // default without ever touching an explicitly configured layout.
        return { chips: ['battery', 'pressure', 'mode'], corners: { top_right: 'brush_head' }, defaulted: true };
    }
    const seen = new Set();
    const take = (p) => {
        if (!LAYOUT_PROPS.includes(p) || seen.has(p)) return false;
        seen.add(p);
        return true;
    };
    const chips = [];
    if (Array.isArray(raw.chips)) {
        for (const p of raw.chips) {
            if (chips.length >= 4) break;
            if (take(p)) chips.push(p);
        }
    }
    const corners = {};
    for (const pos of CORNER_SLOTS) {
        const p = raw.corners?.[pos];
        if (p && take(p)) corners[pos] = p;
    }
    return { chips, corners };
}

/**
 * Map a device's entities to the card's logical readings. Pure (no card
 * instance needed) so the editor can share it to decide which readings a
 * device actually provides.
 */
const TIME_UNIT_MINUTES = { s: 1 / 60, min: 1, h: 60, d: 1440 };

/**
 * The brushing time left on a charge, in minutes, from a duration sensor in
 * whatever unit it reports. null when there is nothing to show: no reading
 * or an unknown unit. A value the brush has not confirmed (`assumed_state`:
 * restored after a restart, or held while the brush sleeps) is still
 * returned; the caller greys it out (batteryTimeAssumed).
 */
export function batteryTimeMinutes(st) {
    if (!st || st.state === 'unknown' || st.state === 'unavailable') return null;
    const value = parseFloat(st.state);
    if (!Number.isFinite(value) || value < 0) return null;
    const unit = st.attributes?.unit_of_measurement ?? 's';
    const factor = TIME_UNIT_MINUTES[unit];
    return factor === undefined ? null : value * factor;
}

/** Whether the brush has not confirmed the value: shown, but greyed. */
export function batteryTimeAssumed(st) {
    return st?.attributes?.assumed_state === true;
}

/**
 * Minutes under an hour, otherwise hours the way the head counter writes
 * them, with the decimal sign of the profile's number format.
 */
export function formatBatteryTime(minutes, hass) {
    if (minutes < 59.5) return `${Math.round(minutes)} min`;
    const hours = minutes / 60;
    return `${hours < 9.95 ? formatDecimal(hass, hours, 1) : Math.round(hours)} h`;
}

export function findDeviceEntities(hass, deviceId) {
    const entityKeys = {
        sector: null, duration: null, mode: null, pressure: null,
        pressure_state: null, intensity: null,
        battery: null, battery_time: null, status: null, base_entity: null,
        number_of_sectors: null, model_number: null,
        routine_length: null, routine_length_number: null, integration: null,
        brushhead_wear: null, brushhead_type: null,
        refill_days: null, refill_brushing_time: null,
        head_age: null, head_sessions: null, head_reset: null, head_changed: null,
        brushhead_sessions: null, activity: null,
        mode_select: null, esp_bridge_alive: null, gateway_online: null,
        ble_connected: null, score: null, pacer_30s: null,
        smiley: null, last_session: null, last_session_duration: null,
        ring_color: null, session_history: null, last_sync: null,
        charging: null, mac_address: null, brushing_switch: null, brushed_today: null,
        zone_levels: null, quadrant_seconds: null, signal: null
    };

    const allEntities = hass.entities;
    let unclassed = false;

    for (const entityId in allEntities) {
        const entity = allEntities[entityId];
        if (entity.device_id !== deviceId) continue;

        if (!entityKeys.integration && entity.platform) {
            entityKeys.integration = entity.platform;
        }

        const state = hass.states[entityId];
        const deviceClass = state?.attributes?.device_class;
        // An entity not yet in its state - just after a restart - carries no
        // device class, and the battery is found by nothing else. Noted, so
        // the search is run again once the states are in.
        if (!deviceClass && (!state || state.state === 'unavailable')) unclassed = true;

        // xiaomi_ble: the library names entities itself (no translation_key),
        // so readings are matched by entity_id suffix. The broadcast carries
        // no live duration or sectors — those are synthesized from time.
        if (entity.platform === 'xiaomi_ble') {
            if (entity.entity_id.endsWith('_toothbrush')) {
                entityKeys.status = entity.entity_id;
            } else if (entity.entity_id.endsWith('_score')) {
                entityKeys.score = entity.entity_id;
            } else if (entity.entity_id.endsWith('_consumable')) {
                // Xiaomi reports the percentage LEFT on the head; the card
                // tracks wear, so the reading is inverted where it's used.
                // The sensor comes from MiBeacon object 0x1013, defined as
                // "Remaining amount of consumables" with a "Remaining
                // percentage, range 0~100" — so it is what is left, not what
                // has been used. xiaomi_ble's own parser only calls it
                // "Consumable (in percent)" and leaves the direction open,
                // which is why the definition is cited here rather than the
                // integration.
                entityKeys.brushhead_wear = entity.entity_id;
                entityKeys.brushhead_remaining = true;
            }
        }

        // gum: handled entirely here (note the continue). Its `last_session` is
        // a duration where the shared branch expects a timestamp, its `pressure`
        // a percentage without a scale, and two entities are of class battery.
        // `roll` stays unmapped: it is how the handle is turned, not where in
        // the mouth it is (the lower right reads as neutral).
        if (entity.platform === 'gum') {
            entityKeys.integration = 'gum';
            const role = { brushing: 'status', last_brushed: 'last_session', last_session: 'last_session_duration',
                pressure_level: 'pressure_state', battery: 'battery', charging: 'charging',
                connected: 'ble_connected', today_time: 'brushed_today' }[entity.translation_key];
            if (role) entityKeys[role] = entityId;
            continue;
        }

        // laifen_ble: handled entirely here (note the continue) because two of
        // its translation_keys collide with mappings below — its `mode` exists
        // as both sensor and select, and its `brushing_time` is the configured
        // session length in minutes, not the elapsed time the shared branch
        // expects. Releases up to 3.0.2 ship no translation_keys, so every
        // role also matches by entity_id suffix (always English there).
        if (entity.platform === 'laifen_ble') {
            const tk = entity.translation_key;
            const domain = entityId.split('.')[0];
            const match = (dom, key, suffix) =>
                domain === dom && (tk === key || (!tk && entityId.endsWith(suffix)));
            if (match('sensor', 'status', '_status')) {
                entityKeys.status = entityId;
            } else if (match('sensor', 'timer', '_timer')) {
                // Synthetic elapsed seconds; keeps counting across short
                // pauses and only resets after ~60s of idle.
                entityKeys.duration = entityId;
            } else if (match('sensor', 'brushing_duration', '_brushing_duration')) {
                // Configured session length in seconds (models with an
                // adjustable duration). Preferred over brushing_time.
                entityKeys.routine_length = entityId;
                entityKeys.routine_length_minutes = false;
            } else if (match('number', 'brushing_duration', '_brushing_duration_adjustment')) {
                // The adjustable session length, in minutes. Fallback for the
                // Wave (V1) before laifen_ble 3.0.5: 3.0.3 drops the Brushing
                // Time sensor there, and the Brushing Duration sensor above is
                // registered on every device but stays unavailable until the
                // handle reports the key (Wave Pro always, Wave from 3.0.5 on).
                // Kept beside the sensor instead of replacing it, so the
                // mapping stays a pure registry lookup and the value side takes
                // whichever of the two actually reads. Before 3.0.5 the Wave
                // value is only tracked after a write, so it reads "unknown"
                // until it has been set once — then the default applies.
                entityKeys.routine_length_number = entityId;
            } else if (match('sensor', 'brushing_time', '_brushing_time')
                && entityKeys.routine_length === null) {
                // Session length in minutes; fixed-duration models report 0,
                // which the renderer treats as "unknown" (2-minute default).
                entityKeys.routine_length = entityId;
                entityKeys.routine_length_minutes = true;
            } else if (match('select', 'mode', '_mode')) {
                entityKeys.mode_select = entityId;
            } else if (match('sensor', 'mode', '_mode')) {
                entityKeys.mode = entityId;
            } else if (match('sensor', 'active_strength', '_strength')) {
                // The vibration strength the handle is currently running at.
                // A level, not a category: 1-10 in the ordinary modes and
                // 11-20 in the high-frequency one, so the value says which
                // scale it is on without the mode having to be read.
                //
                // The read-only sensor rather than the `vibration_strength`
                // number beside it: the chip reports what the handle is doing,
                // and the number is the control for changing it.
                entityKeys.intensity = entityId;
            } else if (match('binary_sensor', 'over_pressure_active', '_pressing_too_hard')) {
                entityKeys.pressure = entityId;
            } else if (match('binary_sensor', 'connection', '_connection')) {
                entityKeys.ble_connected = entityId;
            } else if (match('switch', 'reminder_30s', '_30s_reminder')) {
                // The handle's own 30-second pacer — used to align the
                // card's time-based sectors with the device's buzz rhythm.
                entityKeys.pacer_30s = entityId;
            } else if (entityKeys.battery === null && deviceClass === 'battery') {
                entityKeys.battery = entityId;
            }
            continue;
        }

        // quip_ble: handled entirely here (note the continue). The Rev Smart
        // reports a session only after it ends, so the device offers a record
        // of its last session and nothing live: no state, sector, pressure or
        // timer. Its zone and pressure-or-idle times are duration sensors too,
        // which the generic fallback below would take for the live timer, and
        // its zones are orientation buckets from an accelerometer, not places
        // in the mouth, so they are left unmapped. So is its intensity: a
        // setting from 1 to 4, which the gauge would grade on Laifen's 1-10.
        if (entity.platform === 'quip_ble') {
            // Named here rather than left to whichever entity of the device
            // came first: another integration can hang an entity on the same
            // device, and the handle has to be read as the one with no live
            // state whatever else is attached to it.
            entityKeys.integration = 'quip_ble';
            const tk = entity.translation_key;
            if (tk === 'last_session') {
                // The main entity, and the record: its state is when the
                // session began.
                entityKeys.status = entityId;
                entityKeys.last_session = entityId;
            } else if (tk === 'last_session_duration') {
                // Stands until the next session is read. Mapped as the
                // duration for the week and the editor; the recap does not
                // read it (see `live: false`).
                entityKeys.last_session_duration = entityId;
                entityKeys.duration = entityId;
            } else if (tk === 'session_history') {
                entityKeys.session_history = entityId;
            } else if (tk === 'last_sync') {
                // When the integration last read the handle: the one moment
                // it was demonstrably there. Its value, not its last_updated -
                // a Home Assistant restart rewrites every state and would
                // light the icon for a handle asleep in its holder.
                entityKeys.last_sync = entityId;
            } else if (entityKeys.battery === null && deviceClass === 'battery') {
                entityKeys.battery = entityId;
            }
            continue;
        }

        // oclean_ble: handled entirely here (note the continue), for the same
        // reasons as quip. The handle reports a session only after it ends -
        // the integration reads it on its next poll - so the record is the
        // main entity and nothing is live. Its eight zone sensors are raw
        // per-zone values whose meaning differs by model, its pressure is an
        // average of raw readings (not too-hard time), and its duration-like
        // ratios are no timers: all of it stays unmapped. Its rating of the
        // zones is read for the recap only, see zones.js.
        if (entity.platform === 'oclean_ble') {
            entityKeys.integration = 'oclean_ble';
            const tk = entity.translation_key;
            if (tk === 'last_brush_time') {
                // The main entity, and the record: its state is when the
                // session was stamped.
                entityKeys.status = entityId;
                entityKeys.last_session = entityId;
            } else if (tk === 'last_brush_duration') {
                // Seconds brushed, though Home Assistant shows it in minutes
                // by default - read through durationSeconds().
                entityKeys.last_session_duration = entityId;
                entityKeys.duration = entityId;
            } else if (tk === 'last_brush_score') {
                entityKeys.score = entityId;
            } else if (tk === 'last_scheme') {
                // The programme of the last session. `brush_mode` is a bare
                // number, and the select writes to the handle.
                entityKeys.mode = entityId;
            } else if (tk === 'brush_head_days') {
                entityKeys.head_age = entityId;
            } else if (tk === 'brush_head_usage') {
                entityKeys.head_sessions = entityId;
            } else if (entityId.startsWith('button.')) {
                // The buttons come without a translation_key (1.11.0). Home
                // Assistant numbers the id of a second brush, and a renamed
                // one still has the icon.
                if (tk === 'reset_brush_head' || /_reset_brush_head(_\d+)?$/.test(entityId)
                    || hass.states[entityId]?.attributes?.icon === 'mdi:toothbrush-paste') entityKeys.head_reset = entityId;
            } else if (tk === 'last_poll') {
                // When the integration last reached the handle, as a value:
                // a restart rewrites every state but not this.
                entityKeys.last_sync = entityId;
            } else if (tk === 'charging' && entityId.startsWith('binary_sensor.')) {
                entityKeys.charging = entityId;
            } else if (tk === 'cleaned_zones') {
                entityKeys.zone_levels = entityId;
            } else if (tk === 'last_brush_coverage') {
                entityKeys.quadrant_seconds = entityId;
            } else if (tk === 'rssi') {
                entityKeys.signal = entityId;
            } else if (tk === 'mac_address') {
                // Names the long-term statistics the integration writes.
                entityKeys.mac_address = entityId;
            } else if (entityKeys.battery === null && deviceClass === 'battery') {
                entityKeys.battery = entityId;
            }
            continue;
        }

        // Shared translation_keys (OralB + Sonicare >= 0.8)
        if (entity.translation_key === 'sector') {
            entityKeys.sector = entity.entity_id;
        } else if (entity.translation_key === 'number_of_sectors') {
            entityKeys.number_of_sectors = entity.entity_id;
        } else if (entity.translation_key === 'mode') {
            entityKeys.mode = entity.entity_id;
        } else if (entity.translation_key === 'pressure') {
            entityKeys.pressure = entity.entity_id;
        } else if (entity.translation_key === 'toothbrush_state') {
            entityKeys.status = entity.entity_id;
        } else if (entity.translation_key === 'smiley') {
            // oralb_live only: the handle's own display face, shown in the
            // done badge rather than as a chip — it is a session result, and
            // between sessions the sensor reads `off`.
            entityKeys.smiley = entity.entity_id;
        } else if (entity.translation_key === 'refill_days'
                || entity.translation_key === 'refill_brushing_time') {
            // Oral-B counts a brush head down rather than up: days left and
            // brushing hours left, both absolute remainders with no lifetime
            // total behind them, so neither can honestly become a wear
            // percentage. They also sit on the toothbrush itself rather than
            // on a brush-head device of their own, which is why they are
            // matched here and not in the related-device pass below.
            entityKeys[entity.translation_key === 'refill_days'
                ? 'refill_days' : 'refill_brushing_time'] = entity.entity_id;
        } else if (entity.translation_key === 'battery_time_remaining') {
            // oralb_live: the brushing time left on the current charge, as
            // the handle estimates it. Placeable on its own, never added to
            // the battery chip: at phone widths "78% · 42 min" is cut off.
            entityKeys.battery_time = entity.entity_id;
        } else if (entity.translation_key === 'last_session') {
            // The handle's own record of the session it last finished, read
            // back from the device rather than watched happening. It is the
            // one source that still knows what a session was after the fact,
            // which is exactly when a card that was closed needs to be told.
            entityKeys.last_session = entity.entity_id;
        } else if (entity.translation_key === 'last_session_duration') {
            entityKeys.last_session_duration = entity.entity_id;
        } else if (entity.translation_key === 'session_history') {
            // The sessions the integration keeps itself. Its state moves when
            // one is added - also one read back from the handle later, which
            // the card never saw happen - so a change means: load again.
            entityKeys.session_history = entity.entity_id;
        } else if (entity.translation_key === 'ring_color') {
            // The colour the handle's own light ring is set to, which the card
            // can adopt as its accent. Only the selected device's is read: a
            // charging station publishes the colour of its own ring under a
            // key of its own, and that one belongs to a different device.
            entityKeys.ring_color = entity.entity_id;
        }

        // Sonicare translation_keys
        if (entity.translation_key === 'handle_state') {
            entityKeys.status = entity.entity_id;
        } else if (entity.translation_key === 'brushing_mode') {
            entityKeys.mode = entity.entity_id;
        } else if (entity.translation_key === 'pressure_state') {
            // Categorical pressure state (ok / optimal / too_high). Kept
            // separate so it can take precedence over the raw grams
            // 'pressure' sensor and the 'intensity' fallback regardless of
            // entity iteration order.
            //
            // The `pressure_alert` binary sensor beside it is deliberately not
            // mapped: philips_sonicare_ble gates both on the same IMU service,
            // so it never exists without this one, and this one always wins
            // where the value is read. It was mapped when the card first
            // learned Sonicare — one day after the integration gained
            // pressure_state — and only ever competed with the raw grams
            // sensor for the same slot, which is a number in a chip that shows
            // a word.
            entityKeys.pressure_state = entity.entity_id;
        } else if (entity.translation_key === 'intensity') {
            entityKeys.intensity = entity.entity_id;
        } else if (entity.translation_key === 'model_number') {
            entityKeys.model_number = entity.entity_id;
        } else if (entity.translation_key === 'activity') {
            entityKeys.activity = entity.entity_id;
        } else if (entity.translation_key === 'brushing_time') {
            entityKeys.duration = entity.entity_id;
        } else if (entity.translation_key === 'brushing_mode_select') {
            entityKeys.mode_select = entity.entity_id;
        } else if (entity.translation_key === 'esp_bridge_alive') {
            entityKeys.esp_bridge_alive = entity.entity_id;
        } else if (entity.translation_key === 'mqtt_gateway_online') {
            entityKeys.gateway_online = entity.entity_id;
        } else if (entity.translation_key === 'routine_length') {
            entityKeys.routine_length = entity.entity_id;
        }

        if (deviceClass) {
            if (entityKeys.battery === null && deviceClass === 'battery') {
                entityKeys.battery = entity.entity_id;
            } else if (entityKeys.duration === null && deviceClass === 'duration') {
                entityKeys.duration = entity.entity_id;
            }
        }

        if (entityKeys.status === null && entityKeys.base_entity === null) {
            if (!entity.entity_id.includes('_') || entity.entity_id.endsWith(deviceId)) {
                entityKeys.base_entity = entity.entity_id;
            }
        }
    }

    if (entityKeys.status !== null) {
        entityKeys.base_entity = entityKeys.status;
        if (SUPPORTED_INTEGRATIONS[entityKeys.integration]?.switchGap !== undefined) {
            entityKeys.brushing_switch = entityKeys.status;
        }
        entityKeys.status = null;
    }

    // Search related devices (child + same config entry) for additional entities
    if (hass.devices) {
        const mainDevice = hass.devices[deviceId];
        const configEntries = deviceConfigEntries(mainDevice);
        const relatedDevices = Object.values(hass.devices).filter(d =>
            d.id !== deviceId && (
                deviceParentId(d) === deviceId ||
                deviceConfigEntries(d).some(ce => configEntries.includes(ce))
            )
        );
        for (const related of relatedDevices) {
            for (const entityId in allEntities) {
                const entity = allEntities[entityId];
                if (entity.device_id !== related.id) continue;
                if (entity.translation_key === 'brushhead_wear') {
                    entityKeys.brushhead_wear = entity.entity_id;
                } else if (entity.translation_key === 'brushhead_person') {
                    // Whose the head on the handle is, where that is kept.
                    entityKeys.brushhead_person = entity.entity_id;
                } else if (entity.translation_key === 'brushhead_type') {
                    entityKeys.brushhead_type = entity.entity_id;
                } else if (entity.translation_key === 'brushhead_new') {
                    // A Sonicare for Kids cannot read its head: the
                    // integration counts from the change told by hand.
                    entityKeys.head_reset = entity.entity_id;
                } else if (entity.translation_key === 'brushhead_changed') {
                    entityKeys.head_changed = entity.entity_id;
                } else if (entity.translation_key === 'brushhead_sessions_left') {
                    entityKeys.brushhead_sessions = entity.entity_id;
                } else if (entity.translation_key === 'esp_bridge_alive') {
                    entityKeys.esp_bridge_alive = entity.entity_id;
                } else if (entity.translation_key === 'ble_connected') {
                    entityKeys.ble_connected = entity.entity_id;
                } else if (entity.translation_key === 'mqtt_gateway_online') {
                    entityKeys.gateway_online = entity.entity_id;
                }
            }
        }
    }

    // Only worth another search while the battery is the one still missing.
    if (unclassed && entityKeys.battery === null) {
        Object.defineProperty(entityKeys, 'incomplete', { value: true });
    }
    // Not an entity, so not among them: this handle reads no brush head.
    if (isHeadless(hass.devices?.[deviceId])) Object.defineProperty(entityKeys, 'headless', { value: true });
    return entityKeys;
}


export class ToothbrushCard extends LitElement {

    set hass(hass) {
        this._hass = hass;

        // retry entity discovery until base_entity is found
        if ((!this._entityIds || !this._entityIds.base_entity || this._entityIds.incomplete)
            && this.config?.device_id) {
            this._entityIds = this._findAndMapEntitiesInConfig(hass, this.config.device_id);
        }

        this.requestUpdate();
    }

    get hass() {
        return this._hass;
    }

    /**
     * hass to write texts with: config.language stands in for the profile
     * language (#17), in the dates as well. An explicit clock or number
     * format in the profile stays.
     */
    get _textHass() {
        const hass = this._hass;
        const language = this.config?.language;
        if (!hass || !language) return hass;
        return Object.assign(Object.create(hass), { language, locale: { ...hass.locale, language } });
    }

    constructor() {
        super();
        this._applySectorState(initialSectorState());
        this._historyRecapState = null;
        this._historyRecapRetryAt = 0;
        this._resetDailyHistory();
        // Completion latch (issue #4): persist the finished-session view. The
        // rules live in session-state.js; the card only holds the values.
        this._applySessionState(initialSessionState());
    }

    /** The latch state, gathered from the fields the card renders from. */
    _sessionState() {
        return {
            peakDuration: this._peakDuration,
            completed: this._completed,
            completedDuration: this._completedDuration,
            completedAt: this._completedAt,
            completedIsFull: this._completedIsFull,
            wasActiveSession: this._wasActiveSession,
            sessionRoutineLength: this._sessionRoutineLength,
            sessionStepSeconds: this._sessionStepSeconds,
            holdDismissed: this._holdDismissed,
            stashedRecap: this._stashedRecap,
            face: this._face,
            completedFace: this._completedFace,
            completedScore: this._completedScore,
            completedSource: this._completedSource,
            completedPressure: this._completedPressure,
            completedTarget: this._completedTarget,
            completedStepSeconds: this._completedStepSeconds,
            completedFromStash: this._completedFromStash,
            baselineSessionId: this._baselineSessionId,
        };
    }

    /**
     * Write a latch state back onto those fields.
     *
     * They stay individual properties rather than one object because the
     * template and the dismiss handling read them by name, and because lit
     * change detection is per property.
     */
    _applySessionState(state) {
        this._peakDuration = state.peakDuration;
        this._completed = state.completed;
        this._completedDuration = state.completedDuration;
        this._completedAt = state.completedAt;
        this._completedIsFull = state.completedIsFull;
        this._wasActiveSession = state.wasActiveSession;
        this._sessionRoutineLength = state.sessionRoutineLength;
        this._sessionStepSeconds = state.sessionStepSeconds;
        this._holdDismissed = state.holdDismissed;
        this._stashedRecap = state.stashedRecap;
        this._face = state.face;
        this._completedFace = state.completedFace;
        this._completedScore = state.completedScore;
        this._completedSource = state.completedSource;
        this._completedPressure = state.completedPressure;
        this._completedTarget = state.completedTarget;
        this._completedStepSeconds = state.completedStepSeconds;
        this._completedFromStash = state.completedFromStash;
        this._baselineSessionId = state.baselineSessionId;
    }

    // --- Dismiss persistence (issue #4/#5/#11) ---
    // localStorage only stores the dismissed marker (× on the badge) per
    // device — it suppresses re-deriving the same session until a new one
    // starts. The recap itself is re-derived on load from frozen sensor
    // values or recorder history, so it works on any browser or device.

    _holdStorageKey(deviceId) {
        const person = this.config?.person;
        return `toothbrush-card-hold-${deviceId}${person ? `-${person}` : ''}`;
    }

    _loadDismissed(deviceId) {
        try {
            const raw = localStorage.getItem(this._holdStorageKey(deviceId));
            return !!(raw && JSON.parse(raw)?.dismissed);
        } catch (e) {
            return false;
        }
    }

    // When the session that was put away ended - 0 where that is not known.
    // A handle with no live state never starts a session the card could see,
    // which is what otherwise lifts a dismissal; there a newer record does.
    _loadDismissedAt(deviceId) {
        try {
            const raw = localStorage.getItem(this._holdStorageKey(deviceId));
            return Number(raw && JSON.parse(raw)?.at) || 0;
        } catch (e) {
            return 0;
        }
    }

    _dismissHold() {
        const dismissedAt = this._completedAt || 0;
        this._dismissedAt = dismissedAt;
        this._completed = false;
        this._completedAt = 0;
        this._completedDuration = 0;
        this._completedIsFull = false;
        this._holdDismissed = true;
        // The zones belong to the session, not to the card, so they go with
        // it: on a handle that reports revisits the visited set is what holds
        // a zone finished, and kept it would mark the ring for a session no
        // longer on screen.
        this._applySectorState(initialSectorState());
        this._storeDismissed(this.config?.device_id, dismissedAt);
        this.requestUpdate();
    }

    _storeDismissed(deviceId, at) {
        if (!deviceId) return;
        try {
            localStorage.setItem(
                this._holdStorageKey(deviceId),
                JSON.stringify({ dismissed: true, at })
            );
        } catch (e) { /* ignore */ }
    }

    _clearDismissed(deviceId) {
        try {
            localStorage.removeItem(this._holdStorageKey(deviceId));
        } catch (e) { /* ignore */ }
    }

    // --- History recap (issue #11) ---
    // When the post-session values are already wiped, the last session is
    // rebuilt from recorder history: one WebSocket query for the duration
    // entity, then a scan for the last "mountain" (rise to a peak, then
    // wiped back to 0). Only the peak and its timestamp are needed — the
    // completed view renders all zones as done. Opt out with
    // `history_recap: false`.
    //
    // The routine length rides along in the same query (issue #18). It decides
    // whether the session counts as complete, and the current state is the
    // wrong source for it twice over: it describes the routine set *now*, not
    // the one that governed the past session, and an integration that connects
    // actively (oralb_live) reports it as unavailable once the brush is back on
    // the charger — precisely when this rebuild has to run.

    // How far back an unbounded recap may reach. Mirrors the history
    // rebuild's own lookback, so both sources age out together.
    static MAX_RECAP_AGE_MS = 30 * 24 * 3600 * 1000;

    // How far apart two accounts of a session may be dated and still be the
    // same session. Only the record needs the room: it dates a session from
    // the handle's counter, to within a minute, while history dates it from
    // the reading itself.
    //
    // Must stay above the minute the record is given further down when it
    // offers itself against a session already on the badge. A rebuilt
    // session that displaces a record is offered that record again on the
    // very next render, and only that minute turns it away; were this the
    // smaller of the two, every rebuild would be taken back one render after
    // it arrived - and never asked for again, the query having already run.
    static RECORD_CLOCK_SLACK_MS = 120_000;
    // How long a session opened by hand from the daily view stays open before
    // the card goes back by itself - a wall panel has nobody to close it.
    static DAILY_OPEN_MS = 30_000;

    /**
     * A record's session number, or null where there is none.
     *
     * Integrations that number their sessions report a count; those that do
     * not report the field as `null` - and `Number(null)` is 0, a perfectly
     * finite number that would compare equal to another record's absent one
     * and read as "the same session" for every session ever recorded.
     */
    static _sessionNumber(raw) {
        if (raw === null || raw === undefined || raw === '') return null;
        const n = Number(raw);
        return Number.isFinite(n) ? n : null;
    }

    /**
     * The recap of a handle with no live state, which the latch never sees a
     * session of: the newest record is the recap, read on every render (an
     * unchanged one is let through at once). The hold window decides when it
     * goes, as for any other recap - an old record is adopted and simply not
     * shown. A dismissal stands until a later record arrives, because no
     * session start will ever lift it.
     */
    _recapFromRecordOnly(hass, config, entityIds, routineFromEntity) {
        if (this._holdDismissed) {
            const stateObj = entityIds.last_session
                ? hass.states[entityIds.last_session] : null;
            const attrs = stateObj?.attributes || {};
            const duration = Number(attrs.duration_seconds ?? (entityIds.last_session_duration
                ? durationSeconds(hass.states[entityIds.last_session_duration]) : NaN));
            const endedAt = recordEndedAt(stateObj?.state, duration, entityIds.integration);
            if (!Number.isFinite(endedAt) || endedAt <= (this._dismissedAt || 0)) return;
            this._holdDismissed = false;
            this._dismissedAt = 0;
            this._clearDismissed(config.device_id);
        }
        this._recapFromLastSession(hass, config, entityIds, routineFromEntity);
    }

    _recapFromLastSession(hass, config, entityIds, routineFromEntity, notBefore = 0) {
        // The handle's own record of its last session, if the integration
        // offers one. Preferred over rebuilding the session from recorder
        // history for three reasons: it is what the device concluded rather
        // than what a series of readings implies, it needs no recorder and
        // no round trip, and it is right even where history is blind — a
        // session brushed while Home Assistant was down leaves no rows to
        // reconstruct, but the handle still remembers it.
        //
        // Returns whether a recap was built, so the caller knows whether the
        // history query is still needed.
        const stateObj = entityIds.last_session
            ? hass.states[entityIds.last_session] : null;
        if (!stateObj || stateObj.state === 'unknown'
            || stateObj.state === 'unavailable') return false;

        const attrs = stateObj.attributes || {};
        if (!Number.isFinite(Date.parse(stateObj.state))) return false;
        // The duration lives on the record, but the integrations that expose
        // one also expose it as a reading of its own — either will do.
        const duration = Number(
            attrs.duration_seconds ?? (entityIds.last_session_duration
                ? durationSeconds(hass.states[entityIds.last_session_duration]) : NaN)
        );
        if (!Number.isFinite(duration) || duration < MIN_RECAP_SECONDS) return false;
        // The state is when the session BEGAN for most handles that file a
        // record - they stamp it as the session starts, and the end is
        // arithmetic on top of it. One stamped at the end is marked
        // `stampedAt: 'end'`. A recap is about an ending: it says how long
        // ago somebody finished brushing, and it has to be told apart from
        // the session before it. So the end is worked out here, once, and
        // everything below deals in it.
        const endedAt = recordEndedAt(stateObj.state, duration, entityIds.integration);
        // Playbrush writes how long a run was for every run, when it ended
        // only from 20 s on: a figure newer than the end is of a shorter run.
        if (entityIds.integration === 'gum'
            && Date.parse(hass.states[entityIds.last_session_duration]?.last_changed) > endedAt + 5000) return false;
        const fromStore = !attrs.source || attrs.source === 'retained_session';
        // The verdict the handle showed when this session ended, as the
        // record filed it. The live face sensor is no substitute: the display
        // goes back to sleep about a minute later, so a dashboard opened
        // afterwards - or a Home Assistant that restarted in between - never
        // sees one. The record outlives both.
        //
        // Whether the field is there at all separates two different silences.
        // An integration that does not file faces says nothing about the
        // session's verdict, and whatever the card watched the display show
        // still stands. One that files the field and leaves it empty is
        // saying it captured no verdict for this session - which is a
        // reading, and the reason the field is never filled with a stand-in.
        const recordFace = isVerdictFace(attrs.display_face)
            ? attrs.display_face : null;
        const recordFilesFace = attrs.display_face !== undefined;
        // Somebody else's session does not take the place of this person's.
        if (this._completed && this._ownerAt(endedAt, duration, true) === 'other'
            && this._ownerAt(this._completedAt, this._completedDuration) !== 'other') return false;
        // Already on the badge, unchanged. The branch that offers a record
        // now runs on every render for as long as a better one could still
        // arrive, and adopting this one again would request a render from
        // inside a render - and go round for as long as the handle takes.
        // It passed every check below when it was first adopted.
        if (this._completedSource === 'device'
                && this._completedAt === endedAt
                && this._completedDuration === duration
                && this._completedFromStore === fromStore) {
            // Except for the face, which arrives after the record it belongs
            // to. A handle is switched off before it shows its verdict, so
            // the integration files the session first and fills the face in
            // over the seconds that follow - by which point everything above
            // matches and this recap would otherwise be left as it was.
            let changed = false;
            if (recordFace) this._noteFaceMode(recordFace, attrs.mode, endedAt);
            if (recordFace && this._face !== recordFace) {
                this._face = recordFace;
                this._completedFace = recordFace;
                changed = true;
            }
            // The same goes for how hard it was brushed: some handles hand
            // that over on a later connection than the session itself, and
            // the record gains it with nothing else about it changing. Only
            // a reading replaces what is held - a record that lost the value
            // again has not measured a gentler session.
            const recordPressure = pressureSeconds(attrs);
            if (recordPressure !== null && this._completedPressure !== recordPressure) {
                this._completedPressure = recordPressure;
                changed = true;
            }
            if (changed) this.requestUpdate();
            return true;
        }
        // Replacing a recap that is already on screen, rather than building
        // the first one: only a record of that same session or a later one
        // will do. A handle that files its record late still holds the
        // previous session's until it does, and that one is not this one.
        //
        // Sessions are numbered in order, so where both the mark taken at the
        // start of this session and the record's own number are known, the
        // question is settled by comparing them - a later number is a later
        // session, and no clock is involved. The times are the fallback, and
        // a poor one: the record's is reconstructed from the handle's own
        // counter while the mark is taken whenever the card got round to
        // rendering, so the two drift apart for reasons that have nothing to
        // do with which session is which.
        if (notBefore) {
            // How far before the mark a record may be dated and still be
            // this session. The mark is meant to be the moment a session was
            // seen to end - which it is where the card watched one, and
            // where the recorder placed one, both accurate to seconds.
            //
            // Not where the recap was worked out from the readings left
            // standing: there the mark is the last time the duration reading
            // changed, and on a handle that has been away that is when it
            // came back - minutes or hours after the session it describes.
            // The handle's own record of that very session then reads as an
            // older one and is thrown away, which is how a correct record
            // went unused after a reload. So the allowance there is the
            // window the recap is shown for at all: anything older is not
            // this session by any reading, and anything newer cannot be
            // ruled out.
            //
            // The numbers are unaffected either way - they never involve a
            // clock, and they settle it wherever both sides have one.
            const holdWindow = this._recapWindowHours(config) * 3600000;
            const slack = this._completedSource === 'reading'
                ? (holdWindow || this.constructor.MAX_RECAP_AGE_MS)
                : 60_000;
            const recordId = this.constructor._sessionNumber(attrs.session_id);
            const mark = this._baselineSessionId;
            if (mark !== null && mark !== undefined && recordId !== null) {
                // Same number as the mark: the handle is still holding the
                // session it had before this one, and that is not this one.
                if (recordId === mark) return false;
                // Lower: the numbering went backwards, which it cannot do by
                // counting - a handle reset, or a device that numbers its
                // sessions some other way entirely. Either way the mark says
                // nothing about this record, so it is dropped and the times
                // decide, as they did before there was a mark at all.
                if (recordId < mark) {
                    this._baselineSessionId = null;
                    if (endedAt < notBefore - slack) return false;
                }
            } else if (endedAt < notBefore - slack) {
                return false;
            }
            // A watched session and a record of another length are two
            // sessions, however close in time: a touch-up begun seconds
            // after a session ends inside any slack, and a record that
            // carries no number (one the integration filed from what it
            // watched) is settled by nothing else.
            // Playbrush stamps its record as it says the motor stopped: one
            // of that moment is this session, and knows the start better.
            if (!(entityIds.brushing_switch && Math.abs(endedAt - notBefore) <= 10_000)
                    && this._completed && this._completedSource === null
                    && this._completedDuration > 0
                    && !sameDuration(this._completedDuration, duration)) {
                return false;
            }
        }
        // With no hold window there is nothing to expire a recap, and a
        // record outlives restarts - so an ancient one would sit there as
        // the current session forever. The same bound the history rebuild
        // uses for its lookback applies here.
        const holdHours = this._recapWindowHours(config);
        if (holdHours <= 0 && Date.now() - endedAt > this.constructor.MAX_RECAP_AGE_MS) return false;

        // The integration says so when the handle has finished a session it
        // has not written down yet: some only file the record as they switch
        // off, a minute or more after the motor stops. Until the newer one
        // arrives, this record describes the session before the one somebody
        // just brushed, and showing it as the recap would be worse than
        // showing nothing - the reading is right, the claim is not.
        if (attrs.superseded) return false;
        // The integration says how it arrived at the time. "collection" means
        // only that the session was already over when the record was read -
        // it could be days old, and the badge would announce it as just now.
        // A recap is a when as much as a what, so without a trustworthy when
        // there is nothing honest to show.
        if (attrs.time_source === 'collection') return false;

        // Same precedence as the history rebuild: an explicit setting wins,
        // then what the record itself says it was aiming for, then the
        // current reading. A device that reports a routine but cannot name
        // one right now gets no recap rather than a wrong verdict.
        const target = Number(config.routine_length)
            || Number(attrs.target_duration_seconds)
            || routineFromEntity
            || ((entityIds.routine_length || entityIds.routine_length_number)
                ? 0 : BRUSHING_DURATION);
        if (!target) return false;

        // Whether the recap on screen is another account of this same
        // session or of a different one, decided before the fields below
        // overwrite it. Two accounts of one session are dated apart: the
        // record works its ending out from the handle's counter, while a
        // watched one is stamped whenever the card got round to noticing -
        // so the slack the rest of the file already uses for that question
        // settles this one too.
        const sameSessionAsBadge = this._completed && this._completedAt > 0
            && Math.abs(this._completedAt - endedAt)
                <= this.constructor.RECORD_CLOCK_SLACK_MS;

        this._completed = true;
        this._completedIsFull = duration >= target * 0.9;
        this._completedDuration = duration;
        this._completedAt = endedAt;
        this._completedSource = 'device';
        // Read from the handle, or added up by the integration as it watched?
        // Both arrive as this one reading, and the badge must not credit the
        // handle with a session Home Assistant counted itself. Only one value
        // means "read": the others name how the readings reached the
        // integration, which is a different question, and a record from
        // before the field existed is from an integration that only read.
        this._completedFromStore = fromStore;
        // The record's verdict, where it has one. Latched rather than only
        // shown, so it stays put once the handle's display goes back to
        // sleep and the live face reads as nothing again.
        //
        // With no verdict on the record, a face the card watched the display
        // show is kept - but only for the session it was watching. A record
        // of a different session arrives with its own verdict or with none,
        // and neither is the one still on screen, so that face goes with the
        // recap it belonged to. Nothing is put in its place.
        if (recordFace) {
            this._face = recordFace;
            this._noteFaceMode(recordFace, attrs.mode, endedAt);
        } else if (recordFilesFace && !sameSessionAsBadge) {
            this._face = null;
        }
        this._completedFace = this._face;
        this._completedTarget = target;
        // Not every record carries it, and a missing reading is not a
        // reading of none: a session brushed far too hard and one where the
        // handle simply never measured would then look identical, and the
        // second would be praised for it. Absent stays absent, and the
        // verdict below declines rather than guesses.
        this._completedPressure = pressureSeconds(attrs);
        // The record knows how the routine it describes was paced, which the
        // handle no longer does once somebody switches mode. Only from the
        // record: a session rebuilt from readings has no claim on it.
        const steps = Array.isArray(attrs.step_times_seconds)
            ? attrs.step_times_seconds.map(Number)
            : null;
        this._completedStepSeconds = steps
            && steps.length
            && steps.every((value) => Number.isFinite(value) && value > 0)
            ? steps : null;
        this.requestUpdate();
        return true;
    }

    /** The duration rows a recap can come from, and the routine in force at a moment (0 = unknown). */
    async _recapHistory(hass, config, entityIds, leastHours = 0) {
        const holdHours = this._recapWindowHours(config);
        // Sessions older than the hold window would be hidden anyway; with
        // hold_duration: 0 ("until next session") there is no time limit, so
        // look back generously — the recorder returns only what it still
        // retains (purge default: 10 days).
        const windowHours = holdHours > 0 ? Math.max(holdHours, leastHours) : 30 * 24;
        const end = new Date();
        const start = new Date(end.getTime() - windowHours * 3600000);
        const resp = await hass.callWS({
            type: 'history/history_during_period',
            start_time: start.toISOString(),
            end_time: end.toISOString(),
            entity_ids: [...this._sessionEntities(entityIds), entityIds.routine_length,
                entityIds.routine_length_number].filter(Boolean),
            minimal_response: true,
            no_attributes: true,
            significant_changes_only: false,
        });
        const rowsOf = (id) => (id && resp?.[id]) || [];
        return {
            start,
            rows: rowsOf(entityIds.duration),
            sessions: entityIds.duration ? null : this._sessionsFromRows(hass, entityIds, resp, start.getTime()),
            routineAtEnd: (at) => this._routineAtFromHistory(rowsOf(entityIds.routine_length), at,
                entityIds.routine_length_minutes)
                || this._routineAtFromHistory(rowsOf(entityIds.routine_length_number), at, true),
        };
    }

    async _maybeLoadRecapFromHistory(hass, config, entityIds, routineFromEntity) {
        if (this._historyRecapState) return;
        if (Date.now() < this._historyRecapRetryAt) return;
        this._historyRecapState = 'pending';
        // The query may outlive this configuration: captured so a device
        // switch in the editor neither blocks the new device's own query nor
        // shows it this device's session.
        const forDevice = config.device_id;
        let rows = [];
        let sessions = null;
        let routineAtEnd = () => 0;
        try {
            ({ rows, sessions, routineAtEnd } = await this._recapHistory(hass, config, entityIds));
        } catch (e) {
            // Recorder still starting, or a transient socket error — retry on
            // a later render instead of giving up for the page's lifetime:
            // for oralb_live this query is the only way back to a recap. The
            // cooldown keeps a recorder that is down from being hammered.
            console.warn('toothbrush-card: history recap query failed', e);
            if (this.config?.device_id === forDevice) {
                this._historyRecapState = null;
                this._historyRecapRetryAt = Date.now() + 30000;
            }
            return;
        }
        // The world may have moved on while the query ran — including to
        // another device, whose state this stale result must not touch.
        if (this.config?.device_id !== forDevice) return;
        this._historyRecapState = 'done';
        // Somebody brushing right now, and a recap somebody has already
        // dismissed, are both answers of their own - neither is a question a
        // query that set off some time ago gets to reopen on arrival.
        if (this._wasActiveSession || this._holdDismissed) return;
        const session = sessions ? sessions.at(-1) : this._lastSessionFromHistory(rows, MIN_RECAP_SECONDS);
        if (!session) return;
        // A record is already on the badge. It describes the same session
        // better than a series of readings does - it knows the routine that
        // was running, how hard it was brushed and which session it was - so
        // it is only displaced by a session that is genuinely later, not by
        // one that merely looks it.
        //
        // What "genuinely later" has to survive is the record's own clock: it
        // times a session by the handle's counter rather than by watching one
        // end, and lands within a minute of the truth. History has no such
        // slack - the peak and the wipe that follows it arrive together, so
        // its timestamp is the ending. Twice the record's worst case is
        // therefore the mark, and it still sits below the closest two real
        // sessions can end to one another, since a session takes minutes to
        // brush.
        const displacesTheRecord = this._completedSource === 'device'
            && session.endedAt
                > this._completedAt + this.constructor.RECORD_CLOCK_SLACK_MS;
        if (this._completed && !displacesTheRecord) return;
        // An explicit config value wins outright — it exists because the
        // entity's reading is not to be trusted. Then history, then the
        // current entity reading; without any of them the plain default
        // applies — but not for a device that does report a routine, since
        // measuring an aborted long routine against the short default would
        // announce it as complete.
        const target = Number(config.routine_length)
            || routineAtEnd(session.endedAt)
            || routineFromEntity
            || ((entityIds.routine_length || entityIds.routine_length_number)
                ? 0 : BRUSHING_DURATION);
        if (!target) return;
        this._completed = true;
        this._completedIsFull = session.duration >= target * 0.9;
        this._completedDuration = session.duration;
        this._completedAt = session.endedAt;
        this._completedSource = 'history';
        this._completedTarget = target;
        // Recorder rows are durations only; a rebuilt session knows nothing
        // about pressure and must not inherit the last one's.
        this._completedPressure = null;
        // Nor its verdict. This branch only ever runs for a session later
        // than the one on the badge, and the face there was that session's -
        // read from its record or watched on the display. Recorder history
        // has no face of its own to put in its place, and none is the honest
        // answer: the session it rebuilt was one nobody was there to see.
        this._face = null;
        this._completedFace = null;
        this.requestUpdate();
    }

    /**
     * The routine a recap worked out from a standing reading was brushed
     * with. The reading says how long, not for how long it was meant to be,
     * and the mode may have been switched since - so the recorder is asked
     * what was in force when that session ended. Until it answers, and where
     * it cannot, the recap is measured against the routine set now.
     */
    async _maybeLookUpRoutine(hass, config, entityIds) {
        if (!this._completed || this._completedSource !== 'reading' || this._completedTarget
            || Number(config.routine_length)
            || !(entityIds.routine_length || entityIds.routine_length_number)) return;
        const key = `${config.device_id}|${this._completedAt}|${this._completedDuration}`;
        if (this._routineLookup?.key !== key) this._routineLookup = { key, tries: 0, retryAt: 0 };
        const lookup = this._routineLookup;
        if (lookup.pending || lookup.tries >= 3 || Date.now() < lookup.retryAt) return;
        lookup.pending = true;
        lookup.tries++;
        // The recorder writes with a delay, so a session just ended may not
        // be there yet, and it may still be starting.
        lookup.retryAt = Date.now() + 30000;
        let target = 0;
        try {
            // A day at least: after a restart the reading looks newer than the session.
            const { start, rows, routineAtEnd } = await this._recapHistory(hass, config, entityIds, 24);
            // The session by its own rows, not by when the reading was last
            // written: a restart writes it again, hours after the brushing.
            const session = sessionsFromHistory(rows, MIN_RECAP_SECONDS, start.getTime()).at(-1);
            if (session?.duration === this._completedDuration) target = routineAtEnd(session.endedAt);
        } catch (e) {
            console.debug('toothbrush-card: routine of the last session not answered', e);
        }
        lookup.pending = false;
        // Another device, session or a record took the recap over meanwhile.
        if (!target || this._routineLookup !== lookup || !this._completed
            || this._completedSource !== 'reading' || this._completedTarget
            || key !== `${this.config?.device_id}|${this._completedAt}|${this._completedDuration}`) return;
        this._completedTarget = target;
        this._completedIsFull = this._completedDuration >= target * COMPLETION_TOLERANCE;
        this.requestUpdate();
    }

    _resetDailyHistory() {
        // The sessions behind the idle view. `day` is the local midnight the
        // list was loaded for, so a page left open overnight loads again.
        this._daily = { state: null, retryAt: 0, day: 0, mark: '', source: null, sessions: null,
            from: 0, coverage: 0 };
        // The week view's page: 0 = the last seven days, -1 the seven before.
        this._weekPage = 0;
        this._weekReach = 0;
        this._weekPagedAt = 0;
        // The today view's page: 0 = today, -1 yesterday.
        this._dayPage = 0;
        this._dayPagedAt = 0;
        // A session picked in the week or the day ({at, t}): the banner
        // below shows it until it goes back by itself.
        this._pick = null;
        // A session opened from the daily view ({session, until}), and the
        // latched recap the viewer put away (its end time). Neither is kept
        // anywhere but in this card: another screen decides for itself.
        this._dailyOpen = null;
        this._dailyClosedFor = 0;
    }

    /**
     * The mode a record's face was shown in. Kept beside the face rather than
     * in the latch: it only means something for that face of that session,
     * which _latchedRec checks, so a face the card watched later - or a
     * session rebuilt from history - never inherits it.
     */
    _noteFaceMode(face, mode, at) {
        this._faceMode = { face, mode: mode ?? null, at };
    }

    /** The latched session in the shape the render reads it in. */
    _latchedRec() {
        const fm = this._faceMode;
        const mode = fm && fm.face === this._completedFace && fm.at === this._completedAt
            ? fm.mode : null;
        return {
            completed: this._completed,
            at: this._completedAt,
            duration: this._completedDuration,
            target: this._completedTarget,
            isFull: this._completedIsFull,
            stepSeconds: this._completedStepSeconds,
            fromStore: this._completedFromStore,
            source: this._completedSource,
            face: this._completedFace,
            mode,
            score: this._completedScore,
            pressure: this._completedPressure,
        };
    }

    /**
     * A session from the daily list in the same shape. The latched one keeps
     * everything it knows (face, pressure, steps); an older one has only its
     * duration and routine, so its verdict comes from the shared rule.
     */
    _recFor(session, zones) {
        const latched = this._completed && this._isNearest(session, this._completedAt);
        if (session.parts?.length > 1) {
            // A session with its touch-ups: judged as a whole, by the shared
            // rule - a handle's face or score judged only its last part.
            return {
                completed: true,
                at: latched ? this._completedAt : session.endedAt,
                duration: session.duration,
                target: session.target,
                isFull: classifySession(session.duration, session.target, zones).full,
                stepSeconds: null,
                fromStore: false,
                source: latched ? this._completedSource : (session.source || 'history'),
                face: null,
                score: null,
                pressure: session.pressureSeconds ?? null,
                parts: session.parts,
            };
        }
        if (latched) return this._latchedRec();
        return {
            completed: true,
            at: session.endedAt,
            duration: session.duration,
            target: session.target,
            isFull: classifySession(session.duration, session.target, zones).full,
            stepSeconds: null,
            fromStore: false,
            source: session.source || 'history',
            face: null,
            // The handle's own score for this session, where its list has one.
            score: session.score ?? null,
            // The handle's seconds too hard, where the session carries them:
            // the recap then judges it as the week view's dot does.
            pressure: session.pressureSeconds ?? null,
        };
    }

    /**
     * Yesterday's and today's sessions: the loaded history, with the latched
     * session folded in - it may be newer than the query, or a better account
     * of the same session. null while there is nothing to show (not loaded,
     * or no recorder data), which keeps the teeth on screen.
     */
    _dailySessionList() {
        return this._sessionLists()?.shown ?? null;
    }

    /**
     * The person this card is for (`person`), or null for everybody's: told
     * apart by the brush head where the integration files it with each
     * session, else by the order people brush in.
     */
    _person() {
        const person = this.config?.person;
        return typeof person === 'string' && person.startsWith('person.')
            && (filesHeads(this._entityIds) || usesOrder(this._entityIds))
            ? person : null;
    }

    /** That person, where it is the brush head that tells. */
    _headPerson() {
        return filesHeads(this._entityIds) ? this._person() : null;
    }

    /**
     * Follow the order people brush in, stored once for all cards of the
     * handle. `_rule`: undefined until it answered, null for none.
     */
    _watchRule(hass, config, entityIds) {
        if (!usesOrder(entityIds) || this.isConnected === false
            || this._ruleFor === config.device_id) return;
        this._unwatchRule();
        this._ruleFor = config.device_id;
        this._endRule = watchRule(hass, config.device_id, (rule, supported) => {
            this._rule = rule;
            this._ruleSupported = supported;
            // The lists may have been joined before the order was known.
            this._joinAccounts();
            this.requestUpdate();
        });
    }

    _unwatchRule() {
        this._endRule?.();
        this._endRule = null;
        this._ruleFor = null;
        this._rule = undefined;
        this._ruleSupported = true;
    }

    /** What is still to set up, on a card for one person told apart by order. */
    _orderHint(hass, person) {
        if (this._headPerson() || this._rule === undefined) return '';
        const key = !this._ruleSupported ? 'order_unsupported' : !this._rule ? 'order_setup'
            : !this._rule.order.includes(person) ? 'order_not_in' : null;
        return key ? html`<div class="heads-hint order-hint">${t(hass, key)
            .replace('{name}', this._personName(hass, person))}</div>` : '';
    }

    /** The people in the header: opens the order the sessions went by. */
    _orderButton(hass) {
        if (!this._rule) return '';
        const label = t(hass, 'order_title');
        return html`<button class="heads-btn order-btn" title="${label}"
                aria-label="${label}" aria-expanded="${!!this._headsOpen}" @click=${() => this._toggleHeads()}>
            <svg class="conn-icon active" viewBox="0 0 24 24" fill="currentColor"><path d="${PEOPLE_PATH}"/></svg></button>`;
    }

    /** The order as set, to look up why a session is whose; changed in the card editor. */
    _orderPanel(hass) {
        if (!this._headsOpen || !this._rule) return '';
        const { mode, order, fewer, times } = this._rule;
        const text = (key) => t(hass, key);
        const byTime = mode === 'time';
        const clock = (time) => {
            const [h, m] = time.split(':');
            return formatClock(hass, new Date(2026, 0, 1, h, m).getTime());
        };
        const when = (p, part) => html`<span class="order-when heads-sub">${text(`week_${part}`)} ${times[p]?.[part]
            ? times[p][part].map(clock).join(' – ') : text('order_off')}</span>`;
        return html`<div class="heads-panel order-panel" role="group" aria-label="${text('order_title')}">
            <div class="heads-head"><span>${text('order_title')} · ${text(byTime ? 'order_by_time' : 'order_by_order')}</span>
                <button class="legend-close" aria-label="${text('heads_close')}" @click=${() => this._toggleHeads(false)}>×</button></div>
            ${order.map((p, i) => html`<div class="order-row">${byTime ? '' : html`<span class="order-no">${i + 1}</span>`}
                <span>${this._personName(hass, p)} ${byTime ? PARTS.map((part) => when(p, part))
                    : html`<span class="heads-sub">${text(i ? 'order_next' : 'order_first')}</span>`}</span></div>`)}
            ${byTime ? '' : order.slice(1).map((_, i) => html`<div><div class="heads-sub">${
                text(i ? 'order_some' : 'order_one').replace('{n}', i + 1)}</div>${
                fewer[i + 1]?.map((p) => this._personName(hass, p)).join(', ') || text('order_open')}</div>`)}
            <div class="heads-note">${text('order_edit')}</div>
        </div>`;
    }

    /** The head on the handle, as the integration last read it. */
    _currentHead() {
        const id = this._entityIds?.brushhead_person;
        const head = id ? headFromSelect(this._hass?.states?.[id]) : null;
        if (!head) return null;
        // What it says of itself, read live.
        const read = (key) => this._hass.states[this._entityIds[key]]?.state;
        const type = read('brushhead_type');
        const wear = parseFloat(read('brushhead_wear'));
        return { ...head, type: type && type !== 'unknown' && type !== 'unavailable' ? type : null,
            wear: Number.isFinite(wear) ? wear : null };
    }

    _heads() {
        return knownHeads(this._daily?.heads?.list, this._currentHead());
    }

    /**
     * The head a session was brushed with, where the integration has not
     * fetched the session's own yet: the one the card saw on the handle as
     * it ended, or the one on it now if that was moments ago. undefined
     * where nothing is known.
     */
    _headSeenAt(at) {
        const slack = this.constructor.RECORD_CLOCK_SLACK_MS;
        let near = null;
        for (const seen of this._headsSeen || []) {
            const d = Math.abs(seen.at - at);
            if (d <= slack && (!near || d < Math.abs(near.at - at))) near = seen;
        }
        if (near) return near.serial;
        // A later session was watched since: the head on the handle is its.
        if ((this._headsSeen || []).some((seen) => seen.at > at)) return undefined;
        return Date.now() - at < this.constructor.HEAD_FETCH_MS ? this._currentHead()?.serial : undefined;
    }

    // How long after a session the head on the handle still stands for it.
    static HEAD_FETCH_MS = 5 * 60_000;

    /** Remember which head is on while the handle runs, session by session. */
    _noteHead(inUse) {
        const seen = this._headsSeen || (this._headsSeen = []);
        if (inUse) {
            if (!this._handleRan) seen.push({ at: 0, serial: undefined });
            if (seen.length > 5) seen.shift();
            const last = seen[seen.length - 1];
            last.at = Date.now();
            last.serial = this._currentHead()?.serial;
        }
        this._handleRan = inUse;
    }

    /**
     * Whose the session of this length that ended at `at` was: 'mine',
     * 'other' or 'open' (nobody known).
     */
    _ownerAt(at, duration, added = false) {
        const person = this._person();
        if (!person) return 'mine';
        const slack = this.constructor.RECORD_CLOCK_SLACK_MS;
        if (!this._headPerson()) return this._ownerByOrder(person, at, duration, slack, added);
        let near = null;
        for (const s of this._daily?.sessions || []) {
            const d = Math.abs(s.endedAt - at);
            // The length tells two sessions a minute apart from one another.
            if (d <= slack && sameDuration(s.duration, duration)
                && (!near || d < Math.abs(near.endedAt - at))) near = s;
        }
        return headOwner(near?.head !== undefined ? near.head : this._headSeenAt(at), this._heads(), person);
    }

    /**
     * The same by order. `added`: a session just reported, which the list may
     * not hold yet - without it the order would be counted one short.
     */
    _ownerByOrder(person, at, duration, slack, added) {
        if (!this._rule || !Number.isFinite(at)) return 'open';
        let list = this._mergedSessions();
        if (!list) return 'open';
        if (added) list = mergeSession(list, { duration, endedAt: at, source: 'device' }, slack, this._apart());
        let near = null;
        let gap = slack;
        for (const s of assignSessions(list, this._rule, Date.now(), false, this._parts())) {
            const d = Math.abs(s.endedAt - at);
            if (d <= gap && sameDuration(s.duration, duration)) { near = s; gap = d; }
        }
        return !near?.who ? 'open' : near.who === person ? 'mine' : 'other';
    }

    /**
     * The sessions to show, and those left out as somebody else's. On a card
     * for one person, a session nobody can be named for is shown too, marked
     * `unsure`.
     */
    _sessionLists() {
        const merged = this._mergedSessions();
        if (!merged) return null;
        // Where several people brush one after the other, a full run soon
        // after another is the next person, on everybody's card as well.
        const parts = this._parts();
        const fold = (list) => (!this._mergesTouchUps() ? list
            : this._rule?.mode === 'time' ? assignSessions(list, this._rule, Date.now(), true, parts).map(({ who, why, ...s }) => s)
                : foldTouchUps(list, undefined, this._rule ? PERSON_RUN_S : undefined, parts));
        const person = this._person();
        if (person && !this._headPerson()) {
            if (this._rule === undefined) return null;
            const all = assignSessions(merged, this._rule, Date.now(), this._mergesTouchUps(), parts);
            return {
                shown: all.filter((s) => !s.who || s.who === person)
                    .map((s) => (s.who ? s : { ...s, unsure: true })),
                others: all.filter((s) => s.who && s.who !== person),
            };
        }
        // Which head it was matters to touch-ups on every card.
        if (!person) return { shown: fold(merged), others: [] };
        const heads = this._heads();
        const shown = [];
        const others = [];
        for (const s of merged) {
            const head = s.head !== undefined ? s.head : this._headSeenAt(s.endedAt);
            const owner = headOwner(head, heads, person);
            if (owner === 'other') others.push(s);
            else shown.push({ ...s, head, ...(owner === 'open' ? { unsure: true } : {}) });
        }
        return { shown: fold(shown), others };
    }

    /** The parts of the day this card counts by. */
    _parts() {
        return dayParts(this.config);
    }

    /** How many sessions a day count towards. */
    _dailyGoal() {
        return Math.max(1, Number(this.config?.daily_sessions) || 2);
    }

    /** The parts of the day the person of this card does not use the brush in. */
    _partsOff() {
        const person = this._person();
        return person && !this._headPerson() ? partsOff(this._rule, person, this._parts()) : [];
    }

    _mergedSessions() {
        const base = this._daily?.sessions;
        if (!base) return null;
        // Touch-ups are folded in last, on what is shown only: the loaded
        // list and the latched session stay as they were, so a record of
        // either still finds its own run.
        if (!this._completed || !(this._completedAt > 0)) return base;
        this._settleReadingTime(base);
        return mergeSession(base, {
            duration: this._completedDuration,
            endedAt: this._completedAt,
            target: this._completedTarget || BRUSHING_DURATION,
            source: this._completedSource || 'live',
            pressureSeconds: this._completedPressure ?? null,
        }, this.constructor.RECORD_CLOCK_SLACK_MS, this._apart());
    }

    /** How sessions close in time are told apart where people take turns. */
    _apart() {
        return this._rule ? { nextPersonS: PERSON_RUN_S } : {};
    }

    /** The integration's list and the recorder's runs as one. */
    _joinAccounts(daily = this._daily) {
        if (!daily?.accounts) return;
        const { fromService, fromRecorder } = daily.accounts;
        daily.sessions = (fromRecorder || []).reduce((list, s) =>
            mergeSession(list, s, this.constructor.RECORD_CLOCK_SLACK_MS, { recorderRuns: true, ...this._apart() }),
            fromService);
    }

    /**
     * A session taken from a reading left standing is dated by when that
     * reading last changed - after a restart, the restart. That only says it
     * ended no later. Where the newest listed session ended before it and ran
     * just as long, it is that session: the latch takes its time, so it is
     * not shown twice, and the banner gives the right age.
     */
    _settleReadingTime(base) {
        if (this._completedSource !== 'reading' || !base?.length) return;
        const at = this._completedAt;
        const slack = this.constructor.RECORD_CLOCK_SLACK_MS;
        const before = base.filter((s) => s.endedAt <= at + slack);
        const newest = before[before.length - 1];
        if (!newest || before.length !== base.length) return;
        if (Math.abs(newest.duration - this._completedDuration) > 1) return;
        if (Math.abs(newest.endedAt - at) <= slack) return;
        this._completedAt = newest.endedAt;
    }

    /** Whether a run soon after another counts as part of it (merge_touch_ups). */
    _mergesTouchUps(config = this.config) {
        return config?.merge_touch_ups !== false;
    }

    /**
     * The latched session as the day views list it: with its touch-ups, if
     * it ended one. null where it stands alone, or without a list.
     */
    _latchedWithTouchUps(sessions, zones) {
        if (!sessions || !this._completed || !(this._completedAt > 0)) return null;
        const own = sessions.find((s) => s.parts?.length > 1 && this._isNearest(s, this._completedAt));
        return own ? this._recFor(own, zones) : null;
    }

    /** A duration with its touch-ups: "2:05 + 0:15" (the longest part and the rest). */
    _durationText(s) {
        const split = touchUpSplit(s);
        if (!split) return this._formatTime(s?.duration || 0);
        return `${this._formatTime(split.main)} + ${this._formatTime(split.rest)}`;
    }

    /** A small chevron: up = "opens", down = "closes" (the daily view's hints). */
    /**
     * Pick a session in the week or the day: the banner below changes to
     * it and its place is marked; the arrow in the banner opens it. A
     * second tap on the same one picks the newest again.
     */
    _pickSession(session) {
        this._giveDone = null;
        this._pick = this._isPicked(session) ? null : { at: session.endedAt, t: Date.now() };
        this.requestUpdate();
    }

    /** Every session of one day, from a tap on its weekday or its "+N". */
    _showDayAll(day) {
        this._legendOpen = false;
        this._dayAll = { day, t: Date.now() };
        this._pick = null;
        this.requestUpdate();
    }

    _closeDayAll() {
        this._legendOpen = false;
        this._dayAll = null;
        this._pick = null;
        // The history reaches back only as far as the view below still pages.
        this._weekReach = Math.min(0, this._weekPage || 0, this._weeksBack(-(this._dayPage || 0)));
        this.requestUpdate();
    }

    /** The week pages of history that reach a day `daysBack` days ago. */
    _weeksBack(daysBack) {
        return -Math.ceil(Math.max(0, daysBack - 6) / 7) || 0;
    }

    /** How many days before today `day` (a local midnight) is. */
    _daysBack(day) {
        return Math.round((startOfDay(Date.now()) - day) / 86_400_000);
    }

    /**
     * Page the day opened from the week a day at a time, as far as the week
     * pages and never past today. Paging keeps it open, and the page below
     * with it: it goes back to where it was opened from by itself.
     */
    _pageDayAll(delta) {
        this._legendOpen = false;
        if (!this._dayAll) return;
        const back = Math.max(0, Math.min(this.constructor.DAY_MAX_PAGES,
            this._daysBack(this._dayAll.day) - delta));
        const now = Date.now();
        this._dayAll = { day: this._shiftDay(startOfDay(now), -back), t: now };
        this._pick = null;
        this._weekReach = Math.min(this._weekReach || 0, this._weeksBack(back));
        if (this._weekPage) this._weekPagedAt = now;
        if (this._dayPage) this._dayPagedAt = now;
        this.requestUpdate();
    }

    /**
     * One day with all its sessions, in the order brushed: the week shows one
     * per part of the day and counts the rest as "+N". A day belongs to
     * its sessions as in the week - an evening past midnight to the day
     * before. Smaller rings where there are many.
     */
    _renderDayAll(hass, sessions, zones, readsPressure = false) {
        const day = this._dayAll.day;
        const list = (sessions || []).filter((s) => slotOf(sessionStart(s)).day === day)
            .sort((a, b) => sessionStart(a) - sessionStart(b));
        const own = list.filter((s) => !s.unsure);
        const total = own.reduce((sum, s) => sum + s.duration, 0);
        const back = t(hass, this._idleView() === 'week' ? 'week_back' : 'daily_back');
        const daysBack = this._daysBack(day);
        const coverage = this._daily?.coverage || -Infinity;
        const atLimit = daysBack >= this.constructor.DAY_MAX_PAGES || coverage > day;
        return html`<div class="daily-panel day-all">
            <div class="daily-head">${this._viewHead(
                html`<button class="week-arrow day-all-back" title="${back}" aria-label="${back}"
                    @click=${() => this._closeDayAll()}>${this._navIcon(
                        this._idleView() === 'week' ? NAV_ICONS.week : NAV_ICONS.today)}</button>`,
                html`<span class="week-title"><span class="view-title">${formatWeekday(hass, day)}, ${formatDayMonth(hass, day)}</span></span>`,
                own.length ? html`${t(hass, own.length === 1 ? 'day_all_count_one' : 'day_all_count').replace('{n}', own.length)} · ${this._formatTime(total)}`
                    : t(hass, 'day_all_count').replace('{n}', 0),
                html`<button class="week-arrow day-all-prev" ?disabled=${atLimit} aria-label="${t(hass, 'day_prev')}"
                        @click=${() => this._pageDayAll(-1)}>${this._pageIcon(CHEVRON_LEFT_PATH)}</button>
                    <button class="week-arrow day-all-next" ?disabled=${daysBack <= 0} aria-label="${t(hass, 'day_next')}"
                        @click=${() => this._pageDayAll(1)}>${this._pageIcon(CHEVRON_RIGHT_PATH)}</button>
                    ${this._legendButton(hass)}`)}
            </div>
            <div class="daily-rings ${list.length > 3 ? 'many' : ''}">${list.length ? list.map((s) => html`<button
                    class="${this._isPicked(s) ? 'daily-slot picked' : 'daily-slot'}"
                    @click=${() => this._pickSession(s)}>${this._dayRing(hass, s, zones)}<span
                    class="daily-when">${formatClock(hass, sessionStart(s))}</span></button>`)
                : html`<div class="daily-when">${t(hass, 'week_empty_range')}</div>`}</div>
            ${this._legendPanel(hass, readsPressure
                || list.some((s) => pressureVerdict(s, this._pressureShare()) !== null))}
        </div>`;
    }

    /** Whether the legend can be opened at all (show_legend). */
    _showsLegend(config = this.config) {
        return config?.show_legend !== false;
    }

    /**
     * The ⓘ at the right of a day or week heading: opens the legend. Where
     * the legend is off, an empty place as wide, so the heading stays
     * centred between it and the room on the left.
     */
    _legendButton(hass) {
        if (!this._showsLegend()) return '';
        const open = !!this._legendOpen;
        return html`<button class="week-arrow legend-btn ${open ? 'open' : ''}"
                aria-label="${t(hass, open ? 'legend_close' : 'legend_open')}" aria-expanded="${open}"
                title="${t(hass, 'legend_title')}" @click=${(e) => { e.stopPropagation(); this._toggleLegend(); }}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="${INFO_PATH}"/></svg></button>`;
    }

    /** A paging arrow, drawn like the legend's icon beside it. */
    _pageIcon(path) {
        return html`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>`;
    }

    /**
     * The heading of the week, the today view and the day: title and the
     * line under it on the left, the arrows and the legend's ⓘ on the right,
     * as a Home Assistant card heading has it.
     */
    _viewHead(lead, title, sub, buttons) {
        // The line under the title runs under the buttons too: it is the
        // longer of the two and breaks first on a narrow card.
        return html`<div class="week-nav">
            ${lead ? html`<span class="view-head-lead">${lead}</span>` : ''}
            <div class="view-head-text">${title}</div>
            <span class="view-head-actions">${buttons}</span>
            <div class="daily-sum">${sub}</div>
        </div>`;
    }

    /** "3 of 4 brushed", and how many of them were complete when not all were. */
    _countText(hass, key, sessions, goal, zones) {
        const n = sessions.length;
        const full = sessions.filter((s) => classifySession(s.duration, s.target, zones).full).length;
        return `${t(hass, key).replace('{n}', n).replace('{goal}', goal)}${full < n
            ? ` · ${t(hass, 'week_complete').replace('{n}', full)}` : ''}`;
    }

    _toggleLegend(open = !this._legendOpen) {
        this._legendOpen = open;
        clearTimeout(this._legendTimer);
        // Not left open on a wall display nobody is looking at.
        if (open) this._legendTimer = setTimeout(() => this._toggleLegend(false), 30000);
        this.requestUpdate();
        if (open) this.updateComplete.then(() => this.renderRoot?.querySelector('.legend-sheet')?.focus());
    }

    /**
     * The legend, over the view it explains: what its pills (`week`) or its
     * rings mean - only the signs that view shows - in full sentences where
     * a word is not enough. Laid over the view so nothing below moves; a tap beside it,
     * its ×, Escape or paging closes it. `marks`: the pressure frames too.
     */
    _legendPanel(hass, marks, week = false, empties = []) {
        if (!this._legendOpen || !this._showsLegend()) return '';
        const c = 2 * Math.PI * 7;
        const ring = (cls, frac = 1, frame = '') => svg`<svg class="key-ring ${cls}" viewBox="0 0 24 24" aria-hidden="true">
            ${frame ? svg`<circle cx="12" cy="12" r="10.6" class="key-ring-frame ${frame}"/>` : ''}
            <circle cx="12" cy="12" r="7" class="key-ring-track"/>
            <circle cx="12" cy="12" r="7" class="key-ring-arc" stroke-dasharray="${c}"
                stroke-dashoffset="${c * (1 - frac)}" transform="rotate(-90 12 12)"/></svg>`;
        const pill = (cls) => html`<span class="week-key-pill ${cls}"></span>`;
        const markPill = (kind) => html`<span class="week-key-stack"><span class="week-key-pill full"></span><span class="week-mark ${kind}"></span></span>`;
        // A place without a session, drawn as the day views draw it.
        const empty = (cls) => svg`<svg class="key-ring empty ${cls}" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="7" class="key-ring-track"/></svg>`;
        const row = (signs, text) => html`<li><span class="legend-signs">${signs}</span><span>${text}</span></li>`;
        return html`<div class="legend-backdrop" @click=${() => this._toggleLegend(false)}></div>
            <div class="legend-sheet" role="dialog" aria-label="${t(hass, 'legend_title')}" tabindex="-1"
                @keydown=${(e) => { if (e.key === 'Escape') { e.stopPropagation(); this._toggleLegend(false); } }}>
                <div class="legend-head"><span>${t(hass, 'legend_title')}</span>
                    <button class="legend-close" aria-label="${t(hass, 'legend_close')}"
                        @click=${() => this._toggleLegend(false)}>×</button></div>
                <div class="legend-sub">${t(hass, 'legend_status')}</div>
                <ul>
                    ${row(week ? pill('full') : ring('full'), t(hass, 'week_legend_full'))}
                    ${row(week ? pill('stopped') : ring('stopped', 0.55), t(hass, 'legend_stopped'))}
                    ${week ? row(pill('missed'), t(hass, 'week_legend_missed')) : ''}
                    ${week && isWeekCard(this.config) ? row(html`<span class="week-key-pill live"><svg class="week-brush" viewBox="0 0 24 24"
                        aria-hidden="true"><path d="${BRUSH_PATH}"/></svg></span>`, t(hass, 'week_place_live')) : ''}
                    ${!week && isTodayCard(this.config) ? row(ring('live', 0.35), t(hass, 'week_place_live')) : ''}
                    ${week ? row(pill('unknown'), t(hass, 'week_no_older')) : ''}
                    ${this._person() ? row(html`<span class="head-unsure-sign">?</span>`, t(hass, this._headPerson() ? 'legend_unsure' : 'order_legend')) : ''}
                    ${week && this._person() && !this._headPerson() && this._rule?.mode !== 'time' ? row(pill('tentative'), t(hass, 'order_legend_tentative')) : ''}
                    ${empties.map((state) => row(empty(state), t(hass, `week_place_${state}`)))}
                    ${!week && this._mergesTouchUps() ? row(html`<span class="legend-touchup">2:00<br>+ 0:30</span>`,
                        t(hass, 'legend_touchup')) : ''}
                </ul>
                ${marks ? html`<div class="legend-sub">${t(hass, 'chip_pressure')}</div>
                <ul>
                    ${row(week ? markPill('firm') : ring('full', 1, 'firm'), t(hass, 'week_legend_firm'))}
                    ${row(week ? markPill('high') : ring('full', 1, 'high'), t(hass, 'week_legend_high'))}
                </ul>` : ''}
                <div class="legend-tip">${t(hass, 'legend_tap')}</div>
            </div>`;
    }

    _isPicked(session) {
        return !!this._pick && !!session && this._isNearest(session, this._pick.at);
    }

    /**
     * Whether `session` is the one meant by a moment `at`: within the slack,
     * and the nearest of the day's sessions to it - two runs a minute apart
     * are both within the slack, and only one of them was picked or latched.
     */
    _isNearest(session, at) {
        const slack = this.constructor.RECORD_CLOCK_SLACK_MS;
        if (Math.abs(session.endedAt - at) > slack) return false;
        let best = null;
        let gap = Infinity;
        // Somebody else's too: a session next to theirs is not theirs.
        const lists = this._sessionLists();
        for (const s of lists ? [...lists.shown, ...lists.others] : []) {
            const d = Math.abs(s.endedAt - at);
            if (d <= slack && d < gap) { best = s; gap = d; }
        }
        return !best || best.endedAt === session.endedAt;
    }

    /** The arrow that opens a session: the one way into its detail. */
    _openButton(hass, session) {
        // The week or today card while brushing: the teeth are not free to show it.
        if (this._liveSince) return '';
        return html`<button class="done-open" title="${t(hass, 'daily_open')}"
                aria-label="${t(hass, 'daily_open')}"
                @click=${(e) => { e.stopPropagation(); this._openDailySession(session); }}>${this._navIcon(NAV_ICONS.open)}</button>`;
    }

    // --- Giving a session to somebody by hand ---

    /** Whether this session can be: the integration keeps it, and there are people to choose from. */
    _canGive(session) {
        return !!this._person() && !this._headPerson() && !!this._rule && !this._liveSince
            && !!this._hass?.services?.[this._entityIds?.integration]?.assign_session
            && sessionUids(session).length > 0;
    }

    /** The person in the banner: whose session it was, to put right. Lit where nobody knows. */
    _giveButton(hass, session) {
        if (!this._canGive(session)) return '';
        const label = t(hass, 'give_title');
        const open = this._givingTo(session);
        return html`<button class="done-open done-give ${session.unsure || open ? 'lit' : ''}" title="${label}" aria-label="${label}"
                aria-expanded="${open}" @click=${(ev) => { ev.stopPropagation(); this._toggleGive(session, ev); }}><svg class="daily-nav"
                viewBox="0 0 24 24" aria-hidden="true"><path d="${PERSON_PATH}"/></svg></button>`;
    }

    /** Whether the list is open for this very session: the banner may have moved on to another. */
    _givingTo(session) {
        return !!this._give && sessionUids(session).join() === this._give.uids.join();
    }

    _toggleGive(session, ev) {
        if (this._givingTo(session)) {
            this._closeGive(ev);
            return;
        }
        this._closeGive();
        // The names as of now: whatever the banner says later, this session is meant.
        this._give = { uids: sessionUids(session), t: Date.now(), error: false, saving: false };
        this._giveDone = null;
        this._giveAway = (e) => {
            const path = e.composedPath();
            const inList = path.includes(this) && path.some((n) => n.classList?.contains('give-list') || n.classList?.contains('done-give'));
            if (e.type === 'keydown' ? e.key === 'Escape' : !inList) {
                this._closeGive(e.type === 'keydown' ? { detail: 0 } : undefined);
            }
        };
        // Before anything in the card handles the click and keeps it to itself.
        window.addEventListener('click', this._giveAway, true);
        window.addEventListener('keydown', this._giveAway);
        this.requestUpdate();
        if (ev?.detail === 0) this._focusAfter('.give-list button');
    }

    _closeGive(ev) {
        if (!this._give) return;
        this._give = null;
        window.removeEventListener('click', this._giveAway, true);
        window.removeEventListener('keydown', this._giveAway);
        this._giveAway = null;
        this.requestUpdate();
        if (ev?.detail === 0) this._focusAfter('.done-give');
    }

    _focusAfter(selector) {
        this.updateComplete?.then(() => this.renderRoot?.querySelector(selector)?.focus({ preventScroll: true }));
    }

    /** The people to choose from, over the view above the banner. */
    _giveList(hass, session) {
        if (!this._give || !this._givingTo(session) || !this._canGive(session)) return '';
        const { saving, error } = this._give;
        const people = [...new Set([...this._rule.order, this._person(), ...(session.person ? [session.person] : [])])];
        const now = session.unsure ? null : session.who;
        const how = t(hass, this._rule.mode === 'time' ? 'order_by_time' : 'order_by_order');
        const row = (person, path, name, note) => html`<button class="give-row ${person && person === now ? 'on' : ''}"
                aria-pressed="${person ? person === now : !session.person}" ?disabled=${saving} @click=${(ev) => this._giveSession(person, session, ev)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>
            <span class="give-name">${name}${note ? html` <span class="give-note">${note}</span>` : ''}</span>
            ${person && person === now ? html`<svg class="give-check" viewBox="0 0 24 24" aria-hidden="true"><path d="${CHECK_PATH}"/></svg>` : ''}</button>`;
        return html`<div class="give-list" role="group" aria-label="${t(hass, 'give_title')}">
            ${people.map((p) => row(p, PERSON_PATH, this._personName(hass, p),
                p === now ? t(hass, session.person ? 'give_by_hand' : 'give_estimated') : ''))}
            ${row(null, AUTO_PATH, t(hass, 'give_auto'), how.charAt(0).toLocaleLowerCase(hass.language) + how.slice(1))}
            ${error ? html`<div class="give-error" role="alert">${t(hass, 'heads_failed')}</div>` : ''}
        </div>`;
    }

    /** Give the session to `person`; null leaves it to the rule again. */
    async _giveSession(person, session, ev) {
        const give = this._give;
        if (!give || give.saving) return;
        const before = session.person ?? null;
        if (person === before) {
            this._closeGive(ev);
            return;
        }
        give.saving = true;
        give.error = false;
        this.requestUpdate();
        const saved = await this._sendPerson(give.uids, person);
        give.saving = false;
        give.error = !saved;
        if (saved) {
            // Off this card now: the one place left to take it back from here.
            const gone = person && person !== this._person();
            this._giveDone = gone ? { uids: give.uids, before, person, t: Date.now() } : null;
            if (gone) this._pick = null;
            if (this._give === give) this._closeGive(gone ? undefined : ev);
        }
        this.requestUpdate();
    }

    async _undoGive() {
        const done = this._giveDone;
        if (!done || done.saving) return;
        done.saving = true;
        if (await this._sendPerson(done.uids, done.before)) this._giveDone = null;
        else Object.assign(done, { saving: false, error: true, t: Date.now() });
        this.requestUpdate();
    }

    async _sendPerson(uids, person) {
        const ids = this._entityIds;
        const daily = this._daily;
        let saved = true;
        try {
            for (const uid of uids) {
                await this._hass.callWS({
                    type: 'call_service', domain: ids.integration, service: 'assign_session',
                    service_data: { entity_id: ids.session_history || ids.duration, session_uid: uid,
                        ...(person ? { person } : {}) },
                });
                // Shown at once; the integration's own answer follows.
                for (const list of [daily?.sessions, daily?.accounts?.fromService]) {
                    for (const s of list || []) {
                        if (s.uid !== uid) continue;
                        if (person) s.person = person;
                        else delete s.person;
                    }
                }
            }
        } catch (e) {
            console.warn('toothbrush-card: assign_session failed', e);
            saved = false;
        }
        if (daily) daily.mark = '';
        return saved;
    }

    /** The picture of where a banner button leads. */
    _navIcon(path, title = '') {
        return html`<svg class="daily-nav" viewBox="0 0 24 24" aria-hidden="true">${
            title ? svg`<title>${title}</title>` : ''}<path d="${path}"/></svg>`;
    }

    _chevron(up) {
        return html`<svg class="daily-chevron" viewBox="0 0 24 24" aria-hidden="true">
            <path d="${up ? 'M6 15l6-6 6 6' : 'M6 9l6 6 6-6'}"/></svg>`;
    }

    /** Open a session from the daily view; closes by itself after a while. */
    _openDailySession(session) {
        this._dailyOpen = { session, until: Date.now() + this.constructor.DAILY_OPEN_MS };
        this.requestUpdate();
    }

    /** Back to the daily view: close an opened session, or put the recap away. */
    _closeDailySession() {
        if (this._dailyOpen) {
            this._dailyOpen = null;
        } else if (this._completed) {
            this._dailyClosedFor = this._completedAt;
        }
        this.requestUpdate();
    }

    async _maybeLoadDailyHistory(hass, config, entityIds, routineFromEntity) {
        const daily = this._daily;
        const today = startOfDay(Date.now());
        // A session the integration added later - read back from the handle
        // after it was out of reach - shows here, not as a live session.
        // And every session the card watched end: the list it merges in
        // holds only the newest, so an earlier one watched on the same page
        // would drop out of the day unless the list is loaded again.
        // Paging back in the week reaches further: the list is loaded from
        // the oldest page visited, and kept that wide while the card lives.
        // The streak reaches further back than the week shows.
        const streakReach = this._idleView(config) === 'week' && this._streakMin(config) > 0
            ? -this.constructor.STREAK_PAGES : 0;
        const reach = Math.min(0, this._weekReach || 0, streakReach);
        // The history's count and how many of it have no start: sessions
        // dated afterwards (a clock basis given later) change the second
        // without the first.
        const historyState = entityIds.session_history
            ? hass.states[entityIds.session_history] : null;
        // An integration whose sessions come from long-term statistics has no
        // history count to watch: its record says a session was added, also
        // where the recap does not take it up (turned off, too short, too old).
        const recordState = SESSION_STATISTICS[entityIds.integration] && entityIds.last_session
            ? hass.states[entityIds.last_session]?.state ?? '' : '';
        // updated_at: a session corrected in place (start, duration) leaves
        // the count as it was; where the integration stamps the change, the
        // week follows it too.
        const mark = `${historyState?.state ?? ''}/${historyState?.attributes?.undated ?? ''}`
            + `/${historyState?.attributes?.updated_at ?? ''}`
            // Heads fetched, or assigned to somebody, since.
            + `/${headsMark(historyState?.attributes)}`
            + `/${historyState?.attributes?.brushheads_updated ?? ''}`
            + `|${this._completedAt || 0}|${reach}|${recordState}`;
        if (daily.state === 'pending') return;
        if (daily.state === 'done' && daily.day === today && daily.mark === mark) return;
        if (Date.now() < daily.retryAt) return;
        const [sessionEntity] = this._sessionEntities(entityIds);
        if (!sessionEntity) return;
        daily.state = 'pending';
        const forDevice = config.device_id;
        const week = this._idleView(config) === 'week';
        // The week: the seven days of the page reached. Today: the same
        // days the day paging reaches (it widens the reach a week at a time),
        // and one more - for the last session of the day before in the line
        // shown before anybody has brushed. Only yesterday and today would
        // stop paging back at the day before yesterday.
        const start = new Date(pageDays(today, reach)[0]);
        if (!week) start.setDate(start.getDate() - 1);
        const end = new Date(nextDay(today));

        // The integration filters by start, the card files by end: an hour
        // earlier keeps a session that ran over the first midnight.
        const fromService = await this._sessionsFromService(hass, entityIds,
            new Date(start.getTime() - 3600000), end);
        if (this._daily !== daily || this.config?.device_id !== forDevice) return;
        const noLiveState = SUPPORTED_INTEGRATIONS[entityIds.integration]?.live === false;
        // A handle with no live state has nothing in the recorder to fall
        // back on, so a list its integration offers but did not hand over
        // this time is asked for again rather than left at the teeth.
        const service = SESSION_SERVICES[entityIds.integration];
        const hasService = !!service && !!hass.services?.[entityIds.integration]?.[service];
        // The same for long-term statistics that did not answer (a dropped
        // connection, an address not known yet).
        if (noLiveState && !fromService
                && (hasService || SESSION_STATISTICS[entityIds.integration])) {
            daily.state = null;
            daily.retryAt = Date.now() + 30000;
            return;
        }

        // The recorder too, also beside the integration's list: right after
        // an update that list may not reach back far yet, and sessions it
        // could not date are not in it. What both have counts once.
        const pressureEntity = entityIds.pressure_state || entityIds.pressure;
        // Except for a handle with no live state (`live: false`): its duration
        // reading is the last session's, standing until the next one, with no
        // zero in between to split two sessions at. Its own list is all there
        // is; without one the teeth stay.
        let resp = null;
        try {
            resp = noLiveState ? null : await hass.callWS({
                type: 'history/history_during_period',
                start_time: start.toISOString(),
                end_time: new Date().toISOString(),
                entity_ids: [...this._sessionEntities(entityIds), entityIds.routine_length,
                    entityIds.routine_length_number,
                    pressureEntity].filter(Boolean),
                minimal_response: true,
                no_attributes: true,
                significant_changes_only: false,
            });
        } catch (e) {
            console.warn('toothbrush-card: daily history query failed', e);
            if (!fromService) {
                if (this._daily === daily) {
                    daily.state = null;
                    daily.retryAt = Date.now() + 30000;
                }
                return;
            }
        }
        // A device switch or a config change while the query ran replaced
        // the state object; this result belongs to neither.
        if (this._daily !== daily || this.config?.device_id !== forDevice) return;
        const rows = resp?.[sessionEntity];
        const routineRows = entityIds.routine_length
            ? resp?.[entityIds.routine_length] || [] : [];
        const routineNumberRows = entityIds.routine_length_number
            ? resp?.[entityIds.routine_length_number] || [] : [];
        // The line names the reason a session was judged too hard, so the
        // day needs the pressure as much as the week does.
        const pressureRows = pressureEntity ? resp?.[pressureEntity] || [] : null;
        // Same order as the recap: configured, then what history says was in
        // force at the time, then today's reading, then the default.
        // Nor the run still going, which reads as one that has just ended.
        const running = (s) => this._liveSince > 0 && s.endedAt > this._liveSince + 5000;
        const fromRecorder = Array.isArray(rows) && rows.length
            ? this._sessionsFromRows(hass, entityIds, resp, start.getTime()).filter((s) => !running(s)).map((s) => ({
                ...s,
                source: 'history',
                target: Number(config.routine_length)
                    || routineAt(routineRows, s.endedAt, entityIds.routine_length_minutes)
                    || routineAt(routineNumberRows, s.endedAt, true)
                    || Math.round(routineFromEntity)
                    || BRUSHING_DURATION,
                ...(pressureRows ? {
                    pressureSeconds: pressureSecondsFromHistory(pressureRows,
                        s.endedAt - s.duration * 1000, s.endedAt),
                } : {}),
            }))
            : null;
        daily.day = today;
        daily.mark = mark;
        daily.state = 'done';
        // How far back the data answers. The recorder's first row is stamped
        // at the window's start while it keeps that far back, and at its
        // oldest kept row when it does not (purge_keep_days, 10 by default).
        // The integration's list reaches as far as its oldest session.
        const covered = [];
        if (Array.isArray(rows) && rows.length) {
            const first = rowTimeMs(rows[0]);
            covered.push(first !== null && first > start.getTime() + 1000 ? first : start.getTime());
        }
        const answered = fromService?.answered
            ?? (fromService?.length ? { count: fromService.length,
                oldest: Math.min(...fromService.map((s) => sessionStart(s))) } : null);
        if (answered && answered.count) {
            // The handle answers for the window it was asked about. Where it
            // holds more sessions than it returned, it has older ones too and
            // covers the whole window; otherwise its first session is where
            // its memory begins. Counted before the runs under ten seconds
            // were dropped: the handle's total includes them.
            const total = Number(entityIds.session_history
                ? hass.states[entityIds.session_history]?.state : NaN);
            covered.push(Number.isFinite(total) && total > answered.count
                ? start.getTime()
                : answered.oldest);
        }
        daily.from = start.getTime();
        // Neither says anything: no place can be called missed.
        daily.coverage = covered.length ? Math.min(...covered) : Date.now();
        daily.heads = fromService?.heads ?? null;
        if (fromService) {
            daily.source = 'service';
            daily.accounts = { fromService, fromRecorder };
            this._joinAccounts(daily);
        } else {
            daily.source = 'recorder';
            daily.accounts = null;
            // No rows at all: the duration entity is not recorded (excluded
            // from the recorder, or brand new). That is "no data", not "no
            // sessions" - the card keeps its teeth rather than claiming
            // nobody brushed.
            daily.sessions = fromRecorder;
        }
        if (usesOrder(entityIds)) noteSessions(forDevice, daily.sessions, start.getTime());
        this.requestUpdate();
    }

    /**
     * The sessions an integration keeps itself, where it answers for them -
     * complete even for the days the brush was out of reach, which the
     * recorder never saw. null when it does not, or not for this brush, and
     * the recorder has to do. Asked through the socket rather than as a
     * service call so that an integration too old for the question raises
     * no error on screen.
     */
    async _sessionsFromService(hass, entityIds, start, end) {
        const domain = entityIds.integration;
        const service = SESSION_SERVICES[domain];
        if (!service || !hass.services?.[domain]?.[service]) {
            return this._sessionsFromStatistics(hass, entityIds, start, end);
        }
        try {
            const result = await hass.callWS({
                type: 'call_service',
                domain,
                service,
                service_data: {
                    entity_id: entityIds.session_history || entityIds.duration,
                    start: start.toISOString(),
                    end: end.toISOString(),
                },
                return_response: true,
            });
            return sessionsFromService(result?.response);
        } catch (e) {
            console.debug('toothbrush-card: get_sessions not answered, using history', e);
            return null;
        }
    }

    /**
     * The sessions an integration filed as long-term statistics
     * (SESSION_STATISTICS), for one with no session service. null when it
     * files none, the handle's address is unknown, or the query fails.
     */
    async _sessionsFromStatistics(hass, entityIds, start, end) {
        const domain = entityIds.integration;
        const spec = SESSION_STATISTICS[domain];
        if (!spec) return null;
        const device = hass.devices?.[this.config?.device_id];
        const mac = (device?.identifiers || []).find((i) => i?.[0] === domain)?.[1]
            ?? (entityIds.mac_address ? hass.states[entityIds.mac_address]?.state : null);
        const slug = statisticSlug(mac);
        if (!slug) return null;
        const statisticId = spec.duration(slug);
        const record = entityIds.last_session ? hass.states[entityIds.last_session] : null;
        const exact = record ? {
            stamp: Date.parse(record.state),
            duration: entityIds.last_session_duration
                ? durationSeconds(hass.states[entityIds.last_session_duration]) : NaN,
        } : null;
        try {
            const result = await hass.callWS({
                type: 'recorder/statistics_during_period',
                start_time: start.toISOString(),
                end_time: end.toISOString(),
                statistic_ids: [statisticId],
                period: 'hour',
                types: ['state', 'mean'],
            });
            // No rows yet is an answer too: nothing brushed in this time.
            return sessionsFromStatistics({ [statisticId]: [], ...result }, statisticId,
                { exact, stampedAt: spec.stampedAt });
        } catch (e) {
            console.debug('toothbrush-card: statistics not answered', e);
            return null;
        }
    }

    /**
     * Seconds the brush had been running when its switch came on. Playbrush is
     * found a few seconds into the brushing; the integration works out when it
     * began and counts from there in the time of the day, which the card reads
     * against what stood there before. That also holds the part before a
     * dropped connection. 0 where the card did not see what stood there.
     */
    _switchLead(hass, entityIds, active) {
        const today = hass.states[entityIds.brushed_today];
        const before = this._todayBefore;
        if (!active || !today || before?.id !== entityIds.brushed_today) return 0;
        const on = Date.parse(hass.states[entityIds.brushing_switch]?.last_changed);
        const since = Math.max(0, Date.parse(today.last_updated) - on) / 1000;
        // It starts over at midnight, but says so only with the next run.
        const base = startOfDay(before.at) === startOfDay(on) ? before.seconds : 0;
        const lead = durationSeconds(today) - base - since;
        // More than this is a brushing the card slept through.
        const lastRun = hass.states[entityIds.last_session_duration];
        const max = this.constructor.SWITCH_LEAD_MAX_S;
        const dropped = on - Date.parse(lastRun?.last_changed)
            <= (SUPPORTED_INTEGRATIONS[entityIds.integration].switchGap + max) * 1000;
        return lead > 0 && lead <= max + (dropped ? durationSeconds(lastRun) || 0 : 0) ? lead : 0;
    }

    // As far back as the integration dates a start.
    static SWITCH_LEAD_MAX_S = 46;

    /** The time of the day as it stood before the next brushing. */
    _noteTodayBefore(hass, entityIds) {
        const today = hass.states[entityIds.brushed_today];
        if (!today) return;
        const known = this._todayBefore?.id === entityIds.brushed_today;
        // A run within this time still belongs to the one before, as the
        // integration counts it. And a figure just written can be the next
        // run's already, a moment ahead of its switch.
        const quiet = known ? SUPPORTED_INTEGRATIONS[entityIds.integration].switchGap * 1000 : 2000;
        if (Date.now() - Date.parse(today.last_updated) > quiet) {
            this._todayBefore = { id: entityIds.brushed_today, seconds: durationSeconds(today),
                at: Date.parse(today.last_updated) };
        }
    }

    /** The entities whose history holds the sessions. */
    _sessionEntities(entityIds) {
        return entityIds.duration ? [entityIds.duration]
            : entityIds.brushing_switch ? [entityIds.brushing_switch, entityIds.last_session_duration].filter(Boolean) : [];
    }

    /** The sessions in an answer for those entities. */
    _sessionsFromRows(hass, entityIds, resp, windowStart) {
        if (entityIds.duration) {
            return sessionsFromHistory(resp?.[entityIds.duration], MIN_RECAP_SECONDS, windowStart);
        }
        // History keeps the value in the unit the entity is shown in.
        const own = entityIds.last_session_duration;
        const unit = own ? durationSeconds({ ...hass.states[own], state: '1' }) : NaN;
        return sessionsFromSwitch(resp?.[entityIds.brushing_switch], MIN_RECAP_SECONDS, {
            windowStart,
            gapS: SUPPORTED_INTEGRATIONS[entityIds.integration].switchGap,
            durationAt: own ? (at) => readingAt(resp?.[own], at) * (unit || 1) : null,
        });
    }

    _lastSessionFromHistory(rows, minDuration) {
        // The newest session ("mountain") that reached minDuration - shorter
        // blips are skipped, so a button fumble after a real session doesn't
        // hide the recap. The parsing lives in daily-history.js, shared with
        // the daily view.
        const sessions = sessionsFromHistory(rows, minDuration);
        return sessions.length ? sessions[sessions.length - 1] : null;
    }

    _routineAtFromHistory(rows, endedAt, minutes) {
        // The routine length in force when that session ended; 0 = unknown.
        return routineAt(rows, endedAt, minutes);
    }

    connectedCallback() {
        super.connectedCallback();
        if (!this._interval) {
            this._interval = setInterval(() => this.requestUpdate(), 1000);
        }
    }

    disconnectedCallback() {
        super.disconnectedCallback();
        this._unwatchRule();
        clearTimeout(this._legendTimer);
        this._legendOpen = false;
        this._closeTile();
        this._closeGive();
        if (this._interval) {
            clearInterval(this._interval);
            this._interval = null;
        }
    }

    setConfig(config) {
        if (!config.device_id) {
            throw new Error('Please enter the device id');
        }
        // Another person's card holds another session, like another device's.
        const deviceChanged = this.config?.device_id !== config.device_id
            || this.config?.person !== config.person;
        const idleViewChanged = !this.config || this._idleView(this.config) !== this._idleView(config);
        this.config = config;
        if (deviceChanged || !isTile(config)) this._closeTile();
        if (deviceChanged || idleViewChanged) this._resetDailyHistory();
        if (deviceChanged) {
            this._unwatchRule();
            this._closeGive();
            this._giveDone = null;
            // Remap entities and drop the previous device's session state so a
            // held recap from device A never renders for device B; then adopt
            // device B's own persisted hold, if any.
            this._entityIds = null;
            this._historyRecapState = null;
            this._historyRecapRetryAt = 0;
            this._headsSeen = [];
            this._handleRan = false;
            this._beforeSession = null;
            this._headsOpen = false;
            this._reset = null;
            this._resetting = null;
            this._headUndo = null;
            this._applySessionState({
                ...initialSessionState(),
                holdDismissed: this._loadDismissed(config.device_id),
            });
            this._dismissedAt = this._loadDismissedAt(config.device_id);
        }
        if (this._hass && !this._entityIds) {
            this._entityIds = this._findAndMapEntitiesInConfig(this._hass, config.device_id);
        }
    }

    getCardSize() {
        return this._tileShown() ? 1 : isWeekCard(this.config) ? 2 + this._parts().length
            : isHistoryCard(this.config) ? 4 : 5;
    }

    getGridOptions() {
        if (!isTile(this.config)) return { columns: 12, min_columns: 6 };
        return { columns: this._tileOpen ? 12 : 6, min_columns: 6, rows: 'auto' };
    }

    // ---- The tile (view: tile) ----

    /** The tile is on screen, not the full card it opens into. */
    _tileShown(config = this.config) {
        return isTile(config) && !this._tileOpen;
    }

    /** Open the tile into the full card, in its place. */
    _openTile(ev) {
        // A height fixed in the dashboard leaves the full card no room: it
        // would run over the cards below.
        if (typeof this.config?.grid_options?.rows === 'number') {
            this._showMoreInfo();
            return;
        }
        this._tileOpen = true;
        this._outside = (click) => { if (isOutside(this, click)) this._closeTile(); };
        window.addEventListener('click', this._outside);
        this._tileResized(ev, '.tile-close');
    }

    /** Back to the tile, with everything opened in the full card put away. */
    _closeTile(ev) {
        if (!this._tileOpen) return;
        this._tileOpen = false;
        window.removeEventListener('click', this._outside);
        this._outside = null;
        this._dailyOpen = null;
        this._dayAll = null;
        this._pick = null;
        this._closeGive();
        this._giveDone = null;
        this._legendOpen = false;
        this._headsOpen = false;
        this._reset = null;
        this._weekPage = 0;
        this._dayPage = 0;
        this._tileResized(ev, '.tile');
    }

    _tileResized(ev, focus) {
        this.requestUpdate();
        // Only a sections view asks for the new width, and only when told.
        // Others would build their columns anew and move the card.
        if (this.layout === 'grid' && this.isConnected) {
            this.dispatchEvent(new CustomEvent('card-updated', { bubbles: true, composed: true }));
        }
        // From the keyboard the focus goes along: what had it is gone.
        if (ev?.detail === 0) {
            this.updateComplete.then(() => this.renderRoot?.querySelector(focus)?.focus({ preventScroll: true }));
        }
    }

    _tileCloseButton(hass) {
        return this._tileOpen ? html`<button class="tile-close" title="${t(hass, 'tile_collapse')}"
            aria-label="${t(hass, 'tile_collapse')}" @click=${(ev) => this._closeTile(ev)}>${this._chevron(true)}</button>` : '';
    }

    /** When the handle was last heard from, or NaN while it is connected. */
    _seenAt(hass, entityIds, connected) {
        if (connected) return NaN;
        const at = (value) => Date.parse(value ?? '');
        const own = [at(hass.states[entityIds.last_sync]?.state),
            at(hass.states[entityIds.ble_connected]?.last_changed)].filter(Number.isFinite);
        return own.length ? Math.max(...own) : at(hass.states[entityIds.base_entity]?.last_updated);
    }

    /** Today's places as small pills, as in the week view: up to four of them. */
    _tilePills(hass, today, goal, done, zones) {
        const pill = (state, session = null, part = '') => {
            const v = session && classifySession(session.duration, session.target, zones);
            const label = [part && t(hass, part), v ? this._durationText(session)
                : t(hass, state === 'off' ? 'order_off' : `week_place_${state}`)].filter(Boolean).join(': ')
                + (session?.tentative ? ` · ${t(hass, 'order_tentative')}` : '');
            return html`<span class="week-place ${state}" role="img" title="${label}" aria-label="${label}"><span
                class="week-pill ${v && !v.full ? 'stopped' : ''} ${session?.tentative ? 'tentative' : ''}">${state === 'unsure' ? html`<span class="week-unsure">?</span>`
                    : !v ? '' : html`<span class="week-fill ${v.full ? 'full' : 'stopped'}"
                        style="width: ${(Math.min(1, session.duration / v.target) * 100).toFixed(1)}%"></span>${v.full
                        ? html`<svg class="week-sign" viewBox="0 0 24 24" aria-hidden="true"><path d="${CHECK_PATH}"/></svg>`
                        : html`<span class="week-sign minus"></span>`}`}</span></span>`;
        };
        if (today) {
            return this._parts().map(({ part }) => pill(today[part].state,
                today[part].state === 'done' ? today[part].session : null, `week_${part}`));
        }
        return goal > 4 ? [] : Array.from({ length: goal }, (_, i) => (done[i] ? pill('done', done[i]) : pill('open')));
    }

    /** The one-row tile. `value` is the time on the right, `segments` the bar under it. */
    _renderTile(hass, { name, tone = '', line, warn = false, link = null, face = null, score = null,
        value = '', segments = null, battery = null, pills = [] }) {
        const open = (ev) => this._openTile(ev);
        return html`<ha-card class="tile-card ${this._accentStyle() === 'header' ? 'tinted' : ''}" style="${this._cardStyle()}">
            <div class="tile ${segments ? 'with-bar' : ''} ${tone}" role="button" tabindex="0" title="${t(hass, 'tile_expand')}"
                 @click=${open} @keydown=${pressKey}>
                <div class="header-accent ${tone} ${this._accentStyle() === 'icon' ? 'ringed' : ''}">${face
                    ? html`<svg class="tile-face" viewBox="0 0 24 24" aria-hidden="true"><path d="${face.path}"/></svg>`
                    : html`<ha-icon icon="${score ? score.icon : 'mdi:toothbrush-electric'}"></ha-icon>`}${this._linkBadges(link)}</div>
                <div class="tile-text">
                    <div class="tile-name">${name}</div>
                    <div class="tile-line ${warn ? 'warn' : ''}">${line}</div>
                </div>
                ${value ? html`<div class="tile-time">${value}</div>` : ''}
                ${battery ? html`<div class="tile-battery"><ha-icon icon="${battery.icon}"></ha-icon>${battery.text}</div>` : ''}
                ${pills.length ? html`<div class="tile-pills">${pills}</div>` : ''}
                <ha-icon class="tile-chevron" icon="mdi:chevron-down"></ha-icon>
                ${segments ? html`<div class="tile-bar">${segments.map((s) => html`<i style="flex-grow: ${s.seconds}"><b
                    style="width: ${s.pct}%"></b></i>`)}</div>` : ''}
            </div>
        </ha-card>`;
    }

    /**
     * Inline style for the <ha-card>, exposing the accent color plus the
     * optional tooth/active/done color overrides (issue #6). Colors left
     * unset fall back to the CSS defaults; an accent left unset follows the
     * handle's own ring colour where the device reports one.
     */
    _cardStyle() {
        const c = this.config || {};
        const accent = resolveAccentColor(c, this._hass, this._entityIds);
        let style = `--accent-color: ${accent}`;
        if (c.tooth_color) style += `; --tb-tooth-color: ${c.tooth_color}`;
        // A color of the user's own pulses at full strength, not at the pale
        // range that suits the theme's primary color.
        if (c.active_color) style += `; --tb-active-color: ${c.active_color}; --tb-pulse-from: 0.6; --tb-pulse-to: 1`;
        if (c.done_color) style += `; --tb-done-color: ${c.done_color}`;
        // Visual-area scale (issue #8): ring, timer, status, corner markers
        // and progress bar. Header and chips keep their size.
        const scale = Number(c.scale);
        if (Number.isFinite(scale) && scale > 0 && scale !== 1) {
            style += `; --tb-scale: ${Math.min(2, Math.max(0.8, scale))}`;
        }
        return style;
    }

    /** Where the accent color shows: 'header', 'icon', or '' without one. */
    _accentStyle() {
        if (resolveAccentColor(this.config, this._hass, this._entityIds) === DEFAULT_ACCENT_COLOR) return '';
        return this.config?.accent_style === 'icon' ? 'icon' : 'header';
    }

    /**
     * Render a tile-style header with a tinted circular icon, title, and state line.
     * The icon switches to primary while brushing and error on high pressure. An
     * accent or handle light-ring color tints the header, or rings the icon with
     * `accent_style: icon`.
     */
    _headerTile({ title, sub, brand = '' }, state, tone = '', link = null) {
        const open = () => this._showMoreInfo();
        return html`<div class="header-title" role="button" tabindex="0" @click=${open} @keydown=${pressKey}>
            <div class="header-accent ${tone} ${this._accentStyle() === 'icon' ? 'ringed' : ''}"><ha-icon icon="mdi:toothbrush-electric"></ha-icon>${this._linkBadges(link)}</div>
            <div class="header-text">
                <h2 title="${[title, sub].filter(Boolean).join(' ')}"><span>${title}</span>${sub ? html`${
                    title === brand ? ' ' : ' · '}<span class="header-sub">${sub}</span>` : ''}</h2>
                ${state ? html`<span class="header-state">${state}</span>` : ''}
            </div>
        </div>`;
    }

    /** The two badges on the toothbrush icon, in the header as on the tile. */
    _linkBadges(link) {
        const badge = (cls, text, path) => html`
                <span class="link-badge ${cls}" role="img" title="${text}" aria-label="${text}"><svg
                    viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg></span>`;
        return link ? html`${badge(`${link.kind}${link.linking ? ' linking' : ''}`, link.text, LINK_ICONS[link.linking ? 'on' : link.kind])}${link.path
            ? badge(`path ${link.path.on ? 'on' : 'off'}`, link.path.text, PATH_ICONS[link.path.icon]) : ''}` : '';
    }

    /**
     * How the card hears from the handle, for the two badges on the header
     * icon: `kind` and `text` for the handle itself, and `path` for the bridge,
     * gateway or charging station it is reached through, if there is one.
     * None of it is a warning: a sleeping handle and a bridge that is switched
     * off are normal for most of the day.
     */
    _link(hass, entityIds, { bluetooth, charger = '', connected, near = false, reading, live }) {
        // philips_sonicare_ble only creates these where the handle is reached
        // through one.
        const via = (id, name) => {
            const on = hass.states[id]?.state === 'on';
            return { icon: on ? name : `${name}_off`, on,
                text: t(hass, `conn_${name}_${!on ? 'offline' : live ? 'active' : 'online'}`) };
        };
        return {
            kind: !connected ? 'off' : near ? 'near' : reading ? 'reading' : 'on',
            text: t(hass, bluetooth),
            path: entityIds.esp_bridge_alive ? via(entityIds.esp_bridge_alive, 'bridge')
                : entityIds.gateway_online ? via(entityIds.gateway_online, 'gateway')
                : charger ? { icon: 'charger', on: true, text: t(hass, charger) } : null,
        };
    }

    /** Format the idle header summary (e.g. "Today · 1 of 2 brushed"). */
    _todayText(hass, sessions) {
        const { done, goal } = this._todayCount(sessions);
        return `${t(hass, 'daily_today')} · ${t(hass, 'daily_count').replace('{n}', done).replace('{goal}', goal)}`;
    }

    /** What counts today: how many of how many, the places or the sessions themselves. */
    _todayCount(sessions) {
        const goal = this._dailyGoal();
        const parts = this._parts();
        const now = Date.now();
        // Match the day view's counting rule: a goal of 2 or 3 counts the parts
        // of the day; any other goal counts completed sessions directly.
        const own = sessions.filter((s) => !s.unsure);
        const [today = null] = goal === parts.length ? weekSlots(own, [slotOf(now).day], now, -Infinity,
            null, this.constructor.RECORD_CLOCK_SLACK_MS, null, this._partsOff(), parts) : [];
        const list = today ? [] : sessionsOnDay(own, startOfDay(now));
        const places = today && parts.map(({ part }) => today[part]);
        const done = places ? places.filter((p) => p.state === 'done').length : list.length;
        // A part of the day the person does not use the brush in is not due.
        return { done, goal: places ? places.filter((p) => p.due).length : goal, today, list };
    }

    _showMoreInfo(entityId = null) {
        const targetEntityId = entityId || this._entityIds?.base_entity;
        if (!this._hass || !targetEntityId) return;

        this.dispatchEvent(new CustomEvent('hass-more-info', {
            bubbles: true,
            composed: true,
            detail: { entityId: targetEntityId }
        }));
    }

    _showDeviceInfo() {
        if (!this.config?.device_id) return;
        history.pushState(null, '', `/config/devices/device/${this.config.device_id}`);
        window.dispatchEvent(new CustomEvent('location-changed', { bubbles: true, composed: true }));
    }

    // --- Sector resolution ---
    // The rules live in sector-state.js. These stay as methods because the
    // template and the tests reach for them by name, and because the state is
    // still held as individual properties.

    _sectorState() {
        return {
            highestSector: this._highestSector,
            lastRawIndex: this._lastRawIndex,
            correctedIndex: this._correctedIndex,
            wasActive: this._wasActive,
            visitedSectors: this._visitedSectors,
        };
    }

    _applySectorState(state) {
        this._highestSector = state.highestSector;
        this._lastRawIndex = state.lastRawIndex;
        this._correctedIndex = state.correctedIndex;
        this._wasActive = state.wasActive;
        this._visitedSectors = state.visitedSectors;
    }

    _resetSectorCorrection() {
        this._applySectorState(resetCorrection(this._sectorState()));
    }

    /** Looks the enum options up; deciding what they mean is sector-state's. */
    _sectorEntityDecodesAllSectors(hass, sectorEntityId) {
        if (!sectorEntityId) return false;
        return decodesAllSectors(hass.states[sectorEntityId]?.attributes?.options);
    }

    _correctSectorIndex(rawIndex, active, maxIndex) {
        const result = correctSectorIndex(this._sectorState(), { rawIndex, active, maxIndex });
        this._applySectorState(result.state);
        return result.index;
    }

    _trackVisitedSector(rawIndex, active) {
        const result = trackVisitedSector(this._sectorState(), { rawIndex, active });
        this._applySectorState(result.state);
        return result.count;
    }

    _parseRawSectorIndex(sector) {
        return parseRawSectorIndex(sector);
    }

    _getSectorData(sector, activeIndex, sectorOrder, doneCount = null) {
        const sectorClassMaps = {};
        sectorOrder.forEach(s => { sectorClassMaps[s] = { done: false, brushing: false }; });

        if (sector === 'success') {
            sectorOrder.forEach(s => { sectorClassMaps[s].done = true; });
            return sectorClassMaps;
        }

        if (activeIndex === -1 || activeIndex >= sectorOrder.length) {
            // No zone is being brushed - idle, or a finished session being
            // held. A count can still be known there: a recap that stopped
            // early carries how far it got, and the ring is where that shows
            // as something other than a number in a sentence.
            if (doneCount) {
                sectorOrder.forEach((name, index) => {
                    if (index < doneCount) sectorClassMaps[name].done = true;
                });
            }
            return sectorClassMaps;
        }

        // Time-based doneCount (Sonicare-Pfad) erlaubt Revisits ohne Done-Reset;
        // Fallback ist index-basiertes Progress-Marking (Oral-B).
        const effectiveDone = doneCount !== null
            ? Math.max(doneCount, activeIndex)
            : activeIndex;

        sectorOrder.forEach((sectorName, index) => {
            if (index === activeIndex) {
                sectorClassMaps[sectorName].brushing = true;
            } else if (index < effectiveDone) {
                sectorClassMaps[sectorName].done = true;
            }
        });

        return sectorClassMaps;
    }

    _getSectorLabel(sector, activeIndex, sectorOrder) {
        if (sector === 'success') return t(this._textHass, 'complete');
        if (activeIndex >= 0 && activeIndex < sectorOrder.length) {
            return t(this._textHass, 'zone_' + sectorOrder[activeIndex]);
        }
        return '';
    }

    _getBatteryChipColor(level) {
        const l = parseInt(level, 10);
        if (l <= 15) return 'red';
        if (l <= 30) return 'amber';
        return 'green';
    }

    _getPressureClass(pressure) {
        const p = String(pressure).toLowerCase();
        if (p === 'high') return 'p-high';
        if (p === 'low') return 'p-low';
        if (p === 'normal' || p === 'medium') return 'p-normal';
        return '';
    }

    _getPressureColor(pressure) {
        const p = String(pressure).toLowerCase();
        if (p === 'high') return 'red';
        if (p === 'low') return 'amber';
        if (p === 'normal' || p === 'medium') return 'green';
        return '';
    }

    /**
     * Reduce an intensity reading to low / medium / high for icon and colour.
     *
     * Named levels pass through. A numeric one is graded within the scale it
     * sits on: Laifen reports 1-10 in the ordinary modes and 11-20 in the
     * high-frequency one, so the value itself says which applies and the mode
     * never has to be read. Returns null for anything unreadable, which the
     * callers render as neutral rather than guessing.
     */
    _intensityLevel(intensity) {
        const v = String(intensity).toLowerCase();
        if (v === 'low' || v === 'medium' || v === 'high') return v;
        const n = Number(v);
        if (!Number.isFinite(n) || n <= 0) return null;
        const highFrequency = n > 10;
        const min = highFrequency ? 11 : 1;
        const max = highFrequency ? 20 : 10;
        const position = (n - min) / (max - min);
        return position >= 0.67 ? 'high' : position >= 0.34 ? 'medium' : 'low';
    }

    /**
     * Where a reading sits on its scale, 0…1, for the gauge arc and needle.
     *
     * Continuous rather than stepped: a Laifen handle reports 1-10, and the
     * three speedometer icons MDI offers could express almost none of that.
     * The scale is chosen by the value itself - 1-10 in the ordinary modes,
     * 11-20 in the high-frequency one - so the mode never has to be read, and
     * 11 sits at the bottom of its own scale rather than at the top of the
     * other. Returns 0 for anything unreadable.
     *
     * The floor of 0.08 keeps the weakest setting visible: a running handle at
     * strength 1 should read as "on and low", not as "no reading".
     */
    _intensityFraction(intensity) {
        const level = this._intensityLevel(intensity);
        if (!level) return 0;
        const n = Number(String(intensity).toLowerCase());
        if (!Number.isFinite(n)) return { low: 0.12, medium: 0.5, high: 1 }[level];
        const highFrequency = n > 10;
        const min = highFrequency ? 11 : 1;
        const max = highFrequency ? 20 : 10;
        return 0.08 + 0.92 * ((n - min) / (max - min));
    }

    /**
     * The needle tip for a fraction, on a 240° arc of radius `radius`
     * around (12, 13) — from 210° at the lower left, clockwise to -30°.
     */
    _intensityNeedle(fraction, radius) {
        const radians = (210 - 240 * fraction) * Math.PI / 180;
        return {
            x: 12 + radius * Math.cos(radians),
            y: 13 - radius * Math.sin(radians),
        };
    }

    /**
     * The pressure staircase, shared by the chip and the corner marker.
     *
     * How many bars light up comes from the class, not from here, so the
     * markup is the same wherever it is placed.
     */
    _pressureBars(pressureClass) {
        return html`
            <div class="pressure-bars ${pressureClass}">
                <div class="pb"></div><div class="pb"></div><div class="pb"></div><div class="pb"></div>
            </div>`;
    }

    /**
     * The gauge itself, shared by the chip and the corner marker.
     *
     * Carries no colour of its own: the caller's wrapper sets it, and every
     * stroke picks it up through currentColor.
     */
    _intensityDial(intensity) {
        const fraction = this._intensityFraction(intensity);
        const needle = this._intensityNeedle(fraction, 5.2);
        return html`
            <svg class="intensity-dial" viewBox="0 0 24 24">
                <path class="id-track" d="${INTENSITY_ARC}" pathLength="100"/>
                <path class="id-arc" d="${INTENSITY_ARC}" pathLength="100"
                      stroke-dasharray="${Math.round(fraction * 100)} 100"/>
                <line class="id-needle" x1="12" y1="13"
                      x2="${needle.x.toFixed(2)}" y2="${needle.y.toFixed(2)}"/>
                <circle class="id-hub" cx="12" cy="13" r="1.5"/>
            </svg>`;
    }

    _getIntensityColor(intensity) {
        // Own, non-alarming level scale — intensity is a chosen setting, so a
        // high level must never read as a warning (unlike pressure's red).
        const level = this._intensityLevel(intensity);
        if (level === 'high') return 'int-high';
        if (level === 'medium') return 'int-med';
        if (level === 'low') return 'int-low';
        return 'muted';
    }

    _normalizeLayout(config) {
        return normalizeLayout(config);
    }

    /**
     * How long each pacing step of the running routine lasts, in seconds,
     * where the integration says so (`sector_times_seconds`).
     *
     * A step is one buzz of the handle, not one zone, and the two are not
     * the same number: the Sonicare modes that revisit sectors take eight
     * (White+) or ten (Gum Health) steps over six zones. Dividing the
     * routine by the zone count therefore draws the boundaries where
     * nothing happens - by the end of a Gum Health routine, a third of a
     * step out.
     *
     * Two names, because the integrations mean subtly different things by
     * their lists. `step_times_seconds` is one entry per buzz and is what
     * this wants; `sector_times_seconds` is oralb_live's, one entry per
     * zone, which is the same thing there and only there - its own sector
     * reading says `supports_revisits: false`, so a zone cannot come round
     * twice. Should a handle ever revisit and publish only per-zone times,
     * the per-step list is the one that would have to arrive; hence the
     * order.
     *
     * Read from whichever entity carries it: Sonicare puts it on the mode,
     * where the pacing belongs - it changes when somebody switches routine,
     * not while brushing, and it is there before a session starts. oralb_live
     * puts its own list on the sector count and the routine length, because
     * there the division is a setting of the handle rather than of the mode.
     * Only
     * a list of positive numbers counts; an integration that has the field
     * but no value for it (oralb_live before the pacer has been read) says
     * `null`, and the bar falls back to equal segments.
     */
    _routineStepSeconds(hass, entityIds) {
        for (const attribute of ['step_times_seconds', 'sector_times_seconds']) {
            for (const key of ['mode', 'sector', 'number_of_sectors', 'routine_length']) {
                const entityId = entityIds[key];
                const raw = entityId
                    ? hass.states[entityId]?.attributes?.[attribute]
                    : null;
                if (!Array.isArray(raw) || !raw.length) continue;
                const seconds = raw.map(Number);
                if (seconds.every((value) => Number.isFinite(value) && value > 0)) {
                    return seconds;
                }
            }
        }
        return null;
    }

    _isActive(status) {
        // Case-insensitive: laifen_ble reports capitalized states.
        const s = String(status).toLowerCase();
        return s === 'running' || s === 'run';
    }

    /**
     * Searching for all needed entities.
     */
    _findAndMapEntitiesInConfig(hass, deviceId) {
        return findDeviceEntities(hass, deviceId);
    }

    render() {
        const config = this.config;
        const hass = this._textHass;

        if (!hass || !config || !this._entityIds) {
            if (hass && config?.device_id) {
                this._entityIds = this._findAndMapEntitiesInConfig(hass, config.device_id);
            } else {
                throw new Error('Please enter the device id');
            }
        }

        const entityIds = this._entityIds;
        const device = hass.devices[config.device_id];
        if (!device) {
            // The config points at a device this instance doesn't have
            // (deleted, or a dashboard copied from another install). A
            // render-time throw would just die unseen in the update promise
            // and leave a dead card — show a hint instead.
            return html`<ha-card><div class="device-not-found">${t(hass, 'device_not_found')}</div></ha-card>`;
        }
        // The name the user gave the device wins: it tells two brushes of
        // the same model apart, which the model number cannot.
        const deviceName = device.name_by_user || device.name;
        const manufacturer = device.manufacturer || '';
        const modelNumber = entityIds.model_number
            ? hass.states[entityIds.model_number]?.state || ''
            : '';
        this._watchRule(hass, config, entityIds);
        const person = this._person();
        const headPerson = this._headPerson();
        const headerTitle = config.title
            || (person && this._personName(hass, person))
            || manufacturer || deviceName;
        const rawSub = config.show_subtitle !== false
            ? (deviceName || modelNumber)
            : '';
        const headerSub = rawSub && headerTitle && rawSub.startsWith(headerTitle)
            ? rawSub.slice(headerTitle.length).trim()
            : rawSub;
        const headerName = { title: headerTitle, sub: headerSub, brand: manufacturer };
        // One line has no room for the brand beside the name.
        const tileName = config.title || (person && this._personName(hass, person)) || deviceName || manufacturer;

        // Read sensor states
        const numSectorsFromEntity = entityIds.number_of_sectors
            ? parseInt(hass.states[entityIds.number_of_sectors]?.state) || null
            : null;
        let numSectors = config.num_sectors || numSectorsFromEntity || 4;
        const statusEntityId = entityIds.base_entity;
        // A handle with no live state (`live: false`) has no state to read:
        // its main entity holds a time. It is idle unless the entity itself is gone.
        const noLiveState = SUPPORTED_INTEGRATIONS[entityIds.integration]?.live === false;
        // Lowercased: laifen_ble capitalizes its states (Running/Idle/Unknown).
        const rawStatus = noLiveState
            ? (hass.states[statusEntityId]?.state === 'unavailable' ? 'unavailable' : 'idle')
            : (statusEntityId ? hass.states[statusEntityId]?.state || 'unknown' : 'unknown')
                .toLowerCase();
        // Binary main state entities (xiaomi_ble) report plain on/off.
        const ownStatus = rawStatus === 'on' ? 'running' : rawStatus === 'off' ? 'idle' : rawStatus;
        // Brushed right now with somebody else's head: this card stays idle.
        // The head on the handle is read as it connects, a moment into the
        // session, so until then the one before may still stand.
        const inUse = this._isActive(ownStatus);
        const currentHead = headPerson ? this._currentHead() : null;
        const foreignLive = inUse && !!currentHead
            && headOwner(currentHead.serial, this._heads(), person) === 'other';
        if (headPerson) this._noteHead(inUse);
        const status = foreignLive ? 'idle' : ownStatus;
        // The built-in oralb integration reports its states with spaces
        // ("post brushing statistics"), oralb_live underscored — the slug is
        // the one spelling locale keys and status sets are written in.
        const statusSlug = status.replace(/ /g, '_');
        // How the running routine paces itself, where the integration says
        // so. Read here rather than at the bar, because the latch needs it
        // too - it belongs to the session, and the session ends first.
        const liveStepSeconds = this._routineStepSeconds(hass, entityIds);
        const active = this._isActive(status);
        if (!active) this._noteTodayBefore(hass, entityIds);
        // Without a duration entity (Xiaomi broadcasts no live timer) the
        // session time is how long the state entity has been on — the card's
        // 1s refresh keeps it ticking.
        // The reading of somebody else's session, running or left standing.
        const foreignReading = foreignLive || (!!person && !inUse && !!entityIds.duration
            && this._ownerAt(Date.parse(hass.states[entityIds.duration]?.last_changed),
                parseInt(hass.states[entityIds.duration]?.state, 10)) === 'other');
        const duration = foreignReading ? 0 : entityIds.duration
            ? parseInt(hass.states[entityIds.duration]?.state) || 0
            : (active && statusEntityId && hass.states[statusEntityId]?.last_changed
                ? Math.max(0, Math.floor((Date.now() - new Date(hass.states[statusEntityId].last_changed).getTime()) / 1000
                    + this._switchLead(hass, entityIds, active)))
                : 0);
        // Pressure and intensity are distinct readings (a handle reports one or
        // the other): pressure is contact feedback with an ok/too-high reading,
        // intensity is a user-set power level. Each has its own chip, colours
        // and icon and is placed independently in the layout.
        const pressureEntity = entityIds.pressure_state || entityIds.pressure;
        const rawPressure = pressureEntity ? hass.states[pressureEntity]?.state || 'N/A' : 'N/A';
        const pressure = rawPressure === 'unavailable' || rawPressure === 'unknown'
            ? '–'
            // Playbrush, motor off.
            : entityIds.integration === 'gum' && !active ? '–'
            : ['on', 'too_high', 'hard'].includes(rawPressure) ? 'high'
            // Its lower levels come from one brush: only too hard is told apart.
            : entityIds.integration === 'gum' && ['none', 'light', 'medium'].includes(rawPressure) ? 'normal'
            : rawPressure === 'off' || rawPressure === 'ok' || rawPressure === 'optimal' ? 'normal'
            : rawPressure;
        const intensityEntity = entityIds.intensity;
        const rawIntensity = intensityEntity ? hass.states[intensityEntity]?.state || 'N/A' : 'N/A';
        const intensity = rawIntensity === 'unavailable' || rawIntensity === 'unknown' || rawIntensity === 'N/A'
            ? '–'
            : rawIntensity;
        const rawBattery = entityIds.battery ? hass.states[entityIds.battery]?.state : null;
        const batteryUnavailable = !rawBattery || rawBattery === 'unavailable' || rawBattery === 'unknown';
        const batteryLevel = batteryUnavailable ? 0 : rawBattery;
        const modeSelectState = entityIds.mode_select ? hass.states[entityIds.mode_select] : null;
        const mode = (modeSelectState?.state && modeSelectState.state !== 'unavailable')
            ? modeSelectState.state
            : (entityIds.mode ? hass.states[entityIds.mode]?.state || 'N/A' : 'N/A');
        // Routine length: config override first, then the entity (some report
        // minutes, possibly fractional); devices without a sector entity fall
        // back to the 2-minute default so the time-based sector path can run.
        // oclean_ble has no entity for it: the programme length of the last
        // session rides on its duration sensor, in seconds.
        const routineFromSensor = entityIds.routine_length
            ? (parseFloat(hass.states[entityIds.routine_length]?.state) || 0)
                * (entityIds.routine_length_minutes ? 60 : 1)
            : (Number(hass.states[entityIds.duration]?.attributes?.scheduled_duration_s) || 0);
        // A settable routine (Laifen number entity, minutes) stands in when no
        // sensor reports one — on the Wave before laifen_ble 3.0.5 the sensor
        // exists but never leaves "unavailable", so the number is all there is.
        const routineFromEntity = routineFromSensor || (entityIds.routine_length_number
            ? (parseFloat(hass.states[entityIds.routine_length_number]?.state) || 0) * 60
            : 0);
        const routineLength = Number(config.routine_length)
            || Math.round(routineFromEntity)
            || (entityIds.sector ? 0 : BRUSHING_DURATION);
        // With the handle's 30-second pacer enabled, the brush itself buzzes
        // every 30s — advance the time-based sectors in the same rhythm so
        // card and handle switch zones together. Only counts with an
        // anatomical zone mapping (4/6) are eligible: 4 is the default
        // already, so just the 6×30s case (3-minute routine) changes here.
        // An explicit sector configuration always wins.
        if (entityIds.pacer_30s && !config.num_sectors && !numSectorsFromEntity
            && hass.states[entityIds.pacer_30s]?.state === 'on'
            && Math.round(routineLength / 30) === 6) {
            numSectors = 6;
        }

        // One person's card shows their head, also while another is on the
        // handle; the sensors only ever speak of that one.
        const myHead = headPerson ? ownHead(this._heads(), person, currentHead) : null;
        // Where no heads are recorded there is nothing to tell them apart by.
        const headOnHandle = !headPerson || this._headsOff() || (!!myHead && myHead.serial === currentHead?.serial);

        // A brand-new head legitimately reports 0.0 wear (issue #12), so only
        // a non-numeric state (unavailable/unknown) hides the reading.
        const brushheadWearRaw = entityIds.brushhead_wear
            ? parseFloat(hass.states[entityIds.brushhead_wear]?.state)
            : NaN;
        let brushheadWear = Number.isFinite(brushheadWearRaw) ? brushheadWearRaw : null;
        // xiaomi_ble reports percentage left; the card tracks wear.
        if (brushheadWear !== null && entityIds.brushhead_remaining) {
            brushheadWear = 100 - brushheadWear;
        }
        if (!headOnHandle) brushheadWear = myHead?.wear ?? null;

        // Oral-B's brush-head counters. Absolute remainders, so there is no
        // fill level to draw and no percentage to derive: FF2D carries no
        // lifetime total and no head type. Read straight and shown straight.
        //
        // `refill_state: off` means the handle is not counting at all. A
        // number that never moves is worse than no chip, so it is dropped.
        const refillCounter = (entityId) => {
            if (!entityId) return null;
            const st = hass.states[entityId];
            if (!st || st.state === 'unknown' || st.state === 'unavailable') return null;
            if (st.attributes?.refill_state === 'off') return null;
            const value = parseFloat(st.state);
            return Number.isFinite(value) ? value : null;
        };
        // An Oclean counts up from the last reset: what is left of the three
        // months its maker recommends stands in the same place.
        const headAgeDays = entityIds.head_age ? headAge(hass.states, entityIds) : null;
        const refillDays = entityIds.head_age ? headDaysLeft(headAgeDays) : refillCounter(entityIds.refill_days);
        const refillHours = refillCounter(entityIds.refill_brushing_time);
        const batteryMinutes = batteryTimeMinutes(entityIds.battery_time
            ? hass.states[entityIds.battery_time] : null);

        // Completion latch (issues #4, #5): keep showing the finished session
        // after it ends. Neither integration keeps reporting a completed
        // session — Oral-B freezes its last advertised values once the brush
        // stops broadcasting (sleepy device, entities stay available) and
        // Sonicare powers itself off at the end — so the done state would
        // otherwise vanish moments after brushing or never appear. We track
        // the peak duration while active and, on the active->inactive
        // transition, latch "completed" if a full routine was reached. The
        // hold survives 'unavailable'/'unknown' and is released only when the
        // next session starts. Opt out with `hold_completed: false`.
        // The 0.9 tolerance covers Sonicare powering off a beat before the
        // last duration sample lands exactly on the routine length.
        const holdCompleted = config.hold_completed !== false;
        //
        // Begun on this card and then found to be somebody else's: back to
        // what it held before.
        if (foreignLive && this._wasActiveSession && this._beforeSession) {
            this._applySessionState(this._beforeSession);
            if (this._holdDismissed) this._storeDismissed(config.device_id, this._dismissedAt || 0);
        }
        if (!this._wasActiveSession) this._beforeSession = this._sessionState();
        // A handle with no live state never shows the latch a session: its
        // duration reading is the last session's, standing until the next
        // one, and it changes whenever the integration writes it again - a
        // restart, or a record read hours after the session. A recap worked
        // out from that reading would be dated by the write and announce an
        // old session as just now. So the latch is not given it, and the
        // recap comes from the handle's record alone (below).
        const latch = nextSessionState(this._sessionState(), {
            active,
            duration: noLiveState ? 0 : duration,
            routineLength,
            now: Date.now(),
            holdCompleted,
            hasRoutineEntity: !!entityIds.routine_length,
            hasDurationEntity: !noLiveState && !foreignReading && this._sessionEntities(entityIds).length > 0,
            durationLastChanged: entityIds.duration
                ? hass.states[entityIds.duration]?.last_changed
                : null,
            // The handle shows its verdict in a summary state, which is not
            // `active` — so the window stays open past the end of the session.
            displayFace: entityIds.smiley
                ? hass.states[entityIds.smiley]?.state
                : null,
            faceWindow: active || FACE_STATUSES.has(statusSlug),
            // Snapshotted with the session, so a recap keeps the pacing of
            // the routine that ran rather than of whatever is set later.
            stepSeconds: liveStepSeconds,
            // Xiaomi reports a score only when the handle switches off, so it
            // describes the session that just ended rather than the one in
            // progress - which is what makes it belong on the badge.
            displayScore: entityIds.score
                ? hass.states[entityIds.score]?.state ?? null
                : null,
        });
        this._applySessionState(latch.state);
        if (latch.sessionStarted) {
            // Both belong to the card rather than to the latch: the visited
            // sectors are the other state machine's, and forgetting a
            // dismissal touches localStorage.
            this._visitedSectors = null;
            this._clearDismissed(config.device_id);
            // The session the handle had filed before this one began. Read
            // now because right now it is unambiguous: whatever record is on
            // offer at the start of a session belongs to an earlier one. A
            // record that later reports a higher number is this session's,
            // and says so without either side consulting a clock.
            this._baselineSessionId = this.constructor._sessionNumber(
                entityIds.last_session
                    ? hass.states[entityIds.last_session]?.attributes?.session_id
                    : null,
            );
        }
        if (noLiveState) {
            if (holdCompleted && config.device_recap !== false) {
                this._recapFromRecordOnly(hass, config, entityIds,
                    Math.round(routineFromEntity));
            }
        } else if (latch.needsRecap) {
            // Deliberately the raw entity reading, not `routineLength`: its
            // defaults must not paper over a routine sensor that is currently
            // unreadable — the rebuild declines in that case (a Sonicare's
            // aborted 3-minute routine measured against the 2-minute default
            // would read as complete).
            const target = Math.round(routineFromEntity);
            // Two separate settings, because they are two separate things -
            // one reads what the handle concluded, the other reconstructs a
            // session from readings Home Assistant happened to store, and
            // turning the reconstruction off never meant refusing the
            // handle's own account of itself.
            if (config.device_recap !== false) {
                this._recapFromLastSession(hass, config, entityIds, target);
            }
            // Both, rather than the recorder only if the record declined.
            // Neither source is reliably the later one: a handle that files
            // its record late still holds the session before this one, while
            // a session brushed out of range left no rows to find. Asking
            // only one of them means missing whichever session the other
            // was holding. The record is read first because it is already
            // in hand - the badge appears at once - and the query below
            // settles which of the two sessions is the more recent when it
            // returns.
            // Not for a handle with no live state: its duration reading never
            // returns to zero, so the recorder cannot tell its sessions apart.
            if (config.history_recap !== false && !noLiveState) {
                this._maybeLoadRecapFromHistory(hass, config, entityIds, target);
            }
        } else if (this._completed && config.device_recap !== false
                && entityIds.last_session) {
            // Asked on every render a recap is up, whatever the badge holds:
            // a second session as long as the first, brushed while the card
            // was not watching, moves no reading - only the record changes.
            // One already on the badge is let through at once.
            //
            // It can also improve on what the badge holds. Twice over, because
            // a record arrives in two stages on a handle whose integration
            // counts the session as it watches: its own account first, and the
            // handle's - which knows
            // the session number and how hard it was brushed - whenever the
            // handle gets round to filing it, which can be the next time
            // anything connects. Stopping at the first would leave the badge
            // crediting a source it never read. And once more for how hard it
            // was brushed, which some handles hand over on a later connection
            // still; the record then changes in that value alone.
            //
            // A session the card watched end, on a handle that files a record
            // of it a moment later. The record is the better account of the
            // same session - it knows the routine that was running and how
            // much of it was brushed too hard - so it takes over once it
            // arrives.
            this._recapFromLastSession(hass, config, entityIds,
                Math.round(routineFromEntity), this._completedAt);
        }
        if (!noLiveState && config.history_recap !== false) {
            this._maybeLookUpRoutine(hass, config, entityIds);
        }
        // The daily view takes the place of the teeth while nobody brushes -
        // the default; idle_view: teeth keeps the teeth. It needs the teeth to
        // replace, so not with tooth_style: none.
        const dailyEnabled = this._idleView(config) !== 'teeth';
        // The week card shows it while brushing too, and may be opened then.
        const historyCard = isHistoryCard(config);
        this._liveSince = active ? Date.now() - duration * 1000 : 0;
        if ((dailyEnabled || person) && (!active || historyCard)) {
            this._maybeLoadDailyHistory(hass, config, entityIds, routineFromEntity);
        }
        // Brushing always wins: whatever was opened or put away belongs to
        // the sessions before this one.
        if (active) {
            this._closeGive();
            this._giveDone = null;
            this._dailyOpen = null;
            this._dailyClosedFor = 0;
            this._summaryFor = 0;
            // Not on the week and today cards: they stay, with whatever is being read on them.
            if (!historyCard) {
                this._weekPage = 0;
                this._dayPage = 0;
                this._weekReach = 0;
                this._pick = null;
            }
        }
        if (this._pick && Date.now() - this._pick.t > this.constructor.WEEK_PAGE_MS) {
            this._pick = null;
        }
        if (this._dayAll && Date.now() - Math.max(this._dayAll.t, this._pick?.t || 0)
                > this.constructor.WEEK_PAGE_MS) {
            this._dayAll = null;
        }
        if (this._give && !this._give.saving && Date.now() - this._give.t > this.constructor.WEEK_PAGE_MS) this._closeGive();
        if (this._giveDone && Date.now() - this._giveDone.t > this.constructor.WEEK_PAGE_MS) this._giveDone = null;
        // A page of older days goes back by itself: a wall panel has nobody
        // to page it back.
        if (this._weekPage && Date.now() - this._weekPagedAt > this.constructor.WEEK_PAGE_MS) {
            this._weekPage = 0;
            this._weekReach = 0;
        }
        if (this._dayPage && Date.now() - this._dayPagedAt > this.constructor.WEEK_PAGE_MS) {
            this._dayPage = 0;
            this._weekReach = 0;
        }
        // How long the finished session's teeth stay. With the teeth view
        // that is hold_duration in hours (absent = half an hour, 0 = until the
        // next session). The day views keep the session in their line until
        // it is dismissed, so the teeth only stand for summary_duration
        // seconds before the day takes over. Either way the recap is merely
        // hidden after expiry - the line still describes it, and a later
        // setting change can show it again.
        const holdMs = dailyEnabled ? this._summaryMs(config)
            : (config.hold_duration !== undefined ? Number(config.hold_duration) || 0 : 0.5) * 3600000;
        // 0 with the teeth view: no limit at all.
        const holdUnlimited = !dailyEnabled && holdMs <= 0;
        const holdExpired = !holdUnlimited && this._completedAt > 0
            && Date.now() - (dailyEnabled ? this._summaryAnchor() : this._completedAt) > holdMs;
        const latchedOther = !!person && this._completed
            && this._ownerAt(this._completedAt, this._completedDuration) === 'other';
        const latchedRecap = holdCompleted && this._completed && !active && !holdExpired && !latchedOther;
        const dailySessions = dailyEnabled ? this._dailySessionList() : null;
        // The legend's pressure frames, where the brush reads pressure.
        this._legendMarks = !!(entityIds.pressure_state || entityIds.pressure);
        // A session opened from the daily view: shown with its teeth until it
        // is closed again, or for a while if somebody opened it by hand.
        const opened = !active && this._dailyOpen
            && (!this._dailyOpen.until || Date.now() < this._dailyOpen.until)
            ? this._dailyOpen : null;
        if (this._dailyOpen && !opened) this._dailyOpen = null;
        // The recap still in its hold time stays, unless it was put away.
        // Matched with the same slack as a record of the session, which can
        // shift its ending once more after it was put away.
        const recapPutAway = latchedRecap && this._dailyClosedFor > 0
            && Math.abs(this._dailyClosedFor - this._completedAt)
                <= this.constructor.RECORD_CLOCK_SLACK_MS;
        const dailyView = historyCard ? !opened : dailyEnabled && !active && !opened && dailySessions !== null
            && (!latchedRecap || recapPutAway);
        // On its charger, with the link up, the brush is shown charging in
        // place of the teeth or the day view: the battery is what changes
        // then. Not while a recap is still held, and not on a link that is
        // down - a handle keeps reporting "charge" from its last connect.
        // oralb_live has no link sensor, but marks a state it only retained.
        // And only up to charging_until: see chargingUntil.
        const chargingNow = ['charging', 'charge'].includes(String(statusSlug).toLowerCase());
        const linkUp = entityIds.ble_connected
            ? hass.states[entityIds.ble_connected]?.state === 'on'
            : hass.states[entityIds.base_entity]?.attributes?.assumed_state !== true;
        if (!chargingNow) this._chargingDismissed = false;
        const showCharging = !historyCard && config.show_charging !== false && chargingNow && linkUp
            && !active && !opened && !batteryUnavailable && !this._chargingDismissed
            && Number(batteryLevel) <= chargingUntil(config)
            && (!latchedRecap || recapPutAway);
        // In the day views a brush at rest says nothing the view does not:
        // "ready", "off", "charging" go. What is out of the ordinary -
        // unavailable, connecting, transport mode - still shows.
        // A Sonicare reports "background" for a while after a session.
        const restingStatus = showCharging || dailyView && ['idle', 'standby', 'off', 'sleeping', 'sleep',
            'charging', 'charge', 'shutdown', 'background'].includes(String(statusSlug).toLowerCase());
        // The session on screen: the latched one, or the one opened from a
        // ring. Everything below reads it from here.
        // With the teeth view there is no day to fall back on: where the
        // handle's last session was somebody else's, this person's own last
        // one stands, for as long as it would have.
        const ownLast = person && (latchedOther || (!this._completed && config.history_recap !== false))
            && !this._holdDismissed && !dailyEnabled && holdCompleted && !active
            ? (this._dailySessionList() || []).filter((s) => !s.unsure).pop() : null;
        const ownRecap = ownLast && (holdUnlimited || Date.now() - ownLast.endedAt <= holdMs)
            ? ownLast : null;
        const borrowed = opened?.session || ownRecap;
        const rec = borrowed ? this._recFor(borrowed, numSectors)
            : this._latchedWithTouchUps(dailySessions, numSectors) || this._latchedRec();
        const showRecap = !dailyView && (borrowed ? true : latchedRecap);
        const showCompleted = showRecap && rec.isFull;
        const showAborted = showRecap && !rec.isFull;

        // Mode selector
        const canSelectMode = entityIds.mode_select
            && modeSelectState?.state !== 'unavailable'
            && !active;
        const modeOptions = canSelectMode
            ? (modeSelectState?.attributes?.options || [])
            : [];
        if (active && this._showModeDropdown) {
            this._showModeDropdown = false;
        }

        // Sonicare: show initializing screen while connecting
        const activity = entityIds.activity ? hass.states[entityIds.activity]?.state : null;
        if (!historyCard && (activity === 'initializing' || activity === 'syncing')) {
            // The link is up while the integration reads the handle; show
            // what the connection sensor says instead of a fixed "off".
            // Syncing: the handle's stored sessions are being fetched - the
            // same screen, with how far that has got.
            const syncing = activity === 'syncing';
            const syncAttrs = syncing && entityIds.session_history
                ? hass.states[entityIds.session_history]?.attributes || {} : {};
            const syncDone = Number(syncAttrs.sync_done);
            const syncTotal = Number(syncAttrs.sync_total);
            const syncKnown = syncing && syncTotal > 0 && Number.isFinite(syncDone);
            const syncShare = syncKnown ? Math.min(1, syncDone / syncTotal) : 0;
            const initBtConnected = entityIds.ble_connected
                ? hass.states[entityIds.ble_connected]?.state === 'on'
                : false;
            const initLink = this._link(hass, entityIds, {
                bluetooth: !initBtConnected ? 'conn_bt_disconnected' : syncing ? 'conn_bt_reading' : 'conn_bt_connected',
                connected: initBtConnected, reading: syncing, live: false,
            });
            if (this._tileShown()) {
                // The day's ticks stay: they do not depend on the link.
                const count = dailySessions && this._todayCount(dailySessions);
                return this._renderTile(hass, { name: tileName, link: { ...initLink, linking: !syncing },
                    line: t(hass, syncing ? 'status_syncing' : 'status_initializing'),
                    pills: count ? this._tilePills(hass, count.today, count.goal, count.list, numSectors) : [] });
            }
            return html`
                <ha-card style="${this._cardStyle()}">
                    ${config.show_header === false && !this._tileOpen ? '' : html`
                    <div class="card-header ${this._accentStyle() === 'header' ? 'tinted' : ''}">
                        ${this._headerTile(headerName, '', '', initLink)}
                        <div class="header-icons" @keydown=${pressKey}>
                            <svg class="more-info-btn" viewBox="0 0 24 24" fill="currentColor" stroke="none" role="button" tabindex="0"
                                 @click="${() => this._showDeviceInfo()}">
                                <title>${t(hass, 'conn_device_info')}</title>
                                <circle cx="12" cy="5" r="1.5"/>
                                <circle cx="12" cy="12" r="1.5"/>
                                <circle cx="12" cy="19" r="1.5"/>
                            </svg>
                            ${this._tileCloseButton(hass)}
                        </div>
                    </div>`}
                    <div class="init-wrap">
                        <div class="init-rings">
                            <div class="init-ring init-ring-1"></div>
                            <div class="init-ring init-ring-2"></div>
                            <div class="init-ring init-ring-3"></div>
                            <div class="init-bt ${syncing ? 'init-sync' : ''}">
                                <svg viewBox="0 0 24 24" fill="var(--primary-color, #009ac7)">
                                    <path d="${syncing ? LINK_ICONS.reading
                                        : 'M14.5 12.5l4-4-5.5-5.5v8.5l-4-4-1.5 1.5 5 5-5 5 1.5 1.5 4-4v8.5l5.5-5.5z'}"/>
                                </svg>
                            </div>
                        </div>
                        <div class="init-label">${t(hass, syncing ? 'status_syncing' : 'status_initializing')}</div>
                        ${syncKnown ? html`
                        <div class="sync-count">${t(hass, 'sync_progress')
                            .replace('{done}', syncDone).replace('{total}', syncTotal)}</div>
                        <div class="sync-bar"><div class="sync-bar-fill"
                            style="width: ${(syncShare * 100).toFixed(1)}%"></div></div>` : ''}
                    </div>
                </ha-card>
            `;
        }

        // From HA 2026.8 on, oralb_ble decodes sectors 5/6 itself — take the
        // raw value as-is. Older installations keep the _correctSectorIndex
        // workaround, which only ever compensated the built-in integration's
        // bug of reporting sector 5/6 as 4. oralb_live decodes correctly on
        // every release, so it must never run through the workaround: a
        // legitimately repeated or lower sector after a reconnect would be
        // misread as a wrap and advanced past the real zone.
        const sectorsAreUpstreamDecoded = entityIds.integration === 'oralb_live'
            || (entityIds.integration === 'oralb'
                && this._sectorEntityDecodesAllSectors(hass, entityIds.sector));

        // Sector: use real entity if available, otherwise compute from time
        let sector;
        if (entityIds.sector) {
            sector = foreignReading ? 'no_sector'
                : hass.states[entityIds.sector]?.state || 'no_sector';
            // The same oralb_ble release removed the `success` sector value
            // and resets the sector as soon as the motor stops — a finished
            // routine no longer announces itself through the entity, so it is
            // derived here from the reached target (same 0.9 tolerance as the
            // completion latch), keeping the completed view independent of
            // `hold_completed`. Two guards keep the derivation honest: only
            // while the frames are fresh — a broadcast handle that goes
            // offline on its summary screen freezes these values forever, and
            // without the guard the card showed a permanent finished view
            // that neither dismissal nor the hold window could clear — and
            // never against a dismissed recap. Known residue: a mid-session
            // pause within the 0.9 tolerance flashes the finished view until
            // brushing resumes; pause and finish both read idle/no_sector
            // here, the distinguishing bits are masked off upstream. A
            // routine the entity does not report can only come from
            // `routine_length` in the config — without it, a longer routine
            // is measured against the 2-minute default. Older releases
            // deliver `success` directly and pass through unchanged.
            const summaryFresh =
                !SUPPORTED_INTEGRATIONS[entityIds.integration]?.broadcast
                || (Date.now() - Date.parse(
                    hass.states[statusEntityId]?.last_updated ?? '')) / 1000
                    < BROADCAST_SILENCE_SECONDS;
            if (sectorsAreUpstreamDecoded && sector === 'no_sector' && !active
                && summaryFresh && !this._holdDismissed
                && duration >= (routineLength || BRUSHING_DURATION) * 0.9) {
                sector = 'success';
            }
        } else if (routineLength > 0 && active && duration > 0) {
            const sectorDuration = routineLength / numSectors;
            // +1 because _parseRawSectorIndex expects 1-based values (OralB convention)
            const idx = Math.min(numSectors, Math.floor(duration / sectorDuration) + 1);
            sector = String(idx);
        } else if (routineLength > 0 && duration >= routineLength && duration > 0) {
            sector = 'success';
        } else {
            sector = 'no_sector';
        }

        // issue #4: while holding a finished session, present it as completed
        // (all zones done, final time) regardless of the now-idle live values.
        if (showCompleted) {
            sector = 'success';
        }
        // A recap that is not on screen takes the session with it. A Sonicare
        // freezes its duration once a session ends and keeps reporting it, so
        // every reading derived from that duration outlives the session it
        // belongs to: the branches above read it as "all zones done", and the
        // timer goes on showing the time the handle stopped at. Both stayed
        // after the × cleared the badge, once the hold window ran out, and on
        // a card opened fresh with that reading already standing.
        //
        // Asked of the recap itself rather than of the reason it is gone, so
        // that every way of losing it is covered. `hold_completed: false` is
        // not one of them: that switches the banner off and says nothing
        // about the session, which the card still shows.
        const sessionWithheld = holdCompleted && !active && !showRecap;
        if (sessionWithheld) {
            sector = 'no_sector';
        }
        // The timer is the one place this shows a reading straight from an
        // entity, so for a few seconds the card prints 0:00 while the sensor
        // behind it still reads 51 - until the handle zeroes it itself. The
        // card is early there, not wrong: the session is not on screen, and
        // nothing else about it is either.
        const displayDuration = sessionWithheld
            ? 0
            : showRecap ? rec.duration : duration;

        // Computed values
        const defaultOrder = numSectors === 6 ? SEXTANT_ZONES : QUADRANT_ZONES;
        const sectorOrder = config.sector_order?.length === numSectors
            ? config.sector_order
            : defaultOrder;
        // Sonicare reports anatomical sectors including revisits (White+,
        // Gum Health), so a zone already finished must stay finished when the
        // reading jumps back. Passed to the resolver as behaviour rather than
        // as an integration name.
        const allowsRevisits = entityIds.integration === 'philips_sonicare_ble'
            && routineLength > 0;
        const resolved = resolveSector(this._sectorState(), {
            sector,
            active,
            zoneCount: sectorOrder.length,
            duration,
            routineLength,
            allowsRevisits,
            sectorsAreUpstreamDecoded,
        });
        this._applySectorState(resolved.state);
        const correctedIndex = resolved.index;
        const targetDuration = routineLength || BRUSHING_DURATION;
        // What a recap is measured against: the routine that ran, not the one
        // set now. Switching mode after brushing would otherwise redraw the
        // session against a different length - a 3:20 Gum Health run suddenly
        // reported as 32% of a 2:00 Clean. Falls back to the live reading
        // where the session never recorded one.
        const recapTarget = (showRecap && rec.target) || targetDuration;
        this._live = { duration: displayDuration, target: recapTarget };
        // A session shown with its touch-ups: the longest part, and the rest.
        const split = showRecap && !sessionWithheld ? touchUpSplit(rec) : null;
        const touchUp = split ? { first: split.main, rest: split.rest } : null;
        // A session that stopped early, with no zones to show for it. The
        // card only knows which zones were brushed if it was open at the
        // time - reload the page and that is gone, while the recap itself
        // survives in the reading or the record. The badge then said "4 of 6
        // zones finished" over a ring with nothing marked at all.
        //
        // The count is the one the badge prints, worked out the same way, so
        // the two cannot disagree. Which zones those were is the routine's
        // order, which is what the card already assumes for every handle
        // that reports no sectors of its own. Only where nothing was
        // observed: a session the card did watch keeps what it saw, revisits
        // and all.
        //
        // Zeroed where the session is withheld: on a handle that allows
        // revisits the count is worked out from the running duration and not
        // from `sector`, so clearing the sector alone left every zone marked.
        // The two cases cannot overlap - `showAborted` needs a recap on
        // screen, `sessionWithheld` needs none.
        // A session opened from the week or the day that is not the one the
        // handle last reported: the zones and "complete" the live reading
        // holds belong to that other session. A 0:20 from days ago showed
        // the whole ring green because the newest session was complete.
        // Its own zones come from its length, as for any unwatched session.
        const foreignRec = !!borrowed && !(this._completed
            && Math.abs(borrowed.endedAt - this._completedAt)
                <= this.constructor.RECORD_CLOCK_SLACK_MS);
        const shownSector = foreignRec ? (rec.isFull ? 'success' : null) : sector;
        const doneCount = sessionWithheld
            ? 0
            : foreignRec
                ? (rec.isFull ? sectorOrder.length : Math.min(sectorOrder.length,
                    Math.floor(displayDuration / (recapTarget / sectorOrder.length))))
            : showAborted && !resolved.doneCount
                ? Math.min(sectorOrder.length,
                    Math.floor(displayDuration / (recapTarget / sectorOrder.length)))
                : resolved.doneCount;
        const shownIndex = foreignRec ? -1 : correctedIndex;
        const sectorClassData = this._getSectorData(shownSector, shownIndex, sectorOrder, doneCount);
        const sectorLabel = this._getSectorLabel(shownSector, shownIndex, sectorOrder);
        const isSuccess = shownSector === 'success';
        // The zones the brush rated itself take the place of those worked out
        // from the time.
        const zones = showRecap && !sessionWithheld ? this._zonesFor(hass, rec) : null;
        const brushHeard = !active && this._awaiting(hass);
        // Said in the place of the newest session's banner, so not over what
        // somebody has just picked there; the week and today cards have none.
        const awaiting = brushHeard && !showRecap && !showCharging && !historyCard
            && !this._pick && !this._give && !this._giveDone;
        const batteryColor = batteryUnavailable ? 'muted' : this._getBatteryChipColor(batteryLevel);
        const statusCharging = status === 'charging' || status === 'charge';
        // Most handles say so in their status; oclean_ble has a charging
        // sensor of its own instead. Only the battery glyph takes that one:
        // a handle reporting "charging" is awake and talking, a charging
        // sensor that holds its last value says nothing about the link.
        const batteryIsCharging = statusCharging
            || (!!entityIds.charging && hass.states[entityIds.charging]?.state === 'on');
        const batteryIconName = batteryUnavailable ? 'mdi:battery-unknown' : this._getBatteryIcon(batteryLevel, batteryIsCharging);
        const pressureColor = this._getPressureColor(pressure);
        const pressureClass = this._getPressureClass(pressure);
        const intensityColor = this._getIntensityColor(intensity);
        // oclean_ble names a programme it does not know by its number.
        const modeUnavailable = mode === 'unavailable' || mode === 'unknown' || mode === 'N/A'
            || (entityIds.integration === 'oclean_ble' && /^\d+$/.test(mode));
        const modeMissing = (!entityIds.mode && !entityIds.mode_select)
            || (modeUnavailable && entityIds.integration === 'oclean_ble');
        const modeIcon = modeUnavailable ? 'mdi:brush-variant' : this._getModeIcon(mode);
        const modeLabel = modeUnavailable ? '–' : this._getModeLabel(mode);
        const progressPct = showCompleted
            ? 100
            : Math.min(100, Math.round(displayDuration / recapTarget * 100));
        // The bar is divided by the routine's own steps where they are
        // known, and by the zone count everywhere else. Deliberately not
        // `numSectors`, which counts zones and is right for the ring, the
        // zone order and the "x of y" sentence - only the bar is about
        // pacing. `num_sectors` in the configuration overrides the zone
        // count for those, not this: how often the handle buzzes is the
        // handle's business, not a display setting.
        const segmentSeconds = (showRecap
            ? rec.stepSeconds || liveStepSeconds
            : liveStepSeconds)
            || Array.from({ length: numSectors || 1 }, () => 1);
        const segmentTotal = segmentSeconds.reduce((sum, value) => sum + value, 0);
        // The time-based fill, sliced into one sub-bar per step so the
        // boundaries are visible - and each sub-bar as wide as its step is
        // long, so an uneven routine draws uneven segments.
        let elapsedShare = 0;
        const segments = segmentSeconds.map((seconds) => {
            const start = elapsedShare / segmentTotal;
            elapsedShare += seconds;
            const end = elapsedShare / segmentTotal;
            return { seconds, pct: Math.max(0, Math.min(100, (progressPct / 100 - start) / (end - start) * 100)) };
        });
        const statusKey = 'status_' + statusSlug;
        const displayStatus = t(hass, statusKey) !== statusKey
            ? t(hass, statusKey)
            : status.replace(/_/g, ' ');
        const pressureKey = 'pressure_' + String(pressure).toLowerCase();
        const displayPressure = t(hass, pressureKey) !== pressureKey
            ? t(hass, pressureKey)
            : pressure.replace(/_/g, ' ');
        const intensityKey = 'intensity_' + String(intensity).toLowerCase();
        const displayIntensity = t(hass, intensityKey) !== intensityKey
            ? t(hass, intensityKey)
            : intensity.replace(/_/g, ' ');
        // A brush just heard from is there, whenever it was last read.
        const btConnected = brushHeard || handleIsPresent({
            integration: entityIds.integration,
            connectionState: entityIds.ble_connected
                ? hass.states[entityIds.ble_connected]?.state ?? 'off' : null,
            status,
            lastUpdated: entityIds.last_sync
                ? hass.states[entityIds.last_sync]?.state
                : statusEntityId ? hass.states[statusEntityId]?.last_updated : null,
            now: Date.now(),
        });
        const btActive = active || statusCharging;
        // Stored sessions being read: a sync shown below, or only the
        // session that just ended, which shows nothing else.
        const historyAttrs = entityIds.session_history
            ? hass.states[entityIds.session_history]?.attributes || {} : {};
        const btReading = !!(historyAttrs.syncing || historyAttrs.fetching);
        // Charging station (oralb_live): the handle talks through an iO Sense
        // instead of holding its single BLE slot for us. Both facts sit on the
        // main entity, so no extra entity lookup is needed. Deliberately not a
        // health signal — an idle station is the normal state between sessions,
        // and losing it only degrades the integration to advertisements.
        const baseAttrs = hass.states[entityIds.base_entity]?.attributes || {};
        const hasCharger = !!baseAttrs.charger_address;
        const viaCharger = baseAttrs.data_source === 'charger_bridge';

        // Its record, with the pressure, may still be on its way from the
        // handle. An older one opened from the day views has all it will get.
        const recapReading = !dailyView
            && (!opened || (this._completed && rec.at === this._completedAt))
            ? this._readingSign(hass) : '';
        // Age line under the done badge ("2 h ago") — a held recap must not
        // read as a just-finished session the next morning. Ticks via the
        // existing 1 s interval.
        const completedAgo = showRecap && rec.at > 0 ? this._ageText(hass, rec.at) : '';

        // The relative time answers "recently or not", which is what the
        // badge is for. When that is not enough - was it this morning or
        // last night - the exact time is one hover away rather than a
        // second line nobody reads.
        const completedAtLabel = showRecap && rec.at > 0
            ? formatDateTime(hass, rec.at)
            : '';
        // Where the recap came from. The three sources differ in what they
        // are worth - one was watched happening, one was worked out from
        // recorded history, and one is the brush's own record - and that is
        // worth being able to find out when a reading surprises somebody.
        const completedSourceLabel = showRecap
            ? t(hass, {
                device: rec.fromStore
                    ? 'recap_source_device' : 'recap_source_counted',
                history: 'recap_source_history',
                reading: 'recap_source_reading',
            }[rec.source] || 'recap_source_live')
            : '';

        // ---- Configurable property placement (chips + corners) ----
        const layout = resolveLayoutForDevice(this._normalizeLayout(config), entityIds);
        const POS_CLASS = { top_left: 'tl', top_right: 'tr', bottom_left: 'bl', bottom_right: 'br' };
        const brushheadPct = brushheadWear !== null ? Math.round(100 - brushheadWear) : null;
        const scoreState = entityIds.score ? hass.states[entityIds.score]?.state : null;
        const scoreAvailable = scoreState && scoreState !== 'unavailable' && scoreState !== 'unknown';
        // Star shape and colour both step with the score so the icon still
        // reads in the compact layout (non-numeric scores keep the
        // neutral full gold star).
        const scoreNum = parseFloat(scoreState);
        const scoreTier = !scoreAvailable || isNaN(scoreNum) || scoreNum >= 85 ? 2
            : scoreNum >= 60 ? 1 : 0;
        const scoreIcon = ['mdi:star-outline', 'mdi:star-half-full', 'mdi:star'][scoreTier];
        const scoreColor = ['red', 'amber', 'gold'][scoreTier];

        // The handle's own display face, latched at the end of the session and
        // shown in the done badge. Undecoded values carry `code` and render a
        // question mark with the raw value, so users can report what their
        // handle actually showed (issue #20).
        // The badge's glyph slot holds whichever verdict the handle gave. The
        // two can never collide - the face is oralb_live, the score is Xiaomi -
        // so they share the place rather than competing for it. That is also
        // why show_verdict is a plain on/off and not a choice between the two:
        // on any given device there is only ever one candidate, so "show the
        // face instead of the score" would be a setting with nothing to switch.
        const showVerdict = showRecap && config.show_verdict !== false;
        // A handle that shows no face of its own can still be given a verdict,
        // but it has to be ours rather than the device's - computed from what
        // the session was, and said to be ours on the badge.
        //
        // Measured against the routine rather than in absolute seconds: two
        // minutes is a whole session on one handle and half of one on
        // another. Pressure only ever lowers the verdict - brushing gently is
        // not an achievement, brushing hard is a fault.
        // Not where the device already gives a verdict of its own - a face
        // from the handle or a score from the integration. They share this
        // one slot on the badge, and a computed opinion must not push a
        // reported fact out of it.
        // Only for a recap read from the handle's own record. That is where
        // the two things a verdict needs actually are - the routine this
        // session ran and how much of it was brushed too hard - and a
        // rebuild from recorder rows knows neither.
        // How far the session got is enough for a verdict on its own; how
        // hard it was brushed is what sharpens the top of the scale.
        //
        // The best face is reserved for the pressure reading, because it is
        // the one thing the clock cannot say: "ran its course" and "ran its
        // course and was brushed gently" are different sessions, and only
        // the second deserves the best of four faces. Without the reading
        // the card gives the best its data supports rather than the best
        // there is - and never praises a session brushed hard throughout for
        // having lasted, which is what a duration-only top mark would do.
        const { recapFace, recapScore, recapPressure, badgeToneClass } =
            this._verdictOf(hass, rec, targetDuration, showVerdict, showAborted);

        // Brush head type (issue #13): the type sensor carries the short
        // family name as an attribute - one source for every head type.
        // Integrations without it get the full formatted enum text (two-line).
        // Hidden while no head is attached (state unknown), matching the wear
        // reading.
        const headTypeState = entityIds.brushhead_type ? hass.states[entityIds.brushhead_type] : null;
        const headTypeAttrs = headTypeState?.attributes || {};
        // A head not on the handle has its kind from the list, which spells
        // family and letter as one: "Clean (C)".
        const myType = headOnHandle ? null
            : /^(.*?)(?: \(\w\))?$/.exec(this._headTypeName(hass, myHead?.type));
        const headTypeLabel = myType ? myType[1] || null : headTypeState
                && headTypeState.state !== 'unavailable' && headTypeState.state !== 'unknown'
            ? (headTypeAttrs.family_name
                || (hass.formatEntityState ? hass.formatEntityState(headTypeState) : headTypeState.state))
            : null;
        const headTypeWrap = headTypeLabel && !myType && !headTypeAttrs.family_name;
        // Quieter while it is not on the handle, in the colour of its wear.
        const headAway = headOnHandle ? '' : 'head-away';
        const headTitle = headOnHandle ? '' : t(hass, 'heads_off_handle');
        const showHead = (entity) => (headOnHandle ? this._showMoreInfo(entity) : this._toggleHeads(true));

        // Shared brush-head glyph (chip icon and corner marker): the head
        // capsule in side view — bristles sticking out sideways, the typical
        // Sonicare silhouette. The fill steps in quarters instead of tracking
        // the exact percentage: at icon size a continuous fill is unreadable,
        // discrete jumps are not.
        // Head value display (issue #14): % remaining (default), % used, or
        // the integration's estimated sessions left. Sessions fall back to
        // remaining when the sensor is missing or unreadable; the glyph fill
        // and colour always follow wear.
        const headSessionsRaw = entityIds.brushhead_sessions && headOnHandle
            ? parseInt(hass.states[entityIds.brushhead_sessions]?.state)
            : NaN;
        const headValue = config.head_display === 'used' && brushheadWear !== null
            ? `${Math.round(brushheadWear)}%`
            : config.head_display === 'sessions' && Number.isFinite(headSessionsRaw)
                ? `${headSessionsRaw}×`
                : `${brushheadPct}%`;
        const bhSteps = brushheadPct > 75 ? 4 : brushheadPct > 50 ? 3 : brushheadPct > 25 ? 2 : 1;
        const bhClipY = 30 - bhSteps * 7.5;
        const bhColor = this._getBrushheadColor(brushheadWear);
        const bhFill = TIER_COLOR[bhColor];
        // Both shapes of the head glyph, told apart by what fills it. The wear
        // reading fills to its percentage; a countdown fills to its tier,
        // because Oral-B reports no lifetime total to take a proportion of.
        // `fill` of null would draw the bare capsule, which nothing asks
        // for: an unfilled glyph reads as a worn head.
        const headSvg = (fill = bhFill, steps = bhSteps) => html`
            <svg viewBox="0 0 24 30" class="brushhead-svg">
                <defs>
                    <clipPath id="bh-fill-${this._bhClipId}-${steps}">
                        <rect x="0" y="${30 - steps * 7.5}" width="24" height="${steps * 7.5}"/>
                    </clipPath>
                </defs>
                <path d="M11,5 C11,1.5 13,0 15.5,0 C18,0 20,1.5 20,5 L20,25 C20,28.5 18,30 15.5,30 C13,30 11,28.5 11,25 Z" fill="none" stroke="var(--secondary-text-color, #888)" stroke-width="2"/>
                <path d="M11,5 C11,1.5 13,0 15.5,0 C18,0 20,1.5 20,5 L20,25 C20,28.5 18,30 15.5,30 C13,30 11,28.5 11,25 Z" fill="${fill || 'none'}" opacity="0.8" clip-path="url(#bh-fill-${this._bhClipId}-${steps})"/>
                <line x1="10.5" y1="4" x2="3" y2="4" stroke="var(--secondary-text-color, #888)" stroke-width="1.7"/>
                <line x1="10.5" y1="8" x2="2.5" y2="8" stroke="var(--secondary-text-color, #888)" stroke-width="1.7"/>
                <line x1="10.5" y1="12" x2="3" y2="12" stroke="var(--secondary-text-color, #888)" stroke-width="1.7"/>
                <line x1="10.5" y1="16" x2="4.5" y2="16" stroke="var(--secondary-text-color, #888)" stroke-width="1.7"/>
            </svg>`;

        // What the two counters show and how urgently. The thresholds are on
        // the remainder itself, not on a percentage of anything: "under three
        // days left" is a statement about what is left and needs no lifetime
        // total, which is exactly what makes it honest here.
        // Inclusive at both edges of the warning band: exactly fourteen days
        // left is the last day of the fortnight, not the first day past it,
        // and exactly three is the day the warning is for.
        const refillColor = (value, warn, bad) =>
            value < bad ? 'red' : value <= warn ? 'amber' : 'green';
        const daysColor = refillDays === null ? 'green' : refillColor(refillDays, 14, 3);
        const hoursColor = refillHours === null ? 'green' : refillColor(refillHours, 2, 0.5);
        // The handle reports fractions the sensor passes through untouched
        // (4.98916666666667 h). One decimal while that still says something,
        // whole hours once it does not.
        const daysValue = refillDays === null ? '' : `${Math.round(refillDays)} d`;
        const hoursValue = refillHours === null
            ? ''
            : `${refillHours < 10 ? formatDecimal(hass, refillHours, 1) : Math.round(refillHours)} h`;
        const batteryTimeValue = batteryMinutes === null ? '' : formatBatteryTime(batteryMinutes, hass);
        // Oral-B Live marks the estimate as assumed after a restart and while
        // the brush sleeps, which is most of the time between sessions. Hidden
        // it would hardly ever be seen; greyed it is the last known value.
        const batteryTimeColor = entityIds.battery_time
            && batteryTimeAssumed(hass.states[entityIds.battery_time]) ? 'muted' : batteryColor;
        // One slot, two shapes: a wear percentage where the handle reports
        // one, otherwise Oral-B's day counter. Never both — no handle offers
        // both, and the label says which is on screen.
        const headIsCountdown = brushheadPct === null && refillDays !== null;
        const headEntity = headIsCountdown ? entityIds.head_age || entityIds.refill_days : entityIds.brushhead_wear;
        // Where the handle counts from a reset, the reading opens it.
        const canResetHead = (headIsCountdown || !!entityIds.head_changed) && !!entityIds.head_reset
            && !!hass.states[entityIds.head_reset] && hass.states[entityIds.head_reset].state !== 'unavailable';
        // A question left open is not answered later, and brushing ends it.
        if (this._reset && !this._resetting && (active || (!canResetHead && this._reset.step === 'ask'))) this._reset = null;
        // A brush that waits for the day of its head asks by itself, until it
        // is told or the question is put away. Nobody looks for a new reading.
        const headAsks = canResetHead && !historyCard && hass.states[entityIds.head_changed]?.state === 'unknown'
            && [...layout.chips, ...Object.values(layout.corners)].includes('brush_head');
        if (headAsks && !active && !this._reset && !this._headAskedBefore()) this._reset = { step: 'info', asked: true };
        if (!headAsks && this._reset?.asked) this._reset = null;
        const openHead = () => (canResetHead ? this._toggleReset() : showHead(headEntity));
        const headCaret = canResetHead ? html`<span class="mode-caret"> ${this._reset ? '▴' : '▾'}</span>` : '';
        const headLabel = t(hass, headIsCountdown ? 'chip_head_days' : 'chip_head');
        // Nothing counted yet: a dash, which opens the panel to begin.
        const headUnset = !headIsCountdown && brushheadPct === null && canResetHead;
        const headShown = headIsCountdown ? daysValue : headAsks ? '+' : headUnset ? '–' : headValue;
        const headColor = headIsCountdown ? daysColor : headAsks ? 'blue' : headUnset ? 'muted' : bhColor;
        // The countdown fills to its tier: three quarters, two, one. The
        // handle reports only what is left, never the total, so a proportion
        // would need a scale invented for it - and the tiers are the scale
        // the card already stands behind, stated once as colour and once as
        // height. Never full, which would read as a fresh head, and never
        // empty, which would read as a spent one.
        const countdownSteps = { green: 3, amber: 2, red: 1 };
        const headGlyph = () => (headIsCountdown
            ? headSvg(TIER_COLOR[daysColor], countdownSteps[daysColor])
            : headUnset ? headSvg(null, 0) : headSvg(bhFill));
        const headAvailable = headIsCountdown || brushheadPct !== null || headUnset;

        // A property rendered as a full chip. Returns '' when the reading is
        // absent on this device, so the slot collapses instead of showing '–'.
        const chipEl = (prop) => {
            switch (prop) {
                case 'battery':
                    if (!entityIds.battery) return '';
                    return html`<div class="chip" role="button" tabindex="0" @click="${() => this._showMoreInfo(entityIds.battery)}">
                        <div class="chip-icon ${batteryColor}"><ha-icon icon="${batteryIconName}"></ha-icon></div>
                        <span class="chip-label">${t(hass, 'chip_battery')}</span>
                        <div class="chip-value ${batteryColor}">${batteryUnavailable ? '–' : html`${batteryLevel}%`}</div>
                    </div>`;
                case 'pressure':
                    if (!pressureEntity) return '';
                    return html`<div class="chip" role="button" tabindex="0" @click="${() => this._showMoreInfo(pressureEntity)}">
                        ${this._pressureBars(pressureClass)}
                        <span class="chip-label">${t(hass, 'chip_pressure')}</span>
                        <div class="chip-value ${pressureColor}">${displayPressure}</div>
                    </div>`;
                case 'intensity':
                    if (!intensityEntity) return '';
                    return html`<div class="chip" role="button" tabindex="0" @click="${() => this._showMoreInfo(intensityEntity)}">
                        <div class="chip-icon ${intensityColor}">${this._intensityDial(intensity)}</div>
                        <span class="chip-label">${t(hass, 'chip_intensity')}</span>
                        <div class="chip-value ${intensityColor}">${displayIntensity}</div>
                    </div>`;
                case 'mode':
                    if (modeMissing) return '';
                    return html`<div class="chip mode-chip-wrap ${canSelectMode ? 'selectable' : ''}" role="button" tabindex="0" @click="${(e) => this._handleModeChipClick(e)}">
                        <div class="chip-icon ${modeUnavailable ? 'muted' : 'blue'}"><ha-icon icon="${modeIcon}"></ha-icon></div>
                        <span class="chip-label">${t(hass, 'chip_mode')}</span>
                        <div class="chip-value ${modeUnavailable ? '' : 'blue'}">${modeLabel}${canSelectMode ? html`<span class="mode-caret"> ▾</span>` : ''}</div>
                        ${this._showModeDropdown && canSelectMode ? html`
                            <div class="dropdown-backdrop" @click="${(e) => {
                                e.stopPropagation();
                                this._closeModeDropdown();
                            }}"></div>
                            <div class="mode-dropdown${this._modeDropdownUp ? ' up' : ''}${this._modeDropdownStart ? ' start' : ''}" style="${this._modeDropdownShift ? `margin-${this._modeDropdownStart ? 'left' : 'right'}: -${Math.round(this._modeDropdownShift)}px` : ''}">
                                ${modeOptions.map(opt => html`
                                    <div class="mode-option ${opt === mode ? 'active' : ''}" role="button" tabindex="0"
                                         @click="${(e) => { e.stopPropagation(); this._selectMode(opt); }}">
                                        <ha-icon icon="${this._getModeIcon(opt)}"></ha-icon>
                                        <span>${this._getModeLabel(opt)}</span>
                                    </div>
                                `)}
                            </div>
                        ` : ''}
                    </div>`;
                case 'score':
                    if (!scoreAvailable) return '';
                    return html`<div class="chip" role="button" tabindex="0" @click="${() => this._showMoreInfo(entityIds.score)}">
                        <div class="chip-icon ${scoreColor}"><ha-icon icon="${scoreIcon}"></ha-icon></div>
                        <span class="chip-label">${t(hass, 'chip_score')}</span>
                        <div class="chip-value ${scoreColor}">${scoreState}</div>
                    </div>`;
                case 'brush_head':
                    if (!headAvailable) return '';
                    return html`<div class="chip ${headAway}" title="${headTitle}" role="button" tabindex="0" @click="${openHead}">
                        <div class="chip-icon">${headGlyph()}</div>
                        <span class="chip-label">${headLabel}</span>
                        <div class="chip-value prose ${headColor}">${headShown}${headCaret}</div>
                    </div>`;
                case 'head_time':
                    if (refillHours === null) return '';
                    return html`<div class="chip" role="button" tabindex="0" @click="${() => this._showMoreInfo(entityIds.refill_brushing_time)}">
                        <div class="chip-icon">${headSvg(TIER_COLOR[hoursColor], countdownSteps[hoursColor])}</div>
                        <span class="chip-label">${t(hass, 'chip_head_time')}</span>
                        <div class="chip-value prose ${hoursColor}">${hoursValue}</div>
                    </div>`;
                case 'battery_time':
                    if (batteryMinutes === null) return '';
                    return html`<div class="chip" role="button" tabindex="0" @click="${() => this._showMoreInfo(entityIds.battery_time)}">
                        <div class="chip-icon ${batteryTimeColor}"><ha-icon icon="mdi:battery-clock"></ha-icon></div>
                        <span class="chip-label">${t(hass, 'chip_battery_time')}</span>
                        <div class="chip-value prose ${batteryTimeColor}">${batteryTimeValue}</div>
                    </div>`;
                case 'head_type':
                    if (!headTypeLabel) return '';
                    return html`<div class="chip named ${headAway}" title="${headTitle}" role="button" tabindex="0" @click="${() => showHead(entityIds.brushhead_type)}">
                        <div class="chip-icon"><ha-icon icon="mdi:toothbrush"></ha-icon></div>
                        <span class="chip-label">${t(hass, 'chip_head_type')}</span>
                        <div class="chip-value prose ${headTypeWrap ? 'wrap' : ''}">${headTypeLabel}</div>
                    </div>`;
                default:
                    return '';
            }
        };

        // A property rendered as a compact corner marker (icon + label + value).
        // brush_head keeps its richer fill glyph; everything else is icon+value.
        const cornerEl = (pos, prop) => {
            const cls = POS_CLASS[pos];
            if (prop === 'brush_head') {
                if (!headAvailable) return '';
                return html`<div class="card-corner ${cls} brushhead-indicator ${headAway}" title="${headTitle}" role="button" tabindex="0" @click="${openHead}">
                    ${headGlyph()}
                    <span class="corner-lbl">${headLabel}</span>
                    <span class="corner-val ${headColor}">${headShown}${headCaret}</span>
                </div>`;
            }
            if (prop === 'head_time') {
                if (refillHours === null) return '';
                return html`<div class="card-corner ${cls} brushhead-indicator" role="button" tabindex="0" @click="${() => this._showMoreInfo(entityIds.refill_brushing_time)}">
                    ${headSvg(TIER_COLOR[hoursColor], countdownSteps[hoursColor])}
                    <span class="corner-lbl">${t(hass, 'chip_head_time')}</span>
                    <span class="corner-val ${hoursColor}">${hoursValue}</span>
                </div>`;
            }
            const marker = (entityId, icon, colorClass, label, value, open = () => this._showMoreInfo(entityId), extra = '', title = '') => html`
                <div class="card-corner ${cls} ${extra}" title="${title}" role="button" tabindex="0" @click="${open}">
                    <ha-icon class="corner-ico ${colorClass}" icon="${icon}"></ha-icon>
                    <span class="corner-lbl">${label}</span>
                    <span class="corner-val ${colorClass}">${value}</span>
                </div>`;
            // Same marker, but for the readings the card draws itself rather
            // than picking from MDI.
            const glyphMarker = (entityId, glyph, colorClass, label, value) => html`
                <div class="card-corner ${cls}" role="button" tabindex="0" @click="${() => this._showMoreInfo(entityId)}">
                    <span class="corner-ico ${colorClass}">${glyph}</span>
                    <span class="corner-lbl">${label}</span>
                    <span class="corner-val ${colorClass}">${value}</span>
                </div>`;
            switch (prop) {
                case 'battery':
                    if (!entityIds.battery) return '';
                    return marker(entityIds.battery, batteryIconName, batteryColor, t(hass, 'chip_battery'), batteryUnavailable ? '–' : html`${batteryLevel}%`);
                case 'battery_time':
                    if (batteryMinutes === null) return '';
                    return marker(entityIds.battery_time, 'mdi:battery-clock', batteryTimeColor, t(hass, 'chip_battery_time'), batteryTimeValue);
                case 'pressure':
                    if (!pressureEntity) return '';
                    return glyphMarker(pressureEntity, this._pressureBars(pressureClass),
                        pressureColor, t(hass, 'chip_pressure'), displayPressure);
                case 'intensity':
                    if (!intensityEntity) return '';
                    return glyphMarker(intensityEntity, this._intensityDial(intensity),
                        intensityColor, t(hass, 'chip_intensity'), displayIntensity);
                case 'mode':
                    if (modeMissing) return '';
                    return marker(entityIds.mode_select || entityIds.mode, modeIcon, modeUnavailable ? 'muted' : 'blue', t(hass, 'chip_mode'), modeLabel);
                case 'score':
                    if (!scoreAvailable) return '';
                    return marker(entityIds.score, scoreIcon, scoreColor, t(hass, 'chip_score'), scoreState);
                case 'head_type':
                    if (!headTypeLabel) return '';
                    // Fallback labels ride 'wrap' through the colorClass slot:
                    // two-line value, no color. Short labels fit as-is.
                    return marker(entityIds.brushhead_type, 'mdi:toothbrush', headTypeWrap ? 'wrap' : '', t(hass, 'chip_head_type'), headTypeLabel, () => showHead(entityIds.brushhead_type), headAway, headTitle);
                default:
                    return '';
            }
        };

        // The week card is the week alone.
        const chipEls = historyCard ? [] : layout.chips.map(chipEl).filter(x => x !== '');
        const [topLeftEl, topRightEl, bottomLeftEl, bottomRightEl] =
            ['top_left', 'top_right', 'bottom_left', 'bottom_right']
                .map(pos => layout.corners[pos] && !historyCard ? cornerEl(pos, layout.corners[pos]) : '');

        // Opened from the tile, the header holds the button back to it.
        const showHeader = config.show_header !== false || !!this._tileOpen;
        // Surface high-pressure warnings simultaneously in the header, around the
        // teeth, and at the timer for at-a-glance visibility while brushing.
        const pressingHard = active && !!pressureEntity && pressureClass === 'p-high';
        // Show active brush status in the header, or today's progress while idle
        // (unless the today view already displays it as its own heading).
        const todayOnScreen = dailyView && !showCharging && !this._dayAll && this._idleView(config) !== 'week';
        const restingNow = ['idle', 'standby', 'off', 'sleeping', 'sleep', 'charging', 'charge',
            'shutdown', 'background'].includes(String(statusSlug).toLowerCase());
        // A state Oral-B Live only retained says nothing about the handle now.
        const heard = btConnected && !(entityIds.integration === 'oralb_live' && baseAttrs.assumed_state === true);
        // The station holds the connection where the data comes through it.
        const near = heard && !viaCharger && !handleIsLinked({
            integration: entityIds.integration, liveConnection: baseAttrs.live_connection });
        const link = this._link(hass, entityIds, {
            bluetooth: !heard ? 'conn_bt_disconnected'
                : near ? 'conn_bt_near'
                : viaCharger ? (btActive ? 'conn_bt_charger_active' : 'conn_bt_charger_connected')
                : btReading ? 'conn_bt_reading'
                : btActive ? 'conn_bt_active' : 'conn_bt_connected',
            charger: !hasCharger ? '' : viaCharger ? 'conn_via_charger' : 'conn_charger_paired',
            connected: heard, near, reading: btReading, live: btConnected && btActive,
        });
        // The cards with days alone keep them on screen while the handle is being
        // connected, and say so in the header instead of a whole screen for it.
        const linking = historyCard && activity === 'initializing';
        if (linking) link.linking = true;
        // The warning stands alone: next to the status it was cut off on narrow cards.
        const headerState = pressingHard ? t(hass, 'week_legend_high')
            : linking ? t(hass, 'status_initializing')
            : !active && restingNow && dailySessions !== null && !todayOnScreen
                ? this._todayText(hass, dailySessions) : displayStatus;
        if (this._tileShown()) {
            const time = this._formatTime(displayDuration);
            if (active) {
                return this._renderTile(hass, { name: tileName, link, tone: pressingHard ? 'active hard' : 'active', warn: pressingHard,
                    line: pressingHard ? headerState : [sectorLabel, modeUnavailable ? '' : modeLabel].filter(Boolean).join(' · ') || displayStatus,
                    value: time, segments });
            }
            if (showRecap || isSuccess && !dailyView) {
                // The verdict takes the icon's place; the badges would cover part of it.
                return this._renderTile(hass, { name: tileName, link: recapFace || recapScore ? null : link,
                    tone: { aborted: 'warn', severe: 'hard' }[badgeToneClass] || 'good', face: recapFace, score: recapScore,
                    line: html`${t(hass, showAborted ? 'week_legend_stopped' : zones?.gaps ? 'gaps_title' : 'complete')}${recapPressure}`,
                    value: time, segments });
            }
            const level = batteryUnavailable ? NaN : Number(batteryLevel);
            const seenAt = this._seenAt(hass, entityIds, btConnected);
            const notice = tileNotice({ charging: chargingNow && linkUp && !(level > chargingUntil(config)),
                battery: level, headWear: brushheadWear, headDays: refillDays, seenAt, now: Date.now() });
            const count = dailySessions && this._todayCount(dailySessions);
            const todayLine = count && html`<span class="tile-wide">${t(hass, 'daily_today')} · </span>${
                t(hass, 'daily_count').replace('{n}', count.done).replace('{goal}', count.goal)}`;
            return this._renderTile(hass, { name: tileName, link,
                tone: { charging: 'good', battery: 'warn', head: 'warn' }[notice] || '',
                warn: notice === 'battery' || notice === 'head',
                line: notice === 'battery' ? t(hass, 'tile_battery_low')
                    : notice === 'head' ? t(hass, 'tile_head_worn')
                    : notice === 'silent' ? t(hass, 'tile_last_seen').replace('{time}', formatDaysAgo(hass, seenAt))
                    : notice === 'charging' ? displayStatus
                    : count && restingNow ? html`${todayLine}${count.today ? html`<span class="tile-wide">${
                        this._streakText(hass, dailySessions, Date.now())}</span>` : ''}`
                    : displayStatus,
                battery: (notice === 'battery' || notice === 'charging') && !batteryUnavailable
                    ? { icon: batteryIconName, text: `${Math.round(level)}%` } : null,
                pills: count ? this._tilePills(hass, count.today, count.goal, count.list, sectorOrder.length) : [] });
        }
        // Show the active zone above the timer, falling back to brush status when the header is hidden.
        const zoneText = zones?.gaps ? '' : sectorLabel || (showHeader ? '' : displayStatus);
        // Too much pressure colors the zone red and is named in the header. Without
        // either of the two it is named under the timer, in place of the target: a
        // line of its own would run into the teeth.
        const warnAtTimer = pressingHard && !(sectorLabel && showHeader);
        const timer = html`
            ${zoneText ? html`<span class="zone-label ${pressingHard ? 'hard' : isSuccess ? 'complete' : ''}">${zoneText}</span>` : ''}
            <div class="timer-display" title="${t(hass, 'session')}">
                ${this._formatTime(touchUp ? touchUp.first : displayDuration)}
            </div>
            <span class="timer-target ${warnAtTimer ? 'hard' : ''}">${warnAtTimer ? t(hass, 'week_legend_high')
                : touchUp
                // Not beside the target: "/ 2:00 + 0:35" reads as a target of 2:35.
                ? html`<span class="timer-touchup">+ ${this._formatTime(touchUp.rest)}</span>`
                : recapTarget > 0 ? `/ ${this._formatTime(recapTarget)}` : ''}</span>`;
        const openDuration = () => this._showMoreInfo(entityIds.duration);
        // 'none' drops the tooth ring for a large standalone timer (compact
        // panel setups); anything else renders the classic teeth graphic.
        const showTeeth = config.tooth_style !== 'none';
        // Chips: configurable via layout.chips (omitted when empty).
        const chipsOnTop = config.chips_position !== 'bottom';
        const chipsRow = chipEls.length ? html`
                <div class="chips-row${chipsOnTop ? '' : ' at-bottom'}${chipEls.length === 4 ? ' four-chips' : ''}" @keydown=${pressKey}>${chipEls}</div>` : '';

        return html`
            <ha-card class="${[readsEnglish(hass) && 'title-case', isWeekCard(config) && 'week-card', isTodayCard(config) && 'today-card'].filter(Boolean).join(' ')}" style="${this._cardStyle()}" ?data-resting=${!active}>
                <!-- Header -->
                ${showHeader ? html`
                <div class="card-header ${this._accentStyle() === 'header' ? 'tinted' : ''}">
                    ${this._headerTile(headerName, headerState, pressingHard ? 'active hard' : active ? 'active' : '', link)}
                    <div class="header-icons" @keydown=${pressKey}>
                        ${headPerson ? this._headButton(hass, person) : person ? this._orderButton(hass) : ''}
                        <svg class="more-info-btn" viewBox="0 0 24 24" fill="currentColor" stroke="none" role="button" tabindex="0"
                             @click="${() => this._showDeviceInfo()}">
                            <title>${t(hass, 'conn_device_info')}</title>
                            <circle cx="12" cy="5" r="1.5"/>
                            <circle cx="12" cy="12" r="1.5"/>
                            <circle cx="12" cy="19" r="1.5"/>
                        </svg>
                        ${this._tileCloseButton(hass)}
                    </div>
                </div>` : ''}

                ${headPerson ? this._headProgress(hass, btConnected) : ''}
                ${headPerson ? this._headPanel(hass, person, showHeader) : ''}
                ${person ? this._orderHint(hass, person) : ''}
                ${person && !headPerson ? this._orderPanel(hass) : ''}

                ${chipsOnTop ? chipsRow : ''}
                ${canResetHead && !historyCard ? this._resetPanel(hass, entityIds, headAgeDays) : ''}

                <!-- Tooth visual -->
                <div class="visual-area">
                    ${showCharging ? this._renderCharging(hass, Number(batteryLevel))
                    : dailyView && this._dayAll ? this._renderDayAll(hass, dailySessions, sectorOrder.length,
                        !!(entityIds.pressure_state || entityIds.pressure))
                    : dailyView ? (this._idleView(config) === 'week'
                        ? this._renderWeekPanel(hass, dailySessions, sectorOrder.length,
                            !!(entityIds.pressure_state || entityIds.pressure))
                        : this._renderDailyPanel(hass, dailySessions, sectorOrder.length))
                    : showTeeth ? html`
                    <div class="stage" @keydown=${pressKey}>
                        <div class="tooth-wrap ${isSuccess ? 'complete' : ''} ${pressingHard ? 'hard' : ''}">
                            ${zones ? ToothSVGZones(zones, this._zonesText(hass, zones, showCompleted))
                                : ToothSVG(sectorClassData, numSectors)}
                            <div class="center-info" role="button" tabindex="0" @click=${openDuration}>${timer}</div>
                        </div>
                        ${topLeftEl}${topRightEl}${bottomLeftEl}${bottomRightEl}
                    </div>` : html`
                    <div class="stage standalone" @keydown=${pressKey}>
                        <div>${topLeftEl}${bottomLeftEl}</div>
                        <div class="center-info standalone" role="button" tabindex="0" @click=${openDuration}>${timer}</div>
                        <div>${topRightEl}${bottomRightEl}</div>
                    </div>`}

                    ${/* Under the day views: the bottom markers, and without a
                         header a status that is out of the ordinary. */''}
                    ${!historyCard && (dailyView || showCharging) && (bottomLeftEl || bottomRightEl || !showHeader && !restingStatus) ? html`
                    <div class="status-row" @keydown=${pressKey}>
                        <div>${bottomLeftEl}</div>
                        <div class="status-main">${showHeader || restingStatus ? '' : displayStatus}</div>
                        <div>${bottomRightEl}</div>
                    </div>` : ''}

                    <div class="progress-wrap ${historyCard && !opened ? '' : active || isSuccess || showAborted ? 'visible' : ''} ${isSuccess ? 'complete' : ''} ${config.progress_size === 'bold' ? 'bar-bold' : config.progress_size === 'xl' ? 'bar-xl' : ''}">
                        ${zones ? this._zoneBar(zones) : html`
                        <div class="progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${progressPct}">
                            ${segments.map((segment) => html`<div class="progress-seg" style="flex-grow: ${segment.seconds}">
                                        <div class="progress-fill" style="width: ${segment.pct}%"></div>
                                    </div>`)}
                        </div>`}
                        ${zones ? this._zoneList(hass, zones) : ''}
                    </div>
                </div>

                <!-- Day views: the newest session's banner -->
                ${awaiting ? this._renderAwaiting(hass) : ''}
                ${dailyView && !awaiting && (!historyCard || this._giveDone || dailySessions?.some((s) => this._isPicked(s))) ? this._renderDailyStrip(hass, dailySessions, sectorOrder.length) : ''}

                <!-- Done badge -->
                <div class="done-badge ${(isSuccess || showAborted) && !(historyCard && !opened) ? 'show' : ''} ${badgeToneClass}">
                    ${showRecap && (!opened || (this._completed && rec.at === this._completedAt)) ? html`
                    <button class="done-dismiss"
                            @click=${() => this._dismissHold()}>&times;</button>` : ''}
                    <div class="done-body ${recapFace || recapScore ? '' : 'text-only'} ${dailyEnabled && showRecap ? 'tap' : ''}"
                         title="${dailyEnabled && showRecap ? t(hass, this._idleView(config) === 'week' ? 'week_back' : 'daily_back') : ''}"
                         role=${dailyEnabled && showRecap ? 'button' : nothing} tabindex=${dailyEnabled && showRecap ? 0 : nothing} @keydown=${pressKey}
                         @click=${dailyEnabled && showRecap ? () => this._closeDailySession() : null}>
                        ${recapFace ? html`
                        <div class="done-face">
                            <svg class="done-smiley ${recapFace.color}" viewBox="0 0 24 24"
                                 fill="currentColor">
                                ${recapFace.code
                                    ? html`<title>${t(hass, 'smiley_unknown_hint')}</title>`
                                    : recapFace.computed
                                    ? html`<title>${t(hass, 'verdict_computed')}</title>` : ''}
                                <path d="${recapFace.path}"/>
                            </svg>
                            ${recapFace.code
                                ? html`<span class="done-face-code">${recapFace.code}</span>` : ''}
                        </div>` : recapScore ? html`
                        <div class="done-face">
                            <ha-icon class="done-score ${recapScore.color}"
                                     icon="${recapScore.icon}"></ha-icon>
                            <span class="done-face-value ${recapScore.color}">${recapScore.value}</span>
                        </div>` : ''}
                        ${dailyEnabled && showRecap ? this._navIcon(
                            this._idleView(config) === 'week' ? NAV_ICONS.week : NAV_ICONS.today) : ''}
                        ${dailyEnabled && showRecap && !opened && this._completedAt > 0 ? (() => {
                            // How long the end screen still stands: a bar
                            // running down to the day view.
                            const total = this._summaryMs(config) / 1000;
                            const gone = Math.max(0, (Date.now() - this._summaryAnchor()) / 1000);
                            return total > 0 ? html`<span class="done-countdown" title="${t(hass, 'daily_back')}">
                                <span style="animation-duration: ${total}s; animation-delay: -${Math.min(gone, total).toFixed(1)}s"></span></span>` : '';
                        })() : ''}
                        <div class="done-text">
                            ${showAborted ? html`
                            <p><span title="${completedSourceLabel}">${t(hass, 'aborted_title')}</span>${completedAgo
                                ? html` <span class="done-age" title="${completedAtLabel}">(${completedAgo})</span>` : ''}</p>
                            <span>${zones ? this._zonesText(hass, zones, false) : t(hass, 'aborted_zones')
                                .replace('{x}', Math.min(numSectors || 4, Math.floor(
                                    displayDuration / (recapTarget / (numSectors || 4)))))
                                .replace('{y}', numSectors || 4)}${recapPressure}${recapReading}</span>` : html`
                            <p><span title="${completedSourceLabel}">${recapFace || recapScore || zones?.gaps ? '' : html`&#10003; `}${t(hass, zones?.gaps ? 'gaps_title' : 'done_title')}</span>${completedAgo
                                ? html` <span class="done-age" title="${completedAtLabel}">(${completedAgo})</span>` : ''}</p>
                            <span>${zones ? this._zonesText(hass, zones, true) : t(hass, 'done_zones')}${recapPressure}${recapReading}</span>`}
                        </div>
                    </div>
                </div>

                ${chipsOnTop ? '' : chipsRow}
            </ha-card>
        `;
    }

    /**
     * The daily view in place of the teeth: one ring per session today,
     * filled against the routine that session ran (green complete, amber
     * stopped early), a dashed ring for each session still to come.
     */
    // The brush on its charger: a battery filling up, with the level under it.
    // A tap puts it away until the brush next starts charging.
    _renderCharging(hass, level) {
        const pct = Number.isFinite(level) ? Math.max(0, Math.min(100, Math.round(level))) : 0;
        const full = pct >= 100;
        const bubbles = [
            { size: 3, top: 20, left: 15, dur: 2.5, delay: 0 },
            { size: 5, top: 45, left: 30, dur: 3, delay: 0.8 },
            { size: 2, top: 65, left: 50, dur: 2.2, delay: 1.5 },
            { size: 4, top: 35, left: 10, dur: 3.5, delay: 2 },
            { size: 3, top: 55, left: 40, dur: 2.8, delay: 0.4 },
        ];
        const label = full ? t(hass, 'charging_full') : t(hass, 'status_charging');
        return html`
            <div class="charging-wrap ${full ? 'full' : ''}" role="button" tabindex="0" aria-label="${label}: ${pct}%"
                @keydown=${pressKey} @click=${() => {
                this._chargingDismissed = true;
                this.requestUpdate();
            }}>
                <div class="charging-battery" role="img" aria-label="${label}: ${pct}%">
                    <div class="charging-cap"></div>
                    <div class="charging-body">
                        <div class="charging-liquid" style="width:${pct}%">
                            ${pct > 0 && !full ? html`<div class="charging-wave">
                                <div class="charging-wave-inner">
                                    <svg viewBox="0 0 14 200" preserveAspectRatio="none" style="width:14px;height:100%">
                                        <path d="M7,0 Q0,12.5 7,25 Q14,37.5 7,50 Q0,62.5 7,75 Q14,87.5 7,100 Q0,112.5 7,125 Q14,137.5 7,150 Q0,162.5 7,175 Q14,187.5 7,200 L0,200 L0,0 Z" fill="var(--charge-color)"/>
                                    </svg>
                                </div>
                            </div>` : ''}
                            ${full ? '' : html`<div class="charging-bubbles">
                                ${bubbles.map(b => html`<div class="charging-bubble"
                                    style="width:${b.size}px;height:${b.size}px;top:${b.top}%;left:${b.left}%;animation-duration:${b.dur}s;animation-delay:${b.delay}s"></div>`)}
                            </div>`}
                        </div>
                        <div class="charging-bolt">
                            <svg viewBox="0 0 24 24"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
                        </div>
                    </div>
                </div>
                <div class="charging-pct">${pct}%</div>
                <div class="charging-sub">
                    <span>${label}</span>
                    ${full ? '' : html`<span class="charging-dots" aria-hidden="true"><span class="charging-dot"></span><span class="charging-dot"></span><span class="charging-dot"></span></span>`}
                </div>
            </div>`;
    }

    _renderDailyPanel(hass, sessions, zones) {
        const page = this._dayPage || 0;
        const shown = this._shiftDay(startOfDay(Date.now()), page);
        const today = sessionsOnDay(sessions, shown);
        const own = today.filter((s) => !s.unsure);
        const goal = this._dailyGoal();
        const total = own.reduce((sum, s) => sum + s.duration, 0);
        const ring = (s) => this._dayRing(hass, s, zones);
        // The session going on right now, on today's page only (and only the
        // today card is on screen then).
        const live = this._liveSince && !page ? slotOf(this._liveSince, this._parts()) : null;
        return this._renderDailyRings(hass, sessions, ring, today, goal, total, shown, page, zones, live);
    }

    /** The session going on: the ring fills towards the routine, with its time. */
    _liveSlot(hass, path = null) {
        const { duration, target } = this._live;
        const c = 2 * Math.PI * 44;
        const frac = Math.min(1, duration / target);
        return html`<div class="daily-slot live"><svg class="daily-ring live" viewBox="0 0 120 120" role="img"
                aria-label="${t(hass, 'week_place_live')} · ${this._formatTime(duration)}">
                <circle cx="60" cy="60" r="44" class="daily-track"/>
                ${frac > 0 ? svg`<circle cx="60" cy="60" r="44" class="daily-arc"
                    stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - frac)}"
                    transform="rotate(-90 60 60)"/>` : ''}
                <text x="60" y="69" class="daily-ring-text">${this._formatTime(duration)}</text></svg>
            <span class="daily-when">${path ? this._partIcon(path) : ''}${t(hass, 'status_running')}</span></div>`;
    }

    _partIcon(path) {
        return html`<svg class="daily-part" viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>`;
    }

    /** One session as a ring, filled as far as it ran; an empty one dashed. */
    _dayRing(hass, s, zones) {
        {
            const r = 44;
            const c = 2 * Math.PI * r;
            if (!s) {
                return html`<svg class="daily-ring empty" viewBox="0 0 120 120" aria-hidden="true">
                    <circle cx="60" cy="60" r="${r}" class="daily-track dashed"/>
                    <text x="60" y="68" class="daily-ring-text">–</text></svg>`;
            }
            const v = classifySession(s.duration, s.target, zones);
            const frac = Math.min(1, s.duration / v.target);
            // Brushed too hard: framed amber, as the week frames its pill.
            const pv = pressureVerdict(s, this._pressureShare());
            const high = pv === 'high' || pv === 'firm';
            if (s.unsure) {
                return html`<svg class="daily-ring unsure" viewBox="0 0 120 120" role="img"
                        aria-label="${this._durationText(s)} · ${t(hass, unsureReason(s))}">
                    <circle cx="60" cy="60" r="${r}" class="daily-track dashed"/>
                    <text x="60" y="62" class="daily-ring-text">?</text>
                    <text x="60" y="84" class="daily-ring-touchup">${this._durationText(s)}</text></svg>`;
            }
            return html`<svg class="daily-ring ${v.full ? 'full' : 'stopped'}${s.tentative ? ' tentative' : ''}" viewBox="0 0 120 120"
                    role="img" aria-label="${this._durationText(s)} · ${t(hass, v.full ? 'week_legend_full' : 'week_legend_stopped')}${high ? ` · ${t(hass, pv === 'firm' ? 'week_pressure_firm' : 'week_pressure_high')}` : ''}">
                <!-- No mark for the newest: two rings and the line below say
                     which it is, and a second circle beside the red one read
                     as a double frame. -->
                ${high ? svg`<circle cx="60" cy="60" r="51.5" class="daily-high ${pv === 'firm' ? 'firm' : ''}"/>` : ''}
                <circle cx="60" cy="60" r="${r}" class="daily-track"/>
                <circle cx="60" cy="60" r="${r}" class="daily-arc"
                    stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - frac)}"
                    transform="rotate(-90 60 60)"/>
                ${touchUpSplit(s) ? svg`
                <text x="60" y="64" class="daily-ring-text">${this._formatTime(touchUpSplit(s).main)}</text>
                <text x="60" y="84" class="daily-ring-touchup">+ ${this._formatTime(touchUpSplit(s).rest)}</text>`
                : svg`<text x="60" y="69" class="daily-ring-text">${this._formatTime(s.duration)}</text>`}</svg>`;
        }
    }

    _renderDailyRings(hass, sessions, ring, today, goal, total, shown, page, zones, live) {
        // Twice a day - the default - is a morning and an evening, three times
        // has midday between them, the same places the week has: a session
        // goes where it was brushed, and a morning gone by unbrushed says so.
        // Any other goal keeps the rings in the order brushed.
        if (goal === this._parts().length) return this._renderDailyPlaces(hass, sessions, ring, zones, live);
        const own = today.filter((s) => !s.unsure);
        // The one going on takes the next free ring, or one more.
        const slots = Math.max(goal, own.length + (live ? 1 : 0)) + today.length - own.length;
        const items = [];
        for (let i = 0; i < slots; i++) {
            const s = today[i] || null;
            if (live && i === today.length) {
                items.push(this._liveSlot(hass));
                continue;
            }
            items.push(s
                ? html`<button class="${this._isPicked(s) ? 'daily-slot picked' : 'daily-slot'}"
                        @click=${() => this._pickSession(s)}>
                        ${ring(s)}<span class="daily-when">${formatClock(hass, s.endedAt)}</span></button>`
                : html`<div class="daily-slot">${ring(null)}<span class="daily-when">&nbsp;</span></div>`);
        }
        return html`<div class="daily-panel">
            <div class="daily-head">${(() => {
                const nav = this._dayNav(hass, shown, page);
                return this._viewHead('', nav.title, html`${this._countText(hass, 'daily_count', own, goal, zones)}${own.length
                    ? html` · ${this._formatTime(total)}` : ''}`, nav.buttons);
            })()}</div>
            <div class="daily-rings">${items}</div>
            ${this._legendPanel(hass, this._legendMarks, false, ['open'])}
        </div>`;
    }

    /** Today as the week has it: a ring for each part of the day. */
    _renderDailyPlaces(hass, sessions, ring, zones, live) {
        const now = Date.now();
        const parts = this._parts();
        // The day still being brushed: until 3 o'clock that is yesterday's
        // evening. Paged back, the day that many before it.
        const page = this._dayPage || 0;
        const day = this._shiftDay(slotOf(now).day, page);
        const list = (sessions || []).filter((s) => slotOf(sessionStart(s)).day === day);
        const own = list.filter((s) => !s.unsure);
        const last = own.length ? own.reduce((a, b) => (b.endedAt > a.endedAt ? b : a)) : null;
        const fresh = last && !page && this._placeOpen(last) ? last : null;
        // The today card shows its places before there is anything to put in them.
        const [today] = weekSlots(list, [day], now, sessions ? this._daily?.coverage || -Infinity : Infinity,
            fresh ? fresh.endedAt : null, this.constructor.RECORD_CLOCK_SLACK_MS,
            (s) => classifySession(s.duration, s.target, zones).full, this._partsOff(), parts);
        const places = parts.map(({ part }) => today[part]);
        const total = own.reduce((sum, s) => sum + s.duration, 0);
        const item = (p, path, part) => {
            const running = live && live.day === day && `week_${live.part}` === part ? this._liveSlot(hass, path) : '';
            // A second time the same morning gets a ring of its own.
            if (running) return p.session ? html`${place(p, path, part)}${running}` : running;
            return place(p, path, part);
        };
        const place = (p, path, part) => {
            const label = html`<span class="daily-when">${this._partIcon(path)}${p.session
                ? formatClock(hass, p.session.endedAt)
                : t(hass, p.state === 'off' ? 'order_off' : p.state === 'open' ? 'week_place_open'
                    : p.state === 'missed' ? 'week_place_missed' : 'week_place_unknown')}${p.count > 1
                ? html` <span class="daily-extra" role="button" tabindex="0" title="${t(hass, 'day_all_open')}" @keydown=${pressKey}
                    @click=${(e) => { e.stopPropagation(); this._showDayAll(day); }}>+${p.count - 1}</span>` : ''}</span>`;
            if (!p.session) {
                return html`<div class="daily-slot ${p.state}" title="${t(hass, part)}">${ring(null)}${label}</div>`;
            }
            const s = p.session;
            return html`<button class="${this._isPicked(s) ? 'daily-slot picked' : 'daily-slot'}"
                    @click=${() => this._pickSession(s)}>${ring(s)}${label}</button>`;
        };
        return html`<div class="daily-panel">
            <div class="daily-head">${(() => {
                const nav = this._dayNav(hass, day, page);
                const placed = places.filter((p) => p.state === 'done').map((p) => p.session);
                return this._viewHead('', nav.title, html`${this._countText(hass, 'daily_count', placed,
                    places.filter((p) => p.due).length, zones)}${own.length
                    ? html` · ${this._formatTime(total)}` : ''}`, nav.buttons);
            })()}</div>
            <div class="daily-rings">${parts.map(({ part }) => item(today[part], PART_ICONS[part], `week_${part}`))}</div>
            ${this._legendPanel(hass, this._legendMarks, false, ['open', 'missed', 'unknown'])}
        </div>`;
    }

    /**
     * What the card shows while nobody brushes: 'week' (the default),
     * 'today', or 'teeth'. The day views replace the teeth, so without teeth
     * (tooth_style: none) there is nothing to replace and the teeth view's
     * rules apply.
     */
    _idleView(config = this.config) {
        // The tile says how the day stands, whatever the full card shows at rest.
        if (this._tileShown(config)) return config.idle_view === 'today' ? 'today' : 'week';
        if (isWeekCard(config)) return 'week';
        if (isTodayCard(config)) return 'today';
        if (config?.tooth_style === 'none') return 'teeth';
        const view = config?.idle_view;
        return view === 'teeth' || view === 'today' ? view : 'week';
    }

    /**
     * How long, in hours, a finished session counts as the one just
     * brushed: how far back a record may date it and how far back the
     * history rebuild looks. With the teeth view that is the hold itself
     * (hold_duration). The day views keep the session in their line however
     * long the teeth stay, so there it is a fixed half hour - tying it to
     * the seconds the teeth are shown would turn away a record the handle
     * files a minute after the motor stops.
     */
    _recapWindowHours(config = this.config) {
        if (this._idleView(config) !== 'teeth') return 0.5;
        return config?.hold_duration !== undefined ? Number(config.hold_duration) || 0 : 0.5;
    }

    /**
     * How long the teeth of a finished session stay before a day view takes
     * over (summary_duration, seconds). Twenty by default: as long as an
     * Oral-B handle shows its face after brushing.
     */
    _summaryMs(config = this.config) {
        const seconds = Number(config?.summary_duration);
        return (config?.summary_duration !== undefined && config.summary_duration !== ''
            && Number.isFinite(seconds) && seconds >= 0 ? seconds : SUMMARY_SECONDS) * 1000;
    }

    /**
     * The share of a session brushed too hard above which it counts as too
     * hard: pressure_limit (percent) where set, else the card's default.
     * One rule for the week's dots and the recap's verdict.
     */
    /** From how many days in a row the week shows the streak (streak_min, 0 = never). */
    _streakMin(config = this.config) {
        const n = Number(config?.streak_min);
        return config?.streak_min !== undefined && config.streak_min !== '' && Number.isFinite(n) && n >= 0
            ? Math.floor(n) : 3;
    }

    // How many weeks before this one the week loads for the streak.
    static STREAK_PAGES = 4;

    _pressureShare() {
        const limit = Number(this.config?.pressure_limit);
        return this.config?.pressure_limit !== undefined && this.config.pressure_limit !== ''
            && Number.isFinite(limit) && limit >= 0 ? limit / 100 : PRESSURE_SHARE;
    }

    // How long a page other than the last seven days stays before the card
    // goes back by itself, and how far back it lets anybody page.
    static WEEK_PAGE_MS = 30_000;
    static WEEK_MAX_PAGES = 8;

    /**
     * When the end screen of the day views started counting: the first time
     * the card saw this session end. A record of the same session filed a
     * minute later dates its ending anew - a minute off either way - and must
     * not start the 20 seconds over, nor a clock ahead of the browser's
     * stretch them.
     */
    _summaryAnchor() {
        const end = this._completedAt;
        if (!(end > 0)) return 0;
        // The same session told again (a record after the watched end) keeps
        // its countdown; a touch-up seconds later is close in time but not
        // in length, and starts its own.
        const same = this._summaryFor > 0
            && Math.abs(this._summaryFor - end) <= this.constructor.RECORD_CLOCK_SLACK_MS
            && sameDuration(this._summaryDuration, this._completedDuration);
        if (!same) this._summaryAt = Math.min(this._recordArrived(end), Date.now());
        this._summaryFor = end;
        this._summaryDuration = this._completedDuration;
        return this._summaryAt;
    }

    /**
     * When a session that ended at `end` reached Home Assistant. A handle with
     * no live state hands it over minutes later, and an end screen counted
     * from the end of the session would be over before it could show. A
     * restart of Home Assistant writes the record anew without reading the
     * handle, so the two have to go together.
     */
    _recordArrived(end) {
        const ids = this._entityIds;
        if (SUPPORTED_INTEGRATIONS[ids?.integration]?.live !== false
            || Date.now() - end > this.constructor.ARRIVAL_MS) return end;
        const at = Date.parse(this._hass?.states[ids.last_session]?.last_changed);
        const read = Date.parse(this._hass?.states[ids.last_sync]?.state);
        return Math.abs(at - read) <= this.constructor.RECORD_CLOCK_SLACK_MS ? Math.max(end, at) : end;
    }

    static ARRIVAL_MS = 3600_000;

    /**
     * The zones the brush rated in this session, or null. It rates its last
     * session only, and one with touch-ups is more than that.
     */
    _zonesFor(hass, rec) {
        const ids = this._entityIds;
        if (!rec?.at || rec.parts?.length > 1 || !(ids?.zone_levels || ids?.quadrant_seconds)) return null;
        const duration = durationSeconds(hass.states[ids.last_session_duration]);
        const endedAt = recordEndedAt(hass.states[ids.last_session]?.state, duration, ids.integration);
        return Math.abs(endedAt - rec.at) <= 5000 && sameDuration(duration, rec.duration)
            ? readZones(hass, ids, duration) : null;
    }

    /** "Outer 4 of 4 · Inner 1 of 4", or by quadrant where the sides are not told apart. */
    _zonesText(hass, zones, full) {
        if (full && !zones.gaps) return t(hass, 'done_zones');
        return zones.split
            ? t(hass, 'gaps_sides').replace('{x}', coveredCount(zones, 'out')).replace('{y}', coveredCount(zones, 'in'))
            : t(hass, 'aborted_zones').replace('{x}', coveredCount(zones)).replace('{y}', 4);
    }

    /** The zones with this rating by name; a quadrant with both sides is named once. */
    _zoneNames(hass, zones, rating) {
        const named = (key, side) => {
            const name = side ? t(hass, side).replace('{zone}', t(hass, key)) : t(hass, key);
            return name.charAt(0).toLowerCase() + name.slice(1);
        };
        return ZONE_QUADRANTS.flatMap((q) => {
            if (!zones.split) return zones.levels[q] === rating ? [named(`zone_${q}`)] : [];
            const out = zones.levels[`${q}_out`] === rating;
            const inner = zones.levels[`${q}_in`] === rating;
            return out && inner ? [named(`zone_${q}`)]
                : out ? [named(`zone_${q}`, 'zone_outer')] : inner ? [named(`zone_${q}`, 'zone_inner')] : [];
        }).join(', ');
    }

    /** The bar under the ring: a segment per quadrant, outer side above inner. */
    _zoneBar(zones) {
        return html`<div class="progress-track zone-track" aria-hidden="true">
            ${ZONE_QUADRANTS.map((q) => html`<div class="progress-seg">${(zones.split ? [`${q}_out`, `${q}_in`] : [q])
                .map((name) => html`<div class="zone-strip ${zones.levels[name]}"></div>`)}</div>`)}
        </div>`;
    }

    /** What was brushed too briefly and what not at all. */
    _zoneList(hass, zones) {
        const lines = [['too_short', 'zones_short'], ['not_brushed', 'zones_missed']]
            .map(([rating, key]) => [rating, key, this._zoneNames(hass, zones, rating)])
            .filter(([, , names]) => names);
        return lines.length ? html`<div class="zone-list">${lines.map(([rating, key, names]) => html`
            <div><span class="zone-dot ${rating}" aria-hidden="true"></span><span><b>${t(hass, key)}:</b> ${names}</span></div>`)}</div>` : '';
    }

    /**
     * The brush is awake and its session still to be read. Said for one poll
     * interval at most: a brush that keeps talking without a poll getting
     * through must not leave the card waiting for good.
     */
    _awaiting(hass) {
        const now = Date.now();
        if (!awaitsPoll(hass, this._entityIds, now)) {
            this._awaitSince = 0;
            return false;
        }
        this._awaitSince ||= now;
        return now - this._awaitSince < AWAIT_MS;
    }

    _renderAwaiting(hass) {
        return html`<div class="done-badge show day quiet awaiting" role="status"><div class="done-body">
            <div class="done-face"><svg class="done-reading" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${LINK_ICONS.reading}"/></svg></div>
            <div class="done-text"><p><span>${t(hass, 'awaiting_title')}</span></p><span>${t(hass, 'awaiting_text')}</span></div>
            <span class="done-countdown"><span></span></span>
        </div></div>`;
    }

    /** Page the week view: -1 back, +1 forward; touching it restarts its clock. */
    _pageWeek(delta) {
        this._legendOpen = false;
        const page = Math.max(-this.constructor.WEEK_MAX_PAGES, Math.min(0, (this._weekPage || 0) + delta));
        this._weekPage = page;
        this._weekReach = Math.min(this._weekReach || 0, page);
        this._weekPagedAt = Date.now();
        this.requestUpdate();
    }

    /**
     * When a session ended, for the banner: "just now" and minutes within
     * the hour; past it - "160 h ago" is a sum nobody does - the time today,
     * "yesterday" with the time, else the date.
     */
    _ageText(hass, at) {
        const mins = Math.floor((Date.now() - at) / 60000);
        if (mins < 1) return t(hass, 'completed_just_now');
        if (mins < 60) return t(hass, 'completed_ago_minutes').replace('{n}', mins);
        const today = startOfDay(Date.now());
        return at >= today ? formatClock(hass, at)
            : at >= startOfDay(today - 1)
                ? t(hass, 'daily_yesterday').replace('{time}', formatClock(hass, at))
                : `${formatDayMonth(hass, at)} ${formatClock(hass, at)}`;
    }

    /**
     * The verdict a recap carries and the colour it gives the banner: the
     * handle's face or score where it reports one, else one worked out from
     * the session; too hard named as the reason; stopped early in red.
     */
    _verdictOf(hass, rec, targetDuration, showVerdict, showAborted) {
        const gaps = !!this._zonesFor(hass, rec)?.gaps;
        const ownVerdict = showVerdict && rec.source === 'device'
                && !rec.face
                && !Number.isFinite(parseFloat(rec.score))
                && rec.duration > 0
            ? (() => {
                // The routine this session ran, where the recap carries it:
                // measuring a three-minute session against whatever the
                // handle is set to now would judge the wrong routine.
                const ran = rec.duration / (rec.target || targetDuration);
                if (ran < 0.5) return 'poor';
                if (ran < 0.9 || gaps) return 'fair';
                if (!Number.isFinite(rec.pressure)) return 'good';
                const pressed = rec.pressure / rec.duration;
                // As the manufacturer's app: up to the share great, up to
                // the hard share good, above it fair.
                return pressed > Math.max(this._pressureShare(), PRESSURE_HARD_SHARE) ? 'fair'
                    : pressed > this._pressureShare() ? 'good' : 'excellent';
            })()
            : null;
        const recapFace = showVerdict
            ? (smileyTier(rec.face, rec.mode)
                || (ownVerdict ? { ...SMILEY_TIERS[ownVerdict], computed: true } : null))
            : null;
        const recapScoreNum = showVerdict && !recapFace ? parseFloat(rec.score) : NaN;
        const recapScore = Number.isFinite(recapScoreNum) ? {
            value: rec.score,
            icon: ['mdi:star-outline', 'mdi:star-half-full', 'mdi:star'][
                recapScoreNum >= 85 ? 2 : recapScoreNum >= 60 ? 1 : 0],
            color: ['red', 'amber', 'gold'][
                recapScoreNum >= 85 ? 2 : recapScoreNum >= 60 ? 1 : 0],
        } : null;

        // What the badge is coloured by: the harsher of what happened and how
        // it was judged. A session cut short is amber whatever face it wears,
        // and one judged badly is red even where the words only say it ended
        // early - "1 of 6 zones" beside a red face reads as one verdict,
        // an amber sentence beside a red face as two that disagree.
        //
        // Only ever harsher: a friendly face must not paint an aborted
        // session green, because what the badge says first is what happened,
        // and that did not change.
        // Brushed too hard: the one thing a full session can still be marked
        // down for, so the banner names it - an amber face beside "all
        // finished" would otherwise leave the reader guessing why.
        const recapHighPct = Number.isFinite(rec.pressure) && rec.duration > 0
                && rec.pressure / rec.duration > this._pressureShare()
            ? Math.round(rec.pressure / rec.duration * 100) : null;
        // Short, as in the week's key: the line already says how far it got.
        const recapHard = recapHighPct !== null
            && recapHighPct / 100 > Math.max(this._pressureShare(), PRESSURE_HARD_SHARE);
        // A reading with nothing to mark down is said as well; without a
        // reading nothing is.
        const recapPressure = recapHighPct !== null ? html` · <span class="done-high">${
            t(hass, recapHard ? 'week_legend_high' : 'week_legend_firm')} (${recapHighPct} %)</span>`
            : Number.isFinite(rec.pressure) && rec.duration > 0
                ? ` · ${t(hass, 'daily_pressure_ok')}` : '';
        const TONE_RANK = { green: 0, gold: 0, muted: 0, amber: 1, red: 2 };
        const verdictTone = recapFace?.color ?? recapScore?.color ?? null;
        // Stopped early is red, as in the week and the day; amber is left
        // for a session brushed too hard.
        const badgeTone = Math.max(
            showAborted ? 2 : gaps ? 1 : 0, TONE_RANK[verdictTone] ?? 0,
        );
        const badgeToneClass = ['', 'aborted', 'severe'][badgeTone];
        return { recapFace, recapScore, recapPressure, badgeToneClass };
    }

    /**
     * Whether a session's place - its part of the day - is still the
     * current one. Until then the day views mark it as just brushed; after,
     * it is history, and nobody has to put it away by hand.
     */
    _placeOpen(s, now = Date.now()) {
        if (!s) return false;
        const parts = this._parts();
        const { day, part } = slotOf(sessionStart(s), parts);
        return now < slotBounds(day, part, parts).end;
    }

    /** As far back as the week view pages: eight weeks of days. */
    static DAY_MAX_PAGES = 7 * 8 - 1;

    /** Page the today view a day at a time; touching it restarts its clock. */
    _pageDay(delta) {
        this._legendOpen = false;
        const page = Math.max(-this.constructor.DAY_MAX_PAGES, Math.min(0, (this._dayPage || 0) + delta));
        this._dayPage = page;
        // The history is loaded a week at a time: day -k lies in the week
        // page that reaches it.
        const weeks = -Math.ceil(Math.max(0, -page - 6) / 7);
        this._weekReach = Math.min(this._weekReach || 0, weeks);
        this._dayPagedAt = Date.now();
        this.requestUpdate();
    }

    /** Back to today. */
    _dayToCurrent() {
        this._dayPage = 0;
        this._weekReach = 0;
        this._dayPagedAt = 0;
        this.requestUpdate();
    }

    /** The day `page` days from `day` (a local midnight), across clock changes. */
    _shiftDay(day, page) {
        const d = new Date(day);
        d.setDate(d.getDate() + page);
        return startOfDay(d.getTime());
    }

    /** The today view's heading: ‹ today or the day paged to › */
    _dayNav(hass, day, page) {
        const coverage = this._daily?.coverage || -Infinity;
        const atLimit = page <= -this.constructor.DAY_MAX_PAGES || coverage > day;
        const label = page === -1 ? t(hass, 'day_yesterday')
            : page ? `${formatWeekday(hass, day)}, ${formatDayMonth(hass, day)}` : t(hass, 'daily_today');
        return {
            title: html`<button class="week-title ${page ? 'paged' : ''}" ?disabled=${!page}
                    title="${page ? t(hass, 'day_back') : ''}" @click=${() => this._dayToCurrent()}>
                <span class="view-title">${label}</span>
            </button>`,
            buttons: html`<button class="week-arrow" ?disabled=${atLimit} aria-label="${t(hass, 'day_prev')}"
                    @click=${() => this._pageDay(-1)}>${this._pageIcon(CHEVRON_LEFT_PATH)}</button>
                <button class="week-arrow" ?disabled=${!page} aria-label="${t(hass, 'day_next')}"
                    @click=${() => this._pageDay(1)}>${this._pageIcon(CHEVRON_RIGHT_PATH)}</button>
                ${this._legendButton(hass)}`,
        };
    }

    /** Back to the last seven days. */
    _weekToCurrent() {
        this._weekPage = 0;
        this._weekReach = 0;
        this._weekPagedAt = 0;
        this.requestUpdate();
    }

    /** Days in a row with every part due brushed, from streak_min on. */
    _streakText(hass, sessions, now) {
        const streakMin = this._streakMin();
        const off = this._partsOff();
        const parts = this._parts();
        const streak = streakMin > 0 ? brushStreak(sessions || [], now, this._daily?.coverage || -Infinity,
            this._daily?.from ?? -Infinity, undefined, off, parts) : null;
        const title = { 1: 'week_streak_title_once', 3: 'week_streak_title_thrice' }[parts.length - off.length]
            ?? 'week_streak_title';
        return streak && streak.days >= streakMin
            ? html` <span class="week-streak" title="${t(hass, title).replace('{n}', streak.days)}">· <svg viewBox="0 0 24 24" aria-hidden="true"><path d="${FIRE_PATH}"/></svg>${t(hass, streak.capped ? 'week_streak_more' : 'week_streak')
                .replace('{n}', streak.days)}</span>` : '';
    }

    /**
     * The week view in place of the teeth (idle_view: week, the default):
     * seven days, each with a place per part of the day. A place holds
     * the session brushed in it - filled as far as it ran against its
     * routine, green complete, amber stopped early, with a mark beside it
     * for how hard it was brushed - or says that nobody brushed (an empty track),
     * that the place is still to come (dashed), or that there is no data
     * that far back (dotted). Above, how many of the places due were
     * brushed. Paged back seven days at a time with the arrows.
     *
     * The marks only where the brush reads pressure at all. Sessions
     * rebuilt from the recorder are the ones Home Assistant saw, which the
     * footnote says.
     */
    _renderWeekPanel(hass, sessions, zones, readsPressure) {
        const now = Date.now();
        const page = this._weekPage || 0;
        const days = pageDays(now, page);
        const pageEnd = nextDay(days[6]);
        const list = (sessions || []).filter((s) => {
            const t = sessionStart(s);
            return t >= days[0] && t < pageEnd + 3 * 3600000;
        });
        const share = this._pressureShare();
        const dots = readsPressure || list.some((s) => pressureVerdict(s, share) !== null);
        const fromRecorder = this._daily?.source === 'recorder';
        // The week card shows its places before there is anything to put in them.
        const coverage = sessions ? this._daily?.coverage || -Infinity : Infinity;
        // The session the line below describes is the one marked as new.
        const last = this._newestSession(sessions);
        // As the line does: a session of today's, until it is dismissed.
        const fresh = last && this._placeOpen(last) ? last : null;
        const parts = this._parts();
        const week = weekSlots(list, days, now, coverage,
            fresh ? fresh.endedAt : null, this.constructor.RECORD_CLOCK_SLACK_MS,
            (s) => classifySession(s.duration, s.target, zones).full, this._partsOff(), parts);
        let done = 0;
        let complete = 0;
        let due = 0;
        let total = 0;
        let anyUnknown = false;
        let anyUnsure = false;
        for (const d of week) {
            for (const { part } of parts) {
                const place = d[part];
                if (place.state === 'done') {
                    done++; due++; total += place.session.duration;
                    if (classifySession(place.session.duration, place.session.target, zones).full) complete++;
                }
                if (place.state === 'missed') due++;
                if (place.state === 'unsure') anyUnsure = true;
                if (place.state === 'unknown') anyUnknown = true;
            }
        }
        const avg = done ? Math.round(total / done) : 0;
        const today = startOfDay(now);
        // On the current week only.
        const streakText = page ? '' : this._streakText(hass, sessions, now);
        const todayCol = (d, part) => d.day === today ? ` today-col ${part}` : '';
        const mark = (p) => html`<span class="week-mark ${p === 'high' ? 'high' : p === 'firm' ? 'firm' : ''}"></span>`;
        // Where the session going on right now belongs (only the week card is
        // on screen then). A result already there comes back once it ends.
        const live = this._liveSince ? slotOf(this._liveSince, parts) : null;
        const cell = (d, place, part) => {
            const label = `${formatWeekday(hass, d.day)} ${t(hass, `week_${part}`)}`;
            if (live && live.day === d.day && live.part === part) {
                const text = `${label}: ${t(hass, 'week_place_live')}`;
                return html`<span class="week-place live${todayCol(d, part)}" role="img" title="${text}" aria-label="${text}">
                    <span class="week-pill"><svg class="week-brush" viewBox="0 0 24 24" aria-hidden="true"><path d="${BRUSH_PATH}"/></svg></span>${mark(null)}</span>`;
            }
            if (place.state === 'unsure') {
                const s = place.session;
                return html`<button class="${this._isPicked(s) ? 'week-place unsure picked' : 'week-place unsure'}${todayCol(d, part)}" @click=${() => this._pickSession(s)}
                        title="${label} · ${formatClock(hass, s.endedAt)} · ${this._durationText(s)} · ${t(hass, unsureReason(s))}">
                    <span class="week-pill"><span class="week-unsure">?</span></span>${mark(null)}</button>`;
            }
            if (place.state !== 'done') {
                return html`<span class="week-place ${place.state}${todayCol(d, part)}" title="${label}: ${t(hass, place.state === 'off' ? 'order_off' : `week_place_${place.state}`)}">
                    <span class="week-pill"></span>${mark(null)}</span>`;
            }
            const s = place.session;
            const v = classifySession(s.duration, s.target, zones);
            const fill = Math.min(1, s.duration / v.target) * 100;
            const p = dots ? pressureVerdict(s, share) : undefined;
            // A sign as well as the colour: complete and stopped early must
            // not tell apart by red and green alone.
            const sign = v.full
                ? html`<svg class="week-sign" viewBox="0 0 24 24" aria-hidden="true"><path d="${CHECK_PATH}"/></svg>`
                : html`<span class="week-sign minus"></span>`;
            return html`<button class="${this._isPicked(s) ? 'week-place done picked' : 'week-place done'}${todayCol(d, part)}" @click=${() => this._pickSession(s)}
                    title="${label} · ${formatClock(hass, s.endedAt)} · ${this._durationText(s)}${p === undefined ? ''
                        : ` · ${t(hass, p === 'high' ? 'week_pressure_high' : p === 'firm' ? 'week_pressure_firm' : p === 'normal'
                            ? 'week_pressure_ok' : 'week_pressure_unknown')}`}${s.tentative ? ` · ${t(hass, 'order_tentative')}` : ''}">
                <span class="${['week-pill', v.full ? '' : 'stopped', s.tentative ? 'tentative' : '', p === 'high' ? 'high' : p === 'firm' ? 'firm' : ''].filter(Boolean).join(' ')}"><span class="week-fill ${v.full ? 'full' : 'stopped'}"
                    style="width: ${fill.toFixed(1)}%"></span>${sign}</span>${mark(p)}
            </button>`;
        };
        const rowIcon = (path, part) => html`<span class="week-row-icon" title="${t(hass, part)}">
            <svg viewBox="0 0 24 24" aria-label="${t(hass, part)}"><path d="${path}"/></svg></span>`;
        // Older pages only where the data may reach them: it starts inside
        // this page (or nowhere), so there is nothing before it.
        const atLimit = page <= -this.constructor.WEEK_MAX_PAGES || coverage > days[0];
        const rangeText = `${formatDayMonth(hass, days[0])} – ${formatDayMonth(hass, days[6])}`;
        const swatch = (cls) => html`<span class="week-key-pill ${cls}"></span>`;
        // One line, only where there is something to say: where the
        // data stops first (the plain places need saying), else that the
        // recorder only saw what was in range.
        const note = !sessions ? '' : anyUnknown ? t(hass, 'week_no_older')
            : fromRecorder ? t(hass, 'week_seen_only') : '';
        return html`<div class="week-panel">
            ${this._viewHead('',
                html`<button class="week-title ${page ? 'paged' : ''}" ?disabled=${!page}
                        title="${page ? t(hass, 'week_back') : ''}" @click=${() => this._weekToCurrent()}>
                    <span class="view-title">${page ? rangeText : t(hass, 'week_title')}</span>
                </button>`,
                done || due || anyUnsure
                    ? html`${t(hass, 'week_goal').replace('{n}', done).replace('{goal}', due)}${complete < done
                        ? ` · ${t(hass, 'week_complete').replace('{n}', complete)}` : ''}${done
                        ? html` <span class="week-avg">· ${t(hass, 'week_avg').replace('{t}', this._formatTime(avg))}</span>` : ''}${streakText}`
                    : !sessions && this._daily?.state !== 'done' ? '\u00a0' : t(hass, page ? 'week_empty_range' : 'week_empty'),
                html`<button class="week-arrow" ?disabled=${atLimit} aria-label="${t(hass, 'week_prev')}"
                        @click=${() => this._pageWeek(-1)}>${this._pageIcon(CHEVRON_LEFT_PATH)}</button>
                    <button class="week-arrow" ?disabled=${!page} aria-label="${t(hass, 'week_next')}"
                        @click=${() => this._pageWeek(1)}>${this._pageIcon(CHEVRON_RIGHT_PATH)}</button>
                    ${this._legendButton(hass)}`)}
            <div class="week-grid">
                <span></span>
                ${week.map((d) => html`<button class="week-label ${d.day === today ? 'today' : ''}"
                        title="${t(hass, 'day_all_open')}" @click=${() => this._showDayAll(d.day)}><span
                        class="week-wd">${formatWeekday(hass, d.day)}</span><span class="week-dn">${new Date(d.day).getDate()}${d.extra
                        ? html`<span class="week-extra">+${d.extra}</span>` : ''}</span></button>`)}
                ${parts.map(({ part }) => html`${rowIcon(PART_ICONS[part], `week_${part}`)}
                ${week.map((d) => cell(d, d[part], part))}`)}
            </div>
            ${note ? html`<div class="week-note">${anyUnknown ? html`${swatch('unknown')} ` : ''}${note}</div>` : ''}
            ${this._legendPanel(hass, dots, true)}
        </div>`;
    }

    /**
     * The line below the daily view: the last session in short, in the
     * recap's colours until the recap was dismissed, then grey. Tapping it
     * brings that session's teeth back.
     */
    _renderDailyStrip(hass, sessions, zones) {
        // The banner the teeth view shows after brushing: for the session
        // picked in the week or the day, else the newest, always in its
        // verdict's colour - the same banner must not change colour with the
        // hour. Grey is left for "not brushed yet today". Only the arrow
        // opens it.
        const now = Date.now();
        const newest = this._newestSession(sessions);
        const picked = this._pick ? sessions.find((x) => this._isPicked(x)) || null : null;
        const today = sessionsOnDay(sessions, startOfDay(now));
        // Not on an older session picked: what is being read is not about it.
        const reading = !picked || picked === newest ? this._readingSign(hass) : '';
        const plain = (title, sub, open) => html`<div class="done-badge show day quiet">
            <div class="done-body text-only">
                <div class="done-text"><p>${title}${sub ? '' : reading}</p>${sub ? html`<span>${sub}${reading}</span>` : ''}</div>
                ${open ? html`${this._giveButton(hass, open)}${this._openButton(hass, open)}` : ''}
            </div></div>`;
        const withList = (banner, session) => html`<div class="give-place">${banner}${this._giveList(hass, session)}</div>`;
        if (this._giveDone) {
            return html`<div class="done-badge show day quiet"><div class="done-body text-only give-done">
                <div class="done-text"><p>${this._personName(hass, this._giveDone.person)}</p><span>${t(hass,
                    this._giveDone.error ? 'heads_failed' : 'heads_saved')}</span></div>
                <button class="heads-act" ?disabled=${!!this._giveDone.saving} @click=${() => this._undoGive()}>${t(hass, 'heads_undo')}</button>
            </div></div>`;
        }
        if (!newest) return plain(t(hass, 'daily_not_yet'), '', null);
        if (!picked && !today.length) {
            // "Last brushed" is said of this person's own sessions only.
            const own = sessions.filter((s) => !s.unsure).pop();
            return withList(plain(t(hass, 'daily_not_yet'), own
                ? t(hass, 'daily_last').replace('{when}', this._ageText(hass, own.endedAt)) : '', own || null), own);
        }
        const last = picked || newest;
        if (last.unsure) {
            return withList(plain(html`${t(hass, 'head_unsure')} <span class="done-age">(${this._ageText(hass, last.endedAt)})</span>`,
                `${this._durationText(last)} · ${t(hass, unsureReason(last))}`, last), last);
        }
        const rec = this._recFor(last, zones);
        const aborted = !rec.isFull;
        const { recapFace, recapScore, recapPressure, badgeToneClass } = this._verdictOf(
            hass, rec, rec.target || last.target, this.config?.show_verdict !== false, aborted);
        const v = classifySession(last.duration, last.target, zones);
        const p = pressureVerdict(last, this._pressureShare());
        const rated = this._zonesFor(hass, rec);
        const zonesText = rated ? this._zonesText(hass, rated, !aborted) : aborted
            ? t(hass, 'aborted_zones')
                .replace('{x}', v.zonesDone).replace('{y}', v.zones)
            : t(hass, 'done_zones');
        return withList(html`<div class="${['done-badge show day', badgeToneClass, picked ? 'picked' : '']
            .filter(Boolean).join(' ')}">
            <div class="done-body ${recapFace || recapScore ? '' : 'text-only'}">
                ${recapFace ? html`<div class="done-face">
                    <svg class="done-smiley ${recapFace.color}" viewBox="0 0 24 24" fill="currentColor">
                        ${recapFace.computed ? html`<title>${t(hass, 'verdict_computed')}</title>` : ''}
                        <path d="${recapFace.path}"/></svg></div>`
                : recapScore ? html`<div class="done-face">
                    <ha-icon class="done-score ${recapScore.color}" icon="${recapScore.icon}"></ha-icon>
                    <span class="done-face-value ${recapScore.color}">${recapScore.value}</span></div>` : ''}
                <div class="done-text">
                    <p><span>${aborted ? t(hass, 'aborted_title') : html`${recapFace || recapScore || rated?.gaps ? '' : html`&#10003; `}${t(hass, rated?.gaps ? 'gaps_title' : 'done_title')}`}</span>
                        <span class="done-age">(${this._ageText(hass, last.endedAt)})</span></p>
                    <span>${this._durationText(last)} · ${zonesText}${recapPressure
                        || (p === 'normal' ? ` · ${t(hass, 'daily_pressure_ok')}` : '')}${reading}${last.tentative ? ` · ${t(hass, 'order_tentative')}` : ''}</span>
                </div>
                ${this._giveButton(hass, last)}${this._openButton(hass, last)}
            </div>
        </div>`, last);
    }

    /**
     * The turning arrows in the banner while the integration fetches the
     * handle's record of the last session, which brings its pressure: they
     * stand where that is about to be. Not for older sessions or brush heads
     * being caught up on.
     */
    _readingSign(hass) {
        const id = this._entityIds?.session_history;
        return id && hass.states[id]?.attributes?.fetching ? html` · <svg class="done-reading" viewBox="0 0 24 24"
            fill="currentColor" role="img" aria-label="${t(hass, 'conn_bt_reading')}"><title>${
            t(hass, 'conn_bt_reading')}</title><path d="${LINK_ICONS.reading}"/></svg>` : '';
    }

    /**
     * The session the line below the day views describes: the newest - but
     * on a card for one person, theirs from today before one of nobody known.
     */
    _newestSession(sessions) {
        const all = sessions || [];
        const own = all.filter((s) => !s.unsure);
        const last = own[own.length - 1];
        return last && last.endedAt >= startOfDay(Date.now()) ? last : all[all.length - 1] || null;
    }

    // --- Whose brush heads (person) ---

    _personName(hass, person) {
        return hass.states[person]?.attributes?.friendly_name || person.replace(/^person\./, '');
    }

    /** Heads nobody has said anything about that settles it for this person. */
    _openHeads(person) {
        const heads = this._heads();
        return heads.filter((h) => headOwner(h.serial, heads, person) === 'open')
            .sort((a, b) => b.lastUsed - a.lastUsed);
    }

    /** Whether one of them is recent enough to point it out. */
    _asksForHead(person) {
        const current = this._currentHead();
        return this._openHeads(person).some((h) => headAsks(h, current));
    }

    /** Whether the integration is known not to file the heads. */
    _headsOff() {
        if (this._daily?.state !== 'done') return false;
        // Not answered this once says nothing about the option; without the
        // action the integration is older than it.
        return this._daily.heads ? !this._daily.heads.enabled
            : !this._hass?.services?.[this._entityIds?.integration]?.get_sessions;
    }

    /**
     * The brush head in the header: lit while the head on the handle is this
     * person's, which tells several cards apart in every view, and with a
     * plus where there is one to assign.
     */
    _headButton(hass, person) {
        const open = this._asksForHead(person);
        const off = this._headsOff();
        const on = headOwner(this._currentHead()?.serial, this._heads(), person) === 'mine';
        const about = t(hass, off ? 'heads_off_title' : open ? 'heads_new' : 'heads_title')
            .replace('{name}', this._personName(hass, person));
        const label = off ? about : `${about} · ${t(hass, on ? 'heads_on_handle' : 'heads_off_handle')}`;
        return html`<button class="heads-btn" title="${label}"
                aria-label="${label}" aria-expanded="${!!this._headsOpen}" @click=${() => this._toggleHeads()}>
            <svg class="conn-icon ${on ? 'active' : 'away'}" viewBox="0 0 24 24" fill="currentColor"><path d="${HEAD_PATH}"/></svg>${
            off ? html`<span class="heads-badge">!</span>` : open ? html`<span class="heads-badge">+</span>` : ''}</button>`;
    }

    _toggleHeads(open = !this._headsOpen) {
        this._headsOpen = open;
        this._headError = false;
        if (!open) this._headUndo = null;
        this._headsAll = false;
        this.requestUpdate();
    }

    /** Whether the question for the day of the head was put away on this screen. */
    _headAskedBefore(now = false) {
        const key = `toothbrush-card-head-asked-${this.config.device_id}`;
        this._headAsked ||= {};
        try {
            if (now) localStorage.setItem(key, '1');
            else if (localStorage.getItem(key)) return true;
        } catch { /* kept for this page only */ }
        if (now) this._headAsked[key] = true;
        return !!this._headAsked[key];
    }

    /** The panel of a brush head counted from a reset. */
    _toggleReset(open = !this._reset) {
        if (!open && this._reset?.asked) this._headAskedBefore(true);
        // Opened again while the press is under way: still that press.
        this._reset = open ? this._resetting || { step: 'info' } : null;
        this.requestUpdate();
    }

    _resetStep(step) {
        this._reset = { step };
        this.requestUpdate();
    }

    /** Sets the counter back. For one the handle keeps, the call returns once it has confirmed. */
    async _resetHead() {
        if (this._resetting) return;
        const mine = this._reset = this._resetting = { step: 'busy' };
        this.requestUpdate();
        let step = 'done';
        try {
            // The panel says itself when it fails, so no toast on top.
            await this._hass.callService('button', 'press',
                { entity_id: this._entityIds.head_reset }, undefined, false);
        } catch (e) {
            console.debug('toothbrush-card: brush head reset failed', e);
            // Refused, or the connection to Home Assistant gone (a number):
            // the brush has no part in it.
            step = e?.code === 'unauthorized' || typeof e?.code === 'number' ? 'refused' : 'failed';
        }
        if (this._resetting === mine) this._resetting = null;
        // Closed, or another device by now: the answer is for nobody.
        if (this._reset === mine) this._resetStep(step);
    }

    _resetPanel(hass, entityIds, age) {
        if (!this._reset) return '';
        const { step } = this._reset;
        const sessions = Number(hass.states[entityIds.head_sessions]?.state);
        // Counted by the integration from the sessions, not by the handle.
        const counted = !!entityIds.head_changed;
        const rest = Number.parseInt(hass.states[entityIds.brushhead_sessions]?.state, 10);
        const changed = Date.parse(`${hass.states[entityIds.head_changed]?.state}T12:00:00`);
        // Nothing entered yet: says what for, and asks for the day first. The
        // button alone would call a head used for weeks a new one.
        const unset = counted && !Number.isFinite(changed);
        const left = !counted ? t(hass, 'head_days_left').replace('{n}', Math.round(headDaysLeft(age)))
            : unset ? t(hass, 'head_reset_none')
            : Number.isFinite(rest) ? `${t(hass, 'head_display_sessions')}: ${rest}` : '';
        const since = counted ? changed : Date.now() - age * 86400000;
        const act = (key, run, primary = false) => html`<button class="heads-act ${primary ? 'primary' : ''}"
            ?disabled=${step === 'busy'} @click=${run}>${t(hass, key)}</button>`;
        const confirming = step === 'ask' || step === 'busy';
        const failed = step === 'failed' || step === 'refused';
        const text = confirming ? t(hass, counted ? 'head_reset_note_wear' : 'head_reset_note').replace('{n}', HEAD_LIFE_DAYS)
            : failed ? t(hass, counted || step === 'refused' ? 'heads_failed' : 'head_reset_failed')
            : step === 'done' ? `${t(hass, 'head_reset_done')} ${left}`
            : [left, sessions > 0 ? t(hass, sessions === 1 ? 'day_all_count_one' : 'day_all_count').replace('{n}', sessions) : '',
            ].filter(Boolean).join(' · ');
        const enterDate = () => this._showMoreInfo(entityIds.head_changed);
        const sinceText = step === 'info' && Number.isFinite(since)
            ? t(hass, 'head_since').replace('{date}', formatDayMonthYear(hass, since)) : '';
        return html`<div class="heads-panel" role="group" aria-label="${t(hass, 'head_title')}">
            <div class="heads-head"><span>${t(hass, confirming ? 'head_reset_ask' : 'head_title')}</span>
                <button class="legend-close" aria-label="${t(hass, 'heads_close')}" @click=${() => this._toggleReset(false)}>×</button></div>
            <div class="heads-note ${failed ? 'error' : ''}" role="status">${text}${sinceText ? html`${text ? ' · ' : ''}${counted
                ? html`<button class="head-date" aria-label="${sinceText}, ${t(hass, 'head_enter_date')}" @click=${enterDate}>${sinceText}</button>`
                : sinceText}` : ''}</div>
            ${step === 'done' ? '' : html`<div class="reset-acts">${
                step === 'info' && unset ? html`${act('head_enter_date', enterDate, true)}
                    ${act('head_just_changed', () => this._resetHead())}`
                : step === 'info' ? act('head_new', () => this._resetStep('ask'), true)
                : failed ? act('head_reset_retry', () => this._resetHead(), true)
                : html`${act(step === 'busy' ? 'head_reset_busy' : 'head_reset_yes', () => this._resetHead(), true)}
                    ${act('head_reset_cancel', () => this._resetStep('info'))}`}</div>`}
        </div>`;
    }

    /**
     * Whose heads: this person's, and those still to assign. Without a
     * header, a line opens it where there is something to do.
     */
    _headPanel(hass, person, showHeader) {
        const name = this._personName(hass, person);
        const text = (key) => t(hass, key).replace('{name}', name);
        const open = this._openHeads(person);
        const off = this._headsOff();
        if (!this._headsOpen) {
            if (showHeader || !(off || this._asksForHead(person))) return '';
            return html`<button class="heads-hint" @click=${() => this._toggleHeads(true)}>${
                text(off ? 'heads_off_title' : 'heads_new')}</button>`;
        }
        const heads = this._heads();
        const mine = heads.filter((h) => headOwner(h.serial, heads, person) === 'mine');
        const onHandle = this._currentHead();
        const current = onHandle?.serial;
        const mineShown = listedHeads(mine, onHandle, this._headsAll);
        const openShown = listedHeads(open, onHandle, this._headsAll);
        // Years of heads: the older ones on request.
        const folded = [mine, open].some((l) => listedHeads(l, onHandle).length < l.length);
        const about = (h) => html`<svg class="heads-mark ${h.serial === current ? 'on' : ''}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${HEAD_PATH}"/></svg>
            <span class="heads-about"><span class="heads-name"><span class="heads-serial" title="${h.serial}">${shortSerial(h.serial)}</span>${
                h.serial === current ? html`<span class="heads-on">${t(hass, 'heads_on_handle')}</span>` : ''}</span>
            <span class="heads-sub">${[
                this._headTypeName(hass, h.type),
                h.wear !== null ? t(hass, 'heads_worn').replace('{n}', Math.round(h.wear)) : '',
                h.sessions ? t(hass, h.sessions === 1 ? 'day_all_count_one' : 'day_all_count').replace('{n}', h.sessions) : '',
                h.lastUsed ? t(hass, 'daily_last').replace('{when}', this._ageText(hass, h.lastUsed)) : '',
            ].filter(Boolean).join(' · ')}</span></span>`;
        return html`<div class="heads-panel" role="group" aria-label="${text('heads_title')}">
            <div class="heads-head"><span>${text('heads_title')}</span>
                <button class="legend-close" aria-label="${t(hass, 'heads_close')}" @click=${() => this._toggleHeads(false)}>×</button></div>
            ${off ? html`<div class="heads-note">${t(hass, 'heads_off')}</div>` : ''}
            ${mineShown.map((h) => html`<div class="heads-row">${about(h)}
                <button class="heads-act" @click=${() => this._setHead(h, {})}>${t(hass, 'heads_remove')}</button></div>`)}
            ${!mine.length && !off ? html`<div class="heads-note">${text('heads_none')}</div>` : ''}
            ${open.length ? html`<div class="legend-sub">${t(hass, 'heads_open')}</div>` : ''}
            ${openShown.map((h) => html`<div class="heads-row new">${about(h)}<span class="heads-acts">
                <button class="heads-act primary" @click=${() => this._setHead(h, { person })}>${text('heads_add')}</button>
                <button class="heads-act" @click=${() => this._setHead(h, { not_person: person })}>${text('heads_not')}</button></span></div>`)}
            ${folded ? html`<button class="heads-act heads-all" aria-expanded="${!!this._headsAll}"
                @click=${() => { this._headsAll = !this._headsAll; this.requestUpdate(); }}>${this._headsAll
                    ? t(hass, 'heads_fewer') : t(hass, 'heads_all').replace('{n}', mine.length + open.length)}</button>` : ''}
            ${this._headUndo ? html`<div class="heads-note">${t(hass, 'heads_saved')}
                <button class="heads-act" @click=${() => this._undoHead()}>${t(hass, 'heads_undo')}</button></div>` : ''}
            ${this._headError ? html`<div class="heads-note error">${t(hass, 'heads_failed')}</div>` : ''}
        </div>`;
    }

    /** A head's kind in words, as the integration's own sensor puts it. */
    _headTypeName(hass, type) {
        return (type && hass.localize?.(
            `component.${this._entityIds.integration}.entity.sensor.brushhead_type.state.${type}`)) || '';
    }

    /**
     * The heads of the sessions being fetched, or waiting for the brush to
     * wake: why the days are still full of question marks.
     */
    _headProgress(hass, connected) {
        const p = headsPending(hass.states[this._entityIds.session_history]?.attributes, connected);
        if (!p) return '';
        if (!p.total) {
            return html`<div class="heads-hint heads-progress">${t(hass, 'heads_waiting').replace('{n}', p.waiting)}</div>`;
        }
        return html`<div class="heads-hint heads-progress">${t(hass, 'heads_fetching')
            .replace('{done}', p.done).replace('{total}', p.total)}
            <div class="sync-bar"><div class="sync-bar-fill" style="width: ${(p.done / p.total * 100).toFixed(1)}%"></div></div></div>`;
    }

    async _assignHead(serial, whose) {
        await this._hass.callWS({
            type: 'call_service', domain: this._entityIds.integration,
            service: 'assign_brushhead', service_data: { serial, ...whose },
        });
    }

    /** Say whose a head is ({person}), whose not ({not_person}), or neither ({}). */
    async _setHead(head, whose) {
        await this._saveHeads([[head.serial, whose]], head);
    }

    /** Back to what was said about the head before. */
    async _undoHead() {
        const { serial, person, not } = this._headUndo;
        await this._saveHeads([[serial, {}],
            ...not.map((p) => [serial, { not_person: p }]),
            ...(person ? [[serial, { person }]] : [])], null);
    }

    async _saveHeads(steps, undo) {
        if (this._headSaving) return;
        this._headSaving = true;
        this._headError = false;
        try {
            for (const [serial, whose] of steps) await this._assignHead(serial, whose);
            this._headUndo = undo;
        } catch (e) {
            console.warn('toothbrush-card: assign_brushhead failed', e);
            this._headError = true;
        }
        this._headSaving = false;
        // The integration answers with the new state of things.
        this._daily.mark = '';
        this.requestUpdate();
    }

    get _bhClipId() {
        if (!this.__bhClipId) this.__bhClipId = Math.random().toString(36).slice(2, 8);
        return this.__bhClipId;
    }

    _getBrushheadColor(wear) {
        // Chip colour class (green/amber/red), shared by the glyph fill and
        // the value text so head matches the battery chip sitting next to it.
        if (wear >= 80) return 'red';
        if (wear >= 60) return 'amber';
        return 'green';
    }

    _getBatteryIcon(level, is_charging) {
        const batteryLevel = parseInt(level, 10);
        if (is_charging === true) return 'mdi:battery-charging';
        if (batteryLevel <= 5) return 'mdi:battery-alert-variant-outline';

        const roundedLevel = Math.min(100, Math.ceil(batteryLevel / 10) * 10);
        if (roundedLevel === 0) return 'mdi:battery-outline';
        if (roundedLevel === 100) return 'mdi:battery';
        return `mdi:battery-${roundedLevel}`;
    }

    _getModeIcon(mode) {
        const cleanMode = String(mode).toLowerCase().replace(/ /g, '_');
        if (MODE_ICONS[cleanMode]) return MODE_ICONS[cleanMode];
        // oclean_ble has some forty programmes, named by what they do.
        const kind = this._entityIds?.integration === 'oclean_ble'
            && [[/whiten/, 'whiten'], [/gum/, 'gum_care'], [/spa|massage/, 'massage'],
                [/sensitiv|gentle/, 'sensitive'], [/clean|brush/, 'clean']].find(([re]) => re.test(cleanMode));
        return MODE_ICONS[kind ? kind[1] : 'default'];
    }

    _getModeLabel(mode) {
        const cleanMode = String(mode).toLowerCase().replace(/ /g, '_');
        const key = 'mode_' + cleanMode;
        const translated = t(this._textHass, key);
        return translated !== key ? translated : mode.replace(/_/g, ' ');
    }

    _handleModeChipClick(e) {
        const entityIds = this._entityIds;
        const hass = this._hass;
        if (!hass || !entityIds) return;

        const status = entityIds.base_entity ? hass.states[entityIds.base_entity]?.state : 'unknown';
        const active = this._isActive(status);
        const modeSelectState = entityIds.mode_select ? hass.states[entityIds.mode_select] : null;
        const canSelect = entityIds.mode_select
            && modeSelectState?.state !== 'unavailable'
            && !active;

        if (canSelect) {
            this._showModeDropdown = !this._showModeDropdown;
            // Opens downward, and upward only where there is more room for it.
            const chip = e?.currentTarget?.getBoundingClientRect?.();
            const below = chip ? window.innerHeight - chip.bottom : 0;
            this._modeDropdownUp = !!chip && below < MODE_DROPDOWN_HEIGHT && chip.top > below;
            // Wider than its chip: it grows towards the side of the card with more room.
            const card = this.getBoundingClientRect?.();
            const toEnd = chip && card ? card.right - chip.left : 0;
            const toStart = chip && card ? chip.right - card.left : 0;
            this._modeDropdownStart = toEnd > toStart;
            // A chip in the middle of a narrow card leaves too little on either side.
            this._modeDropdownShift = toEnd || toStart
                ? Math.max(0, MODE_DROPDOWN_WIDTH - Math.max(toEnd, toStart)) : 0;
            this.requestUpdate();
        } else {
            this._showMoreInfo(entityIds.mode || entityIds.mode_select);
        }
    }

    _closeModeDropdown() {
        this._showModeDropdown = false;
        this.requestUpdate();
    }

    async _selectMode(option) {
        this._showModeDropdown = false;
        this.requestUpdate();
        await this._hass.callService('select', 'select_option', {
            entity_id: this._entityIds.mode_select,
            option: option
        });
    }

    _formatTime(seconds) {
        const secs = parseInt(seconds);
        if (isNaN(secs) || secs < 0) return '0:00';

        const minutes = Math.floor(secs / 60);
        const remainingSeconds = secs % 60;
        return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
    }

    static get styles() {
        return unsafeCSS(styles);
    }

    static getConfigElement() {
        return document.createElement('toothbrush-card-editor');
    }

    static getStubConfig(hass) {
        const entry = Object.values(hass.entities).find(isMainStateEntity);
        return { device_id: entry ? entry.device_id : "" };
    }
}
