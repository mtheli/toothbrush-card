export const CONN_ICONS = {
    sync: 'M12,18A6,6 0 0,1 6,12C6,11 6.25,10.03 6.7,9.2L5.24,7.74C4.46,8.97 4,10.43 4,12A8,8 0 0,0 12,20V23L16,19L12,15M12,4V1L8,5L12,9V6A6,6 0 0,1 18,12C18,13 17.75,13.97 17.3,14.8L18.76,16.26C19.54,15.03 20,13.57 20,12A8,8 0 0,0 12,4Z',
    bluetooth: 'M17.71 7.71L12 2h-1v7.59L6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 11 14.41V22h1l5.71-5.71-4.3-4.29 4.3-4.29zM13 5.83l1.88 1.88L13 9.59V5.83zm1.88 10.46L13 18.17v-3.76l1.88 1.88z',
    // Shown in place of the plain glyph while a session is running
    // (mdiBluetoothTransfer). The three connection states differ in weight
    // already, but a second cue that survives any theme is worth the one
    // extra path: weight says how present the connection is, shape says
    // whether anything is moving over it.
    bluetooth_settings: 'M14.88,16.29L13,18.17V14.41M13,5.83L14.88,7.71L13,9.58M17.71,7.71L12,2H11V9.58L6.41,5L5,6.41L10.59,12L5,17.58L6.41,19L11,14.41V22H12L17.71,16.29L13.41,12M15,24H17V22H15M7,24H9V22H7M11,24H13V22H11V24Z',
    bluetooth_transfer: 'M14.71,7.71L10.41,12L14.71,16.29L9,22H8V14.41L3.41,19L2,17.59L7.59,12L2,6.41L3.41,5L8,9.59V2H9L14.71,7.71M10,5.83V9.59L11.88,7.71L10,5.83M11.88,16.29L10,14.41V18.17L11.88,16.29M22,8H20V11H18V8H16L19,4L22,8M22,16L19,20L16,16H18V13H20V16H22Z',
    // And in place of it when there is no connection at all
    // (mdiBluetoothOff). Weight alone already told the three states apart, but
    // it needs a second icon to compare against and there is usually only one
    // on screen; shape stands on its own.
    bluetooth_off: 'M13,5.83L14.88,7.71L13.28,9.31L14.69,10.72L17.71,7.7L12,2H11V7.03L13,9.03M5.41,4L4,5.41L10.59,12L5,17.59L6.41,19L11,14.41V22H12L16.29,17.71L18.59,20L20,18.59M13,18.17V14.41L14.88,16.29',
    // The ESP bridge, in three states like Bluetooth beside it. The third one
    // is not a guess: philips_sonicare_ble only creates the bridge entity when
    // the transport actually is the bridge (binary_sensor.py), so a connected
    // handle means the bridge is carrying it.
    network: 'M15,20A1,1 0 0,0 14,19H13V17H17A2,2 0 0,0 19,15V5A2,2 0 0,0 17,3H7A2,2 0 0,0 5,5V15A2,2 0 0,0 7,17H11V19H10A1,1 0 0,0 9,20H2V22H9A1,1 0 0,0 10,23H14A1,1 0 0,0 15,22H22V20H15M7,15V5H17V15H7Z',
    network_active: 'M15,20A1,1 0 0,0 14,19H13V17H17A2,2 0 0,0 19,15V5A2,2 0 0,0 17,3H7A2,2 0 0,0 5,5V15A2,2 0 0,0 7,17H11V19H10A1,1 0 0,0 9,20H2V22H9A1,1 0 0,0 10,23H14A1,1 0 0,0 15,22H22V20H15M7,15V5H17V15H7M12,14L16,10H13V6H11V10H8L12,14Z',
    network_off: 'M1.04,5.27L5,9.23V15A2,2 0 0,0 7,17H11V19H10A1,1 0 0,0 9,20H2V22H9A1,1 0 0,0 10,23H14A1,1 0 0,0 15,22H17.77L19.77,24L21.04,22.72L2.32,4L1.04,5.27M7,11.23L10.77,15H7V11.23M15,20A1,1 0 0,0 14,19H13V17.23L15.77,20H15M22,20V21.14L20.86,20H22M7,6.14L5.14,4.28C5.43,3.53 6.16,3 7,3H17A2,2 0 0,1 19,5V15C19,15.85 18.47,16.57 17.72,16.86L15.86,15H17V5H7V6.14Z',
    // An MQTT gateway holding the BLE link for Home Assistant
    // (philips_sonicare_ble, e.g. a phone app): mdiRouterWireless online,
    // mdiRouterNetworkWireless while it carries live data, mdiRouterWirelessOff
    // offline. Shown like the ESP bridge, next to the Bluetooth icon.
    gateway: 'M20.2,5.9L21,5.1C19.6,3.7 17.8,3 16,3C14.2,3 12.4,3.7 11,5.1L11.8,5.9C13,4.8 14.5,4.2 16,4.2C17.5,4.2 19,4.8 20.2,5.9M19.3,6.7C18.4,5.8 17.2,5.3 16,5.3C14.8,5.3 13.6,5.8 12.7,6.7L13.5,7.5C14.2,6.8 15.1,6.5 16,6.5C16.9,6.5 17.8,6.8 18.5,7.5L19.3,6.7M19,13H17V9H15V13H5A2,2 0 0,0 3,15V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V15A2,2 0 0,0 19,13M8,18H6V16H8V18M11.5,18H9.5V16H11.5V18M15,18H13V16H15V18Z',
    gateway_active: 'M21 3.1L20.2 3.9C19 2.8 17.5 2.2 16 2.2C14.5 2.2 13 2.8 11.8 3.9L11 3.1C12.4 1.7 14.2 1 16 1C17.8 1 19.6 1.7 21 3.1M16 3.3C17.2 3.3 18.4 3.8 19.3 4.7L18.5 5.5C17.8 4.8 16.9 4.5 16 4.5C15.1 4.5 14.2 4.8 13.5 5.5L12.7 4.7C13.6 3.8 14.8 3.3 16 3.3M17 10H19C19.53 10 20.04 10.21 20.41 10.59C20.79 10.96 21 11.47 21 12V14C21 14.53 20.79 15.04 20.41 15.41C20.04 15.79 19.53 16 19 16H13V18H14C14.55 18 15 18.45 15 19H22V21H15C15 21.55 14.55 22 14 22H10C9.45 22 9 21.55 9 21H2V19H9C9 18.45 9.45 18 10 18H11V16H5C4.47 16 3.96 15.79 3.59 15.41C3.21 15.04 3 14.53 3 14V12C3 11.47 3.21 10.96 3.59 10.59C3.96 10.21 4.47 10 5 10H15V6H17V10M5 14H7V12H5V14M8.5 14H10.5V12H8.5V14M12 14H14V12H12V14Z',
    gateway_off: 'M11.8 5.9L11 5.1C12.4 3.7 14.2 3 16 3S19.6 3.7 21 5.1L20.2 5.9C19 4.8 17.5 4.2 16 4.2S13 4.8 11.8 5.9M21 15C21 13.9 20.1 13 19 13H17V9H15V11.8L21 17.8V15M18.5 7.5L19.3 6.7C18.4 5.8 17.2 5.3 16 5.3S13.6 5.8 12.7 6.7L13.5 7.5C14.2 6.8 15.1 6.5 16 6.5C16.9 6.5 17.8 6.8 18.5 7.5M22.1 21.5L20.8 22.8L19.1 21H5C3.9 21 3 20.1 3 19V15C3 13.9 3.9 13 5 13H11.1L1.1 3L2.4 1.7L22.1 21.5M8 16H6V18H8V16M11.5 16H9.5V18H11.5V16M15 16.9L14.1 16H13V18H15V16.9Z',
    // Charging station (mdiPowerPlug). Shown next to the Bluetooth icon when
    // the handle is paired with one — a path indicator, never a fault: a
    // station that is merely idle looks exactly like a working one.
    charger: 'M16,7V3H14V7H10V3H8V7H8C7,7 6,8 6,9V14.5L9.5,18V21H14.5V18L18,14.5V9C18,8 17,7 16,7Z',
};

export const MODE_ICONS = {
    // OralB modes
    "daily_clean": "mdi:repeat-once",
    "deep_clean": "mdi:water",
    // oralb_live spells two modes differently from the built-in oralb
    // integration: gentle_white has no counterpart there at all, and
    // tongue_clean is its name for tongue_cleaning.
    "gentle_white": "mdi:shimmer",
    "gum_care": "mdi:tooth-outline",
    "intense": "mdi:shape-circle-plus",
    "massage": "mdi:spa",
    "off": "mdi:power",
    "sensitive": "mdi:feather",
    "settings": "mdi:cog-outline",
    "smart_adapt": "mdi:auto-fix",
    "super_sensitive": "mdi:feather",
    "tongue_clean": "mdi:gate-and",
    "tongue_cleaning": "mdi:gate-and",
    "turbo": "mdi:car-turbocharger",
    "whiten": "mdi:shimmer",
    "whitening": "mdi:shimmer",
    // Sonicare modes
    "clean": "mdi:toothbrush-electric",
    "white_plus": "mdi:shimmer",
    "gum_health": "mdi:tooth-outline",
    "deep_clean_plus": "mdi:water",
    "tongue_care": "mdi:emoticon-tongue-outline",
    "default": "mdi:brush-variant"
};

// --- Oral-B display face (FF0A), latched at the end of a session ------------
// oralb_live mirrors the handle's own display as `sensor.*_smiley`: `off`,
// `standard` and `special_2`..`special_11`. Raw paths rather than `mdi:` names
// so @mdi/js stays out of the bundle, matching CONN_ICONS above.
//
// The glyphs are standard MDI emoticons, not copies of what the handle draws.
// They name the tier a value falls into; the handle's own drawing for the same
// value differs between generations, so tracing one would be wrong on the
// other. Values still undecoded render a question mark plus their raw name,
// which is what turns every installed card into a reporter for issue #20 — a
// face would have to pick a mouth, and every mouth is a verdict we cannot back
// yet.

// MDI has no face with star eyes (mdi:star-face is a star-SHAPED face), so
// special_10 is drawn here: the standard outline ring and happy mouth with the
// eyes replaced by two 5-point stars, cut fat enough to read at 34 px.
const SMILEY_STAR_EYES = 'M12,2C6.47,2 2,6.47 2,12C2,17.53 6.47,22 12,22C17.53,22 22,17.53 22,12C22,6.47 17.53,2 12,2M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20ZM12,18C14.33,18 16.3,16.54 17.11,14.5H6.89C7.69,16.54 9.67,18 12,18ZM8.50,6.00L9.50,7.92L11.64,8.28L10.12,9.83L10.44,11.97L8.50,11.00L6.56,11.97L6.88,9.83L5.36,8.28L7.50,7.92ZM15.50,6.00L16.50,7.92L18.64,8.28L17.12,9.83L17.44,11.97L15.50,11.00L13.56,11.97L13.88,9.83L12.36,8.28L14.50,7.92Z';

// mdi:medal — special_11 is "time AND pressure fulfilled", a standard met, not
// a rank won, so deliberately not a podium or trophy.
const SMILEY_MEDAL = 'M20,2H4V4L9.81,8.36C6.14,9.57 4.14,13.53 5.35,17.2C6.56,20.87 10.5,22.87 14.19,21.66C17.86,20.45 19.86,16.5 18.65,12.82C17.95,10.71 16.3,9.05 14.19,8.36L20,4V2M14.94,19.5L12,17.78L9.06,19.5L9.84,16.17L7.25,13.93L10.66,13.64L12,10.5L13.34,13.64L16.75,13.93L14.16,16.17L14.94,19.5Z';
// mdi:emoticon-happy-outline
const SMILEY_HAPPY = 'M20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12M22,12A10,10 0 0,1 12,22A10,10 0 0,1 2,12A10,10 0 0,1 12,2A10,10 0 0,1 22,12M10,9.5C10,10.3 9.3,11 8.5,11C7.7,11 7,10.3 7,9.5C7,8.7 7.7,8 8.5,8C9.3,8 10,8.7 10,9.5M17,9.5C17,10.3 16.3,11 15.5,11C14.7,11 14,10.3 14,9.5C14,8.7 14.7,8 15.5,8C16.3,8 17,8.7 17,9.5M12,17.23C10.25,17.23 8.71,16.5 7.81,15.42L9.23,14C9.68,14.72 10.75,15.23 12,15.23C13.25,15.23 14.32,14.72 14.77,14L16.19,15.42C15.29,16.5 13.75,17.23 12,17.23Z';
// mdi:emoticon-neutral-outline
const SMILEY_NEUTRAL = 'M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20M8.5,11A1.5,1.5 0 0,1 7,9.5A1.5,1.5 0 0,1 8.5,8A1.5,1.5 0 0,1 10,9.5A1.5,1.5 0 0,1 8.5,11M17,9.5A1.5,1.5 0 0,1 15.5,11A1.5,1.5 0 0,1 14,9.5A1.5,1.5 0 0,1 15.5,8A1.5,1.5 0 0,1 17,9.5M16,14V16H8V14H16Z';
// mdi:emoticon-sad-outline
const SMILEY_SAD = 'M20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12M22,12A10,10 0 0,1 12,22A10,10 0 0,1 2,12A10,10 0 0,1 12,2A10,10 0 0,1 22,12M15.5,8C16.3,8 17,8.7 17,9.5C17,10.3 16.3,11 15.5,11C14.7,11 14,10.3 14,9.5C14,8.7 14.7,8 15.5,8M10,9.5C10,10.3 9.3,11 8.5,11C7.7,11 7,10.3 7,9.5C7,8.7 7.7,8 8.5,8C9.3,8 10,8.7 10,9.5M12,14C13.75,14 15.29,14.72 16.19,15.81L14.77,17.23C14.32,16.5 13.25,16 12,16C10.75,16 9.68,16.5 9.23,17.23L7.81,15.81C8.71,14.72 10.25,14 12,14Z';
// mdi:help-circle-outline — the undecoded marker
const SMILEY_UNKNOWN = 'M11,18H13V16H11V18M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,6A4,4 0 0,0 8,10H10A2,2 0 0,1 12,8A2,2 0 0,1 14,10C14,12 11,11.75 11,15H13C13,12.75 16,12.5 16,10A4,4 0 0,0 12,6Z';

// Gold is deliberately absent: it belongs to the score chip, and a third accent
// clashes with a badge that is already green or amber. `perfect` and
// `excellent` share green and are told apart by shape, which reads at 34 px.
export const SMILEY_TIERS = {
    perfect:   { path: SMILEY_MEDAL,     color: 'green' },
    excellent: { path: SMILEY_STAR_EYES, color: 'green' },
    good:      { path: SMILEY_HAPPY,     color: 'green' },
    fair:      { path: SMILEY_NEUTRAL,   color: 'amber' },
    poor:      { path: SMILEY_SAD,       color: 'red'   },
};

// `standard` is the handle's own name for a face rather than a placeholder
// like special_N, so it is treated as decoded and never asks to be reported.
export const SMILEY_SENTIMENT = {
    // `standard` is the bottom of the scale, not the everyday face it was
    // taken for. Measured 2026-08 on both handles: the value appears in the
    // second a session ends, holds the ~30 s the display stays lit and then
    // sleeps to `off`, exactly as every other result face does - and between
    // sessions the reading is `off`, never this. Three sessions under 30 s
    // produced it on an iO6 and an iO8 alike, each with a frowning handle
    // display. A capture from an earlier night shows it as the first rung
    // rather than a value beside the scale: within one session the face went
    // 0, 1, 2, 4, 5, 6 and never back.
    standard: 'poor',         // frown — a session barely begun
    // 2–6 decoded 2026-08 from advertisement captures photographed against
    // the handle display, on an iO6 and an iO8 alike (issue #20). The value
    // only ever climbs within a session - six recorded sessions, not one step
    // back - so what is decoded is the order, and the tiers below follow it.
    //
    // Deliberately no seconds: the captures put the same value at 70 s and at
    // 81 s and two different values at 70 s on the two handles, so the handle
    // is weighing more than the clock. How far somebody got is what the value
    // reports; how long that took is not the same question.
    special_2: 'fair',        // neutral
    special_3: 'fair',        // the same tier's second variant
    special_4: 'good',        // half smile
    special_5: 'good',        // full smile — a completed run
    special_6: 'excellent',   // star eyes — the top of this generation's scale
    special_10: 'excellent',  // star eyes, full smile — hipp0o, issue #20
    special_11: 'perfect',    // "everything regarding cleaning time and
                              //  pressure is fulfilled" — hipp0o, issue #20
    // special_7, 8 and 9 undecoded — never observed on any handle so far.
};

// Where a mode's session ends on a face other than the one the scale above
// gives it. Only what was seen on a handle's display (issue #29): an iO 10
// ended Tongue Clean runs of 22 to 29 s on special_6 with an ordinary smile,
// round eyes, not the star eyes special_6 means after a Daily Clean on an
// iO 6 or iO 8; a 30 s run ended on special_9 with star eyes. Display rules
// for those observations, not a decoding: special_9 stays unknown in every
// other mode, and no seconds are used, the handle decides.
const MODE_SENTIMENT = {
    tongue_clean: { special_6: 'good', special_9: 'excellent' },
    tongue_cleaning: { special_6: 'good', special_9: 'excellent' },
};

/**
 * The badge face for a smiley sensor state, or null when there is nothing to
 * show. Undecoded values carry `code` so the badge can print the raw value.
 */
export const smileyTier = (state, mode = null) => {
    if (!state || state === 'off') return null;
    const sentiment = MODE_SENTIMENT[mode]?.[state] || SMILEY_SENTIMENT[state];
    return SMILEY_TIERS[sentiment]
        || { path: SMILEY_UNKNOWN, color: 'muted', code: state };
};
// The banner's two ways: into a session's teeth (mdiToothOutline) and back
// to the week or the day it was picked from (mdiCalendarWeekOutline,
// mdiCalendarTodayOutline). Pictures of where they lead, not arrows.
export const NAV_ICONS = {
    open: "M7,2C4,2 2,5 2,8C2,10.11 3,13 4,14C5,15 6,22 8,22C12.54,22 10,15 12,15C14,15 11.46,22 16,22C18,22 19,15 20,14C21,13 22,10.11 22,8C22,5 20,2 17,2C14,2 14,3 12,3C10,3 10,2 7,2M7,4C9,4 10,5 12,5C14,5 15,4 17,4C18.67,4 20,6 20,8C20,9.75 19.14,12.11 18.19,13.06C17.33,13.92 16.06,19.94 15.5,19.94C15.29,19.94 15,18.88 15,17.59C15,15.55 14.43,13 12,13C9.57,13 9,15.55 9,17.59C9,18.88 8.71,19.94 8.5,19.94C7.94,19.94 6.67,13.92 5.81,13.06C4.86,12.11 4,9.75 4,8C4,6 5.33,4 7,4Z",
    week: "M5 3H6V1H8V3H16V1H18V3H19C20.11 3 21 3.89 21 5V19C21 20.1 20.11 21 19 21H5C3.9 21 3 20.11 3 19V5C3 3.89 3.9 3 5 3M5 19H19V9H5V19M5 7H19V5H5V7M17 11V13H7V11H17",
    today: "M19 3H18V1H16V3H8V1H6V3H5C3.9 3 3 3.89 3 5V19C3 20.11 3.9 21 5 21H19C20.11 21 21 20.11 21 19V5C21 3.89 20.11 3 19 3M19 19H5V9H19V19M19 7H5V5H19M7 11H12V16H7",
};
