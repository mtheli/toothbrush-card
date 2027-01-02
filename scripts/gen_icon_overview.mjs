// Generates docs/icon-overview.html: every state icon the card can show,
// with its trigger condition, MDI name and colour value.
//
// The state conditions, icon names and palette below mirror the logic in
// src/toothbrush-card.js (_getBatteryIcon, _getBatteryChipColor,
// _getPressureClass, _intensityFraction, MODE_ICONS, score tiers, headSvg)
// and must be kept in sync when that logic changes.
//
// Also writes the icons the README shows to docs/icons/.
//
// Usage:  node scripts/gen_icon_overview.mjs
// PNG:    chromium --headless --screenshot=docs/icon-overview.png \
//           --window-size=1120,6860 --hide-scrollbars docs/icon-overview.html
//         The height has to cover the whole page - Chrome captures exactly the
//         window - so it grows with the reference. See docs/ICONS.md.
import { readFileSync, writeFileSync, mkdirSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
import {
    mdiBatteryUnknown, mdiBatteryAlertVariantOutline,
    mdiBattery10, mdiBattery20, mdiBattery30, mdiBattery40, mdiBattery50,
    mdiBattery60, mdiBattery70, mdiBattery80, mdiBattery90, mdiBattery,
    mdiBatteryCharging, mdiBatteryClock, mdiStarOutline, mdiStarHalfFull, mdiStar, mdiRepeatOnce,
    mdiWater, mdiToothOutline, mdiShapeCirclePlus, mdiSpa, mdiPower,
    mdiFeather, mdiCogOutline, mdiAutoFix, mdiGateAnd, mdiCarTurbocharger, mdiShimmer,
    mdiToothbrushElectric, mdiEmoticonTongueOutline, mdiBrushVariant,
    mdiToothbrush,
} from '@mdi/js';

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), '..');
const version = JSON.parse(readFileSync(join(repoRoot, 'package.json'), 'utf8')).version;
const generated = new Date().toISOString().slice(0, 10);
const iconsJs = readFileSync(join(repoRoot, 'src/icons.js'), 'utf8');
const link = {};
for (const [map, keys] of [['LINK_ICONS', ['on', 'reading', 'near', 'off']],
    ['PATH_ICONS', ['bridge', 'bridge_off', 'gateway', 'gateway_off', 'charger']]]) {
    for (const key of keys) link[key] = iconsJs.match(new RegExp(`${map} = \\{[\\s\\S]*?\\b${key}: '([^']+)'`))[1];
}
// Smiley paths are card-own constants (raw paths, not mdi: names) — read them
// from the source so this stays one definition, like LINK_ICONS above.
const smiley = {};
for (const key of ['SMILEY_STAR_EYES', 'SMILEY_MEDAL', 'SMILEY_HAPPY',
                   'SMILEY_NEUTRAL', 'SMILEY_SAD', 'SMILEY_UNKNOWN']) {
    smiley[key] = iconsJs.match(new RegExp(`const ${key} = '([^']+)'`))[1];
}

// Week and today: the ways through the banner live in icons.js, the rest are
// constants of the card itself.
const nav = {};
for (const key of ['open', 'week', 'today']) {
    nav[key] = iconsJs.match(new RegExp(`NAV_ICONS = \\{[\\s\\S]*?\\b${key}: "([^"]+)"`))[1];
}
const cardJs = readFileSync(join(repoRoot, 'src/toothbrush-card.js'), 'utf8');
const own = {};
for (const key of ['FIRE_PATH', 'SUN_PATH', 'MOON_PATH', 'INFO_PATH']) {
    own[key] = cardJs.match(new RegExp(`const ${key} = '([^']+)'`))[1];
}

// Card palette (chip colour classes): Home Assistant theme tokens, rendered
// here with their default light theme values.
const C = {
    green: '#43a047', amber: '#ffa600', red: '#db4437', gold: '#ffc107',
    blue: '#009ac7', muted: '#bdbdbd',
    intLow: '#00bcd4', intMed: '#926bc7', intHigh: '#e91e63',
    primary: '#009ac7', btActive: '#009ac7', idle: '#727272',
};

const svg = (path, color, opacity = 1, size = 28) =>
    `<svg width="${size}" height="${size}" viewBox="0 0 24 24" style="opacity:${opacity}"><path fill="${color}" d="${path}"/></svg>`;

const cell = (iconHtml, state, name, hex) => `
    <div class="cell">
      <div class="ic">${iconHtml}</div>
      <div class="st">${state}</div>
      <div class="nm">${name}</div>
      <div class="hx"><span class="sw" style="background:${hex.split(' ')[0]}"></span>${hex}</div>
    </div>`;

// `who` is the list of integrations a section applies to, rendered as pills
// beside the heading rather than buried in the note: which handles a reading
// exists on is the first thing someone scanning this page wants to know.
// A qualifier after " · " is set apart, so the pill itself stays the bare
// integration name and the list still reads as a set.
const pill = (label) => {
    const [name, qualifier] = label.split(' · ');
    return `<span class="pill">${name}${qualifier ? `<i>${qualifier}</i>` : ''}</span>`;
};

const section = (title, who, note, cells) => `
  <div class="section">
    <div class="head">
      <h3>${title}</h3>
      ${who ? `<div class="pills">${who.map(pill).join('')}</div>` : ''}
    </div>
    ${note ? `<p class="note">${note}</p>` : ''}
    <div class="grid">${cells.join('')}</div>
  </div>`;

// Sections are grouped by *where on the card* the icon appears, because that is
// the question someone arrives with: they have seen something on their card and
// want to know what it means. Grouping by reading instead would scatter the
// header icons across the page and leave the badge looking like a chip.
const group = (title, blurb, sections) => `
  <section class="group">
    <div class="ghead">
      <h2>${title}</h2>
      <p>${blurb}</p>
    </div>
    ${sections.join('\n')}
  </section>`;

const header = [];
const chips = [];
const badge = [];
const other = [];

// Brush-head glyph: capsule with quarter-step fill, as drawn by headSvg()
// `tag` keeps the clip-path id unique where the same step/colour pair is drawn
// twice - the wear scale and the countdown share several of them, and two
// elements answering to one id is invalid markup even where it happens to
// render.
const headSvg = (steps, color, size = 28, tag = '') => {
    const clipY = 30 - steps * 7.5;
    const cap = 'M11,5 C11,1.5 13,0 15.5,0 C18,0 20,1.5 20,5 L20,25 C20,28.5 18,30 15.5,30 C13,30 11,28.5 11,25 Z';
    const id = `hf${steps}${color.slice(1)}${tag}`;
    return `<svg width="${Math.round(size * 0.8)}" height="${size}" viewBox="0 0 24 30">
      <defs><clipPath id="${id}"><rect x="0" y="${clipY}" width="24" height="${30 - clipY}"/></clipPath></defs>
      <path d="${cap}" fill="${color}" opacity=".8" clip-path="url(#${id})"/>
      <path d="${cap}" fill="none" stroke="#888" stroke-width="2"/>
      <g stroke="#888" stroke-width="1.7"><line x1="10.5" y1="4" x2="3" y2="4"/><line x1="10.5" y1="8" x2="2.5" y2="8"/><line x1="10.5" y1="12" x2="3" y2="12"/><line x1="10.5" y1="16" x2="4.5" y2="16"/></g>
    </svg>`;
};

// Pressure bars as drawn in the chip (4 bars, heights 5/9/13/18)
// The intensity dial, mirroring .intensity-dial in the card's stylesheet: a
// 240° arc of radius 8.5 around (12, 13), the needle carrying the value and
// the arc behind it held back to 30 % so the two read as instrument and
// reading rather than as one stroke.
const ARC = 'M4.64 17.25 A8.5 8.5 0 1 1 19.36 17.25';
const intensityDial = (fraction, color, size = 28) => {
    const radians = (210 - 240 * fraction) * Math.PI / 180;
    const x = (12 + 5.2 * Math.cos(radians)).toFixed(2);
    const y = (13 - 5.2 * Math.sin(radians)).toFixed(2);
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24">
        <path d="${ARC}" fill="none" stroke="#e5e7eb" stroke-width="2.8" stroke-linecap="round" pathLength="100"/>
        <path d="${ARC}" fill="none" stroke="${color}" stroke-width="2.8" stroke-linecap="round"
              opacity="0.55" pathLength="100" stroke-dasharray="${Math.round(fraction * 100)} 100"/>
        <line x1="12" y1="13" x2="${x}" y2="${y}" stroke="${color}" stroke-width="1.8" stroke-linecap="round"/>
        <circle cx="12" cy="13" r="1.5" fill="${color}"/>
    </svg>`;
};

const pressureBars = (active, color) => {
    const h = [5, 9, 13, 18];
    return `<svg width="30" height="22" viewBox="0 0 30 22">${h.map((hh, i) =>
        `<rect x="${i * 7.5}" y="${20 - hh}" width="5" height="${hh}" rx="1.5" fill="${
            (active === 'all' || i < active) ? color : '#e5e7eb'}"/>`).join('')}</svg>`;
};

// The round toothbrush at the left of the header, as the card draws it: the
// icon's color over a 20 % tint of itself, on the tinted header or in a ring.
// The connection is a badge on it, as on Home Assistant's tile card.
// Pale as in .link-badge: 18 % of the color on the (white) card behind it.
const pale = (hex) => `#${[1, 3, 5].map((i) => Math.round(255 - 0.18 * (255 - parseInt(hex.slice(i, i + 2), 16))).toString(16).padStart(2, '0')).join('')}`;
const linkBadge = (kind, color, size = 16) => `<svg width="${size}" height="${size}" viewBox="0 0 16 16"><circle cx="8" cy="8" r="8" fill="${pale(color)}"/><path transform="translate(2 2) scale(.5)" fill="${color}" d="${link[kind]}"/></svg>`;
const brushIcon = (color, { ring = '', header: tint = '', badge: mark = '', path = '' } = {}) => `<span style="display:inline-flex;padding:4px 10px ${path ? 8 : 4}px;border-radius:8px;${tint ? `background:${tint}1f` : ''}"><span style="position:relative;display:inline-flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:50%;background:${color}33;${ring ? `box-shadow:0 0 0 2px ${ring}` : ''}">${svg(mdiToothbrushElectric, color, 1, 24)}${mark && `<span style="position:absolute;top:-3px;right:-6px;line-height:0">${mark}</span>`}${path && `<span style="position:absolute;bottom:-3px;right:-6px;line-height:0">${path}</span>`}</span></span>`;
header.push(section('Toothbrush', ['all integrations'], 'The icon tells the state of the brush. The accent color - accent_color, or the color the handle reports for its light ring - never replaces it: it tints the header around it, or draws a ring around the icon with accent_style: icon.', [
    cell(brushIcon('#9e9e9e'), 'not brushing', 'mdi:toothbrush-electric', 'var(--state-inactive-color)'),
    cell(brushIcon(C.primary), 'brushing', 'mdi:toothbrush-electric', 'var(--primary-color)'),
    cell(brushIcon(C.red), 'brushing too hard', 'mdi:toothbrush-electric', 'var(--error-color)'),
    cell(brushIcon('#9e9e9e', { header: '#0085ff' }), 'accent, whole header', 'accent_style: header (default)', '#0085ff example'),
    cell(brushIcon('#9e9e9e', { ring: '#0085ff' }), 'accent, ring', 'accent_style: icon', '#0085ff example'),
]));

header.push(section('Connection', ['all integrations'], 'A pale badge at the top right of the toothbrush, sized and placed as on a Home Assistant tile card; the one-row tile shows it too. The ring appears in the tile, today and week views while the brush is being connected. Its tooltip says the same in words, and whether live data is coming in.', [
    cell(brushIcon('#9e9e9e', { badge: linkBadge('on', C.primary) }), 'connected', 'mdi:bluetooth', 'var(--primary-color)'),
    cell(brushIcon('#9e9e9e', { badge: `<span style="display:inline-block;border-radius:50%;box-shadow:0 0 0 2px #fff,0 0 0 3px ${C.primary}73">${linkBadge('on', C.primary)}</span>` }), 'being connected', 'mdi:bluetooth with a ring', 'var(--primary-color)'),
    cell(brushIcon('#9e9e9e', { badge: linkBadge('reading', C.primary) }), 'reading stored sessions', 'mdi:sync', 'var(--primary-color)'),
    cell(brushIcon('#9e9e9e', { badge: linkBadge('near', C.primary) }), 'in reach, not connected', 'mdi:access-point', 'var(--primary-color)'),
    cell(brushIcon('#9e9e9e', { badge: linkBadge('off', '#9e9e9e') }), 'not connected', 'mdi:bluetooth-off', 'var(--state-inactive-color)'),
]));

const via = (key, color) => brushIcon('#9e9e9e', { badge: linkBadge('off', '#9e9e9e'), path: linkBadge(key, color) });
header.push(section('Reached through', ['philips_sonicare_ble', 'oralb_live'], 'A second badge at the bottom right, only where the brush is reached through an ESP bridge or an MQTT gateway (philips_sonicare_ble) or is paired with a charging station (oralb_live). Offline is not a warning: a bridge may be switched off for most of the day. A charging station is always blue.', [
    cell(via('bridge', C.primary), 'ESP bridge online', 'mdi:network-outline', 'var(--primary-color)'),
    cell(via('bridge_off', '#9e9e9e'), 'ESP bridge offline', 'mdi:network-off-outline', 'var(--state-inactive-color)'),
    cell(via('gateway', C.primary), 'MQTT gateway online', 'mdi:router-wireless', 'var(--primary-color)'),
    cell(via('gateway_off', '#9e9e9e'), 'MQTT gateway offline', 'mdi:router-wireless-off', 'var(--state-inactive-color)'),
    cell(via('charger', C.primary), 'charging station', 'mdi:power-plug', 'var(--primary-color)'),
]));

// The brush head of a card for one person, with the badge it can carry.
const headPath = readFileSync(join(repoRoot, 'src/toothbrush-card.js'), 'utf8').match(/const HEAD_PATH = '([^']+)'/)[1];
const headBadge = (sign, on = false) => `<span style="position:relative;display:inline-flex">${svg(headPath, on ? C.btActive : '#6b7280', on ? 1 : 0.6)}${sign
    ? `<span style="position:absolute;right:-6px;bottom:-4px;width:16px;height:16px;border-radius:8px;font-size:13px;line-height:16px;font-weight:700;text-align:center;background:${C.primary};color:#fff">${sign}</span>` : ''}</span>`;
header.push(section('Brush heads of a person', ['philips_sonicare_ble · person'], 'Shown only on a card with a person set. Opens the list of that person\'s brush heads. It says whether the head on the handle is this person\'s, so of several cards the one in use stands out in every view, and with a badge that there is something to do.', [
    cell(headBadge('', true), 'their head is on the handle', 'card-own SVG (HEAD_PATH)', 'var(--primary-color)'),
    cell(headBadge(''), 'another head, or none', 'card-own SVG (HEAD_PATH)', 'var(--secondary-text-color) op.0.6'),
    cell(headBadge('+'), 'a head to assign', 'badge, either colour', 'var(--primary-color)'),
    cell(headBadge('!'), 'heads are not recorded', 'badge', 'var(--primary-color)'),
]));

// The people of a brush that does not tell its brush heads apart.
const personPath = readFileSync(join(repoRoot, 'src/toothbrush-card.js'), 'utf8').match(/const PERSON_PATH = '([^']+)'/)[1];
const peoplePath = readFileSync(join(repoRoot, 'src/toothbrush-card.js'), 'utf8').match(/const PEOPLE_PATH = '([^']+)'/)[1];
header.push(section('People sharing a brush', ['without brush head recognition · person'], 'Shown only on a card with a person set, once a time per person or a brushing order is set for the handle. Opens what is set. It does not say who is brushing.', [
    cell(svg(peoplePath, C.btActive), 'by time or by order', 'card-own SVG (PEOPLE_PATH)', 'var(--primary-color)'),
    cell(svg(personPath, C.btActive), 'whose session? not known (line below the week)', 'card-own SVG (PERSON_PATH)', 'var(--primary-color)'),
]));

header.push(section('Device menu', ['all integrations'], 'Opens the Home Assistant device page. Card-own dots rather than an MDI glyph, so it matches the other header icons in weight.', [
    cell(`<svg width="28" height="28" viewBox="0 0 24 24"><g fill="#727272"><circle cx="12" cy="5" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="12" cy="19" r="1.5"/></g></svg>`, 'more info (⋮)', 'card-own dots', 'var(--secondary-text-color)'),
]));

const batLevels = [
    [mdiBatteryUnknown, 'unavailable', 'battery-unknown', C.muted, 'var(--disabled-text-color)'],
    [mdiBatteryAlertVariantOutline, '≤ 5 %', 'battery-alert-variant-outline', C.red, 'var(--error-color)'],
    [mdiBattery10, '6–15 %', 'battery-10', C.red, 'var(--error-color)'],
    [mdiBattery20, '16–20 %', 'battery-20', C.amber, 'var(--warning-color)'],
    [mdiBattery30, '21–30 %', 'battery-30', C.amber, 'var(--warning-color)'],
    [mdiBattery40, '31–40 %', 'battery-40', C.green, 'var(--success-color)'],
    [mdiBattery50, '41–50 %', 'battery-50', C.green, 'var(--success-color)'],
    [mdiBattery60, '51–60 %', 'battery-60', C.green, 'var(--success-color)'],
    [mdiBattery70, '61–70 %', 'battery-70', C.green, 'var(--success-color)'],
    [mdiBattery80, '71–80 %', 'battery-80', C.green, 'var(--success-color)'],
    [mdiBattery90, '81–90 %', 'battery-90', C.green, 'var(--success-color)'],
    [mdiBattery, '91–100 %', 'battery', C.green, 'var(--success-color)'],
    [mdiBatteryCharging, 'charging (any level)', 'battery-charging', C.green, 'colour follows level'],
];

chips.push(section('Battery', ['all integrations'], 'Icon step: ceil(level/10)·10 (_getBatteryIcon) · colour: ≤15 red, ≤30 amber, otherwise green (_getBatteryChipColor).', batLevels.map(([p, s, n, c, hx]) => cell(svg(p, c), s, `mdi:${n}`, hx))));

chips.push(section('Battery time', ['oralb_live'], 'Brushing time left on the current charge, placeable as battery_time (chip or corner); never part of the battery chip, which stays as it is. One fixed icon: the estimate has no maximum behind it, so there is no honest fill level. The colour follows the battery level (same thresholds as the battery chip). Value: minutes below an hour, then hours with one decimal, whole from 10 h. Hidden while the sensor is unknown or unavailable; greyed while it is marked assumed_state (after a restart, and while the brush sleeps between sessions), as the last known value.', [
    cell(svg(mdiBatteryClock, C.green), 'battery &gt; 30 %', 'mdi:battery-clock', 'var(--success-color)'),
    cell(svg(mdiBatteryClock, C.amber), 'battery 16–30 %', 'mdi:battery-clock', 'var(--warning-color)'),
    cell(svg(mdiBatteryClock, C.red), 'battery ≤ 15 %', 'mdi:battery-clock', 'var(--error-color)'),
    cell(svg(mdiBatteryClock, C.muted), 'not confirmed (assumed_state)', 'mdi:battery-clock', 'var(--disabled-text-color)'),
]));

chips.push(section('Pressure', ['oralb', 'oralb_live', 'philips_sonicare_ble', 'laifen_ble · Wave Pro', 'gum'], 'A drawn staircase rather than an icon, so the level is visible without reading the value. Chip and corner show the same bars. Traffic-light palette: pressing too hard is a warning, unlike intensity.', [
    cell(pressureBars(1, C.amber), 'low', 'bars 1/4', 'var(--warning-color)'),
    cell(pressureBars(2, C.green), 'normal / medium', 'bars 2/4', 'var(--success-color)'),
    cell(pressureBars('all', C.red), 'high', 'bars 4/4', 'var(--error-color)'),
]));

chips.push(section('Intensity', ['philips_sonicare_ble', 'laifen_ble'], 'A drawn dial rather than an icon: a Laifen handle reports a level of 1-10 (11-20 in the high-frequency mode), and three speedometer variants could express almost none of it. Chip and corner show the same dial, only at different sizes. Deliberately NOT the traffic-light palette — intensity is a chosen setting, a high level must never read as a warning.', [
    cell(intensityDial(0.08, C.intLow), 'strength 1 of 10', 'drawn arc + needle', 'var(--cyan-color)'),
    cell(intensityDial(0.45, C.intMed), 'strength 5 of 10', 'drawn arc + needle', 'var(--purple-color)'),
    cell(intensityDial(0.72, C.intMed), 'strength 8 of 10', 'drawn arc + needle', 'var(--purple-color)'),
    cell(intensityDial(1, C.intHigh), 'strength 10 of 10', 'drawn arc + needle', 'var(--pink-color)'),
]));

const modes = [
    ['daily_clean', mdiRepeatOnce, 'repeat-once'],
    ['deep_clean / deep_clean_plus', mdiWater, 'water'],
    ['gum_care / gum_health', mdiToothOutline, 'tooth-outline'],
    ['intense', mdiShapeCirclePlus, 'shape-circle-plus'],
    ['massage', mdiSpa, 'spa'],
    ['off', mdiPower, 'power'],
    ['sensitive / super_sensitive / gentle / extra_gentle', mdiFeather, 'feather'],
    ['settings', mdiCogOutline, 'cog-outline'],
    ['smart_adapt', mdiAutoFix, 'auto-fix'],
    ['tongue_clean(ing)', mdiGateAnd, 'gate-and'],
    ['turbo', mdiCarTurbocharger, 'car-turbocharger'],
    ['whiten(ing) / gentle_white / white_plus', mdiShimmer, 'shimmer'],
    ['clean', mdiToothbrushElectric, 'toothbrush-electric'],
    ['tongue_care', mdiEmoticonTongueOutline, 'emoticon-tongue-outline'],
    ['unknown mode', mdiBrushVariant, 'brush-variant (default)'],
];
chips.push(section('Mode', ['oralb', 'oralb_live', 'philips_sonicare_ble · settable', 'laifen_ble · settable'], 'Settable on the latter two. All modes share one blue; only "unavailable" is muted.',
    modes.map(([s, p, n]) => cell(svg(p, C.blue), s, `mdi:${n}`, 'var(--primary-color)'))
        .concat([cell(svg(mdiBrushVariant, C.muted), 'unavailable', 'mdi:brush-variant', 'var(--disabled-text-color)')])));

chips.push(section('Score', ['xiaomi_ble', 'oclean_ble'], 'Star step + traffic-light colour; the value text takes the same colour. Non-numeric scores keep the full gold star. The same star also fills the verdict slot on the done badge - Xiaomi reports a score only when the handle switches off, so it describes the session that just ended. It shares that slot with the Oral-B display face and the verdict the card forms itself, which the three can do because no handle reports more than one.', [
    cell(svg(mdiStarOutline, C.red), '&lt; 60', 'mdi:star-outline', 'var(--error-color)'),
    cell(svg(mdiStarHalfFull, C.amber), '60–84', 'mdi:star-half-full', 'var(--warning-color)'),
    cell(svg(mdiStar, C.gold), '≥ 85', 'mdi:star', 'var(--amber-color)'),
    cell(svg(mdiStar, C.gold), 'non-numeric', 'mdi:star', 'var(--amber-color)'),
]));

chips.push(section('Brush head', ['philips_sonicare_ble · sub-device', 'xiaomi_ble · % left', 'oralb_live · days left'], 'Card-own glyph. Fill steps in quarters (by % remaining); colour follows wear (_getBrushheadColor): &gt;40 green, 21–40 amber, ≤20 red → 6 visible states. The value text takes the same colour (like battery).', [
    cell(headSvg(4, C.green), '100–76 %', '4/4 segments', 'var(--success-color)'),
    cell(headSvg(3, C.green), '75–51 %', '3/4 segments', 'var(--success-color)'),
    cell(headSvg(2, C.green), '50–41 %', '2/4 segments', 'var(--success-color)'),
    cell(headSvg(2, C.amber), '40–26 %', '2/4 segments', 'var(--warning-color)'),
    cell(headSvg(1, C.amber), '25–21 %', '1/4 segments', 'var(--warning-color)'),
    cell(headSvg(1, C.red), '20–0 %', '1/4 segments', 'var(--error-color)'),
    cell(`<span style="opacity:.6">${headSvg(3, C.green, 28, 'a')}</span>`, 'a person\'s head, not on the handle', 'any step, paler', 'colour follows wear, op.0.6'),
]));

// The same slot, filled by a countdown instead of a wear reading. Oral-B
// reports what is left and never the total, so there is no percentage behind
// the fill height: the three tiers are the scale, said once as colour and once
// as height. Never 4/4, which would read as a fresh head, and never empty,
// which would read as a spent one.
chips.push(section('Brush head · countdown', ['oralb_live · days left'], 'Same glyph, different scale: the handle counts a head down in days and never reports a lifetime total, so the fill height is the tier rather than a proportion. Thresholds are on the remainder itself — &gt;14 d green, 14–3 d amber, &lt;3 d red. The chip label says "Head · days" so the two shapes cannot be confused, and the value carries the unit.', [
    cell(headSvg(3, C.green, 28, 'd'), 'more than 14 d', '3/4 segments', 'var(--success-color)'),
    cell(headSvg(2, C.amber, 28, 'd'), '14–3 d', '2/4 segments', 'var(--warning-color)'),
    cell(headSvg(1, C.red, 28, 'd'), 'under 3 d', '1/4 segments', 'var(--error-color)'),
]));

chips.push(section('Head time', ['oralb_live · hours left'], 'The second Oral-B counter, placeable in its own slot: brushing hours left on the head. Same glyph and the same tier-as-height rule as the day counter, with its own thresholds — &gt;2 h green, 2–0.5 h amber, &lt;0.5 h red. Shown with one decimal below 10 h, whole hours above. Both counters are hidden while the handle reports refill tracking as off, because a number that never moves is worse than no chip.', [
    cell(headSvg(3, C.green, 28, 'h'), 'more than 2 h', '3/4 segments', 'var(--success-color)'),
    cell(headSvg(2, C.amber, 28, 'h'), '2–0.5 h', '2/4 segments', 'var(--warning-color)'),
    cell(headSvg(1, C.red, 28, 'h'), 'under 0.5 h', '1/4 segments', 'var(--error-color)'),
]));

chips.push(section('Head type', ['philips_sonicare_ble'], 'Neutral, no state colours: the head type is informational, not a warning. Displays mdi:toothbrush with the short family name from the type sensor’s family_name attribute (single source in the integration). Without it, the full state text wraps up to two lines. Hidden while no head is attached.', [
    cell(svg(mdiToothbrush, '#212121'), 'any type', 'mdi:toothbrush', 'var(--primary-text-color)'),
]));

// Done badge — the smiley is not a chip: it is a session result, latched at the
// end of the run, and between sessions the sensor reads `off`. Drawn here at
// 34px, the size it actually gets in the badge.
const faceCell = (path, color, hexLabel, state, name, code) => `
    <div class="cell">
      <div class="ic" style="height:44px">
        <span style="display:inline-flex;flex-direction:column;align-items:center;gap:1px">
          ${svg(path, color, 1, 34)}
          ${code ? `<span style="font-family:monospace;font-size:8.5px;line-height:1;color:#9ca3af">${code}</span>` : ''}
        </span>
      </div>
      <div class="st">${state}</div>
      <div class="nm">${name}</div>
      <div class="hx"><span class="sw" style="background:${color}"></span>${hexLabel}</div>
    </div>`;

badge.push(section('Oral-B display face', ['oralb_live'],
    'One of three things that can fill the verdict slot - no handle reports more than one. The handle\'s own verdict (FF0A), latched at the end of a session and shown beside the badge text, never as a chip: between sessions the sensor reads "off", and during a session the face is a running assessment that climbs as the session goes on, so only the value it settles on is a verdict on the whole of it. Read from the last-session record where the integration files it (oralb_live 0.7.30+), so it outlives the display, which sleeps about a minute after the session. 34px, well above the 24px chip size: the star-eyes face collapses to dots below that. Gold is deliberately absent — it belongs to the score chip, and a third accent clashes with a badge that is already green or red; "perfect" and "excellent" share green and are told apart by shape. Values 2–6 were decoded in August 2026 from advertisement captures photographed against the handle display (issue #20); special_7 to 9 still show a question mark plus their raw name so users can report what their handle displayed.', [
    faceCell(smiley.SMILEY_MEDAL, C.green, 'var(--success-color)', 'special_11 — perfect', 'mdi:medal — time AND pressure fulfilled'),
    faceCell(smiley.SMILEY_STAR_EYES, C.green, 'var(--success-color)', 'special_10 — excellent', 'card-own SVG — star eyes, full smile'),
    faceCell(smiley.SMILEY_STAR_EYES, C.green, 'var(--success-color)', 'special_6 — excellent', 'card-own SVG — star eyes on an overtime run; full smile after a Tongue Clean (#29)'),
    faceCell(smiley.SMILEY_STAR_EYES, C.green, 'var(--success-color)', 'special_9 — excellent', 'card-own SVG — star eyes after a Tongue Clean only (#29); undecoded otherwise'),
    faceCell(smiley.SMILEY_HAPPY, C.green, 'var(--success-color)', 'special_5 — good', 'mdi:emoticon-happy-outline — a completed run'),
    faceCell(smiley.SMILEY_HAPPY, C.green, 'var(--success-color)', 'special_4 — good', 'mdi:emoticon-happy-outline — half smile'),
    faceCell(smiley.SMILEY_NEUTRAL, C.amber, 'var(--warning-color)', 'special_2, special_3 — fair', 'mdi:emoticon-neutral-outline — the two neutral variants'),
    faceCell(smiley.SMILEY_SAD, C.red, 'var(--error-color)', 'standard — poor', 'mdi:emoticon-sad-outline — the frown, a session barely begun'),
    faceCell(smiley.SMILEY_UNKNOWN, C.muted, 'var(--disabled-text-color)', 'special_7 … special_9', 'mdi:help-circle-outline + raw value', 'special_7'),
    faceCell(smiley.SMILEY_UNKNOWN, C.muted, 'var(--disabled-text-color)', 'any future value', 'mdi:help-circle-outline + raw value', 'special_12'),
]));

// The other half of the same slot. Shown here as well as in the chip group,
// because the question this group answers is "what can appear on my badge" -
// and a reader who only saw the Oral-B face above would conclude, wrongly,
// that a badge without one is broken.
// The third thing that can fill the slot, and the only one the card forms
// itself. It belongs on this page for the same reason as the other two: a
// reader who sees a face on their badge wants to know what it means, and on a
// Sonicare no sensor anywhere reports it.
badge.push(section('Verdict the card forms', ['philips_sonicare_ble · every model'], 'Where the handle reports neither a face nor a score but files a record of what it did, the card reads the session out of that record and forms the verdict itself. Two things decide it: how much of its routine the session ran, measured against the routine <em>that session</em> was running, and - where the record carries it - how much of that time was brushed too hard. Ran less than half → sad; 50–90 %, or a full run pressed hard (&gt;10 %) → neutral; a full run with the pressure unknown or ordinary (&lt;10 %) → smile; a full run brushed gently (&lt;2 %) → star eyes. The top tier is the one place the pressure figure is required, so a record without it reads one step below - the best the data supports rather than the best there is. A handle with no pressure sensor at all, a kids brush, is still judged, because everything under the smile is decided on time alone. Hovering it says the card worked it out: an opinion the card formed must not read as something the handle reported.', [
    faceCell(smiley.SMILEY_STAR_EYES, C.green, 'var(--success-color)', 'excellent', 'card-own SVG — full run, brushed gently'),
    faceCell(smiley.SMILEY_HAPPY, C.green, 'var(--success-color)', 'good', 'mdi:emoticon-happy-outline — full run, pressure unknown or ordinary'),
    faceCell(smiley.SMILEY_NEUTRAL, C.amber, 'var(--warning-color)', 'fair', 'mdi:emoticon-neutral-outline — 50–90 %, or full but pressed hard'),
    faceCell(smiley.SMILEY_SAD, C.red, 'var(--error-color)', 'poor', 'mdi:emoticon-sad-outline — under half the routine'),
]));

badge.push(section('Score', ['xiaomi_ble', 'oclean_ble'], 'Same star and same tiers as the score chip, drawn at badge size. Xiaomi reports a score only as the handle switches off, and Oclean with the record of the session, so both describe the session that just ended - which is what the badge is for. No handle reports more than one of the three, so the slot never has to choose between them. Unlike the chip, only a numeric score reaches the badge: the chip can show a full gold star for a value it cannot rank, but a verdict slot showing the best possible star for an unranked value would be a claim, not a reading.', [
    faceCell(mdiStarOutline, C.red, 'var(--error-color)', '&lt; 60', 'mdi:star-outline'),
    faceCell(mdiStarHalfFull, C.amber, 'var(--warning-color)', '60–84', 'mdi:star-half-full'),
    faceCell(mdiStar, C.gold, 'var(--amber-color)', '≥ 85', 'mdi:star'),
]));

const swatch = (hex, role, where) => `
    <div class="cell">
      <div class="ic"><span class="bigsw" style="background:${hex}"></span></div>
      <div class="st">${role}</div>
      <div class="nm">${where}</div>
      <div class="hx">${hex}</div>
    </div>`;
other.push(section('Other colour roles (not state icons)', null, 'Design tones — deliberately outside the traffic-light palette.', [
    swatch(C.primary, 'Accent', 'completed teeth, progress bar, mode, live connection: var(--primary-color)'),
    swatch('rgba(0,154,199,.25)', 'Active sector', 'currently brushing zone (pulsing, 25-60 %; a configured active_color 60-100 %)'),
    swatch(C.green, 'Complete', 'teeth and progress bar on a finished routine: var(--success-color)'),
    swatch(C.green, 'Zone covered', 'rated by the brush (oclean_ble): var(--success-color)'),
    swatch(C.amber, 'Zone too short', 'rated by the brush (oclean_ble): var(--warning-color)'),
    swatch('rgba(67,160,71,.12)', 'Banner tint', 'status tone behind banner text, matching ha-alert'),
    swatch('rgba(189,189,189,.2)', 'Reading tile', 'tile background behind readings: var(--disabled-color) at 20%'),
    swatch('rgba(219,68,55,.2)', 'Alert tile', 'full-tile error tint for high pressure or low battery'),
    swatch('rgba(189,189,189,.55)', 'Track', 'idle teeth, zones not brushed, empty slots, and unfilled progress track'),
    swatch(C.muted, 'Muted', 'unavailable states and disconnected icons: var(--disabled-text-color)'),
]));

// What stands in place of the teeth while nobody brushes. Mirrors the week in
// _renderWeek and the .week-* rules in toothbrush-card.css.
const week = [];
const TRACK = 'rgba(189,189,189,.55)', SECONDARY = '#727272';
const line = (path) =>
    `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="${SECONDARY}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg>`;
const place = ({ fill = 'none', ran = 1, rest = 'none', dash = '', dashColor = SECONDARY, opacity = 1, sign = '', signColor = '#fff', mark = '' }) => `
    <svg width="48" height="32" viewBox="0 0 48 32">
      <clipPath id="place"><rect x="2" y="3" width="44" height="18" rx="9"/></clipPath>
      <g clip-path="url(#place)"><rect x="2" y="3" width="44" height="18" fill="${rest}"/><rect x="2" y="3" width="${44 * ran}" height="18" fill="${fill}"/></g>
      ${dash ? `<rect x="2.5" y="3.5" width="43" height="17" rx="8.5" fill="none" stroke="${dashColor}" stroke-dasharray="${dash}" stroke-linecap="round" opacity="${opacity}"/>` : ''}
      ${sign === '?' ? `<text x="24" y="16.5" font-size="12" font-weight="600" text-anchor="middle" fill="${SECONDARY}">?</text>`
        : sign ? `<path d="${sign}" fill="none" stroke="${signColor}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>` : ''}
      ${mark === 'dot' ? `<circle cx="24" cy="27" r="2.5" fill="${C.amber}"/>` : mark === 'bar' ? `<rect x="8" y="25.5" width="32" height="3" rx="1.5" fill="${C.amber}"/>` : ''}
    </svg>`;
const PALE_GREEN = 'rgba(67,160,71,.2)', PALE_RED = 'rgba(219,68,55,.2)', RED_RUN = 'rgba(219,68,55,.45)';
const CHECK = 'M20 12.2l3 3 5.5-6', DASH = 'M21 12h6';
week.push(section('Around the week', ['all integrations'], 'The streak stands in the line under the heading, from streak_min days in a row on. Tooth and calendar share one corner of the banner and swap, so it always offers the one way that leads somewhere.', [
    cell(svg(own.FIRE_PATH, C.amber), 'streak', 'mdi:fire — days in a row with both places brushed', 'var(--warning-color)'),
    cell(line(own.SUN_PATH), 'morning', 'card-own SVG', 'theme text colour (secondary)'),
    cell(line(own.MOON_PATH), 'evening', 'card-own SVG', 'theme text colour (secondary)'),
    cell(svg(own.INFO_PATH, SECONDARY), 'legend', 'mdi:information-outline — explains the marks', 'theme text colour (secondary)'),
    cell(svg(nav.open, SECONDARY), 'open the session', 'mdi:tooth-outline — shows it with its teeth', 'theme text colour (secondary)'),
    cell(svg(nav.week, SECONDARY), 'back to the week', 'mdi:calendar-week-outline', 'theme text colour (secondary)'),
    cell(svg(nav.today, SECONDARY), 'back to today', 'mdi:calendar-today-outline — with idle_view: today', 'theme text colour (secondary)'),
]));
week.push(section('Places', ['all integrations'], 'One pill per morning and evening, filled as far as the session ran. Red means stopped early and nothing else; how hard it was brushed is the amber mark underneath.', [
    cell(place({ fill: PALE_GREEN, sign: CHECK, signColor: C.green }), 'complete', 'pale green pill with a ✓', 'var(--success-color)'),
    cell(place({ fill: RED_RUN, ran: 0.6, rest: PALE_RED, sign: DASH, signColor: C.red }), 'stopped early', 'filled as far as it ran, with a dash', 'var(--error-color)'),
    cell(place({ fill: PALE_GREEN, sign: CHECK, signColor: C.green, mark: 'dot' }), 'a little firm', 'dot — more than pressure_limit (10 %) too hard', 'var(--warning-color)'),
    cell(place({ fill: PALE_GREEN, sign: CHECK, signColor: C.green, mark: 'bar' }), 'too hard', 'bar — more than 40 % too hard', 'var(--warning-color)'),
    cell(place({ rest: TRACK }), 'not brushed', 'the empty track', 'var(--disabled-color) op.0.55'),
    cell(place({ dash: '4 3', opacity: 0.7 }), 'still to come', 'dashed outline', 'theme text colour (secondary)'),
    cell(place({ dash: '0.5 3', opacity: 0.5 }), 'no data', 'dotted outline — older than the data reaches', 'theme text colour (secondary)'),
    cell(place({ dash: '4 3', sign: '?' }), 'unclear', 'with a person set: not clear whose session it was', 'theme text colour (secondary)'),
    cell(place({ dash: '4 3', dashColor: C.green, sign: CHECK, signColor: C.green }), 'provisional', 'with a person, by order: may still change hands', 'var(--success-color), stopped early var(--error-color)'),
]));

const html = `<!doctype html>
<html>
<head>
<meta charset="utf-8">
<title>Toothbrush Card — icon &amp; colour reference</title>
<style>
  /* Default Home Assistant light theme token values. */
  :root { --success-color:#43a047; --warning-color:#ffa600; --error-color:#db4437; --amber-color:#ffc107;
          --cyan-color:#00bcd4; --purple-color:#926bc7; --pink-color:#e91e63; --primary-color:#009ac7;
          --primary-text-color:#212121; --secondary-text-color:#727272; --disabled-text-color:#bdbdbd; --disabled-color:#bdbdbd; --state-inactive-color:#9e9e9e; --orange-color:#ff9800; }
  body { margin:0; padding:28px; background:#1c1c1e; font-family:Roboto,sans-serif; }
  h1 { text-align:center; color:#e5e7eb; font-size:18px; font-weight:600; margin:0 0 4px; }
  .sub { text-align:center; color:#9ca3af; font-size:12px; margin:0 0 24px; }
  /* One panel per card area, so the white section cards read as members of a
     group rather than as one long undifferentiated stack. */
  .group { max-width:1100px; margin:0 auto 26px; padding:16px 16px 4px;
           background:rgba(255,255,255,.04); border:1px solid rgba(255,255,255,.08);
           border-radius:18px; }
  .ghead { display:flex; align-items:baseline; gap:14px; flex-wrap:wrap;
           padding:0 4px 10px; margin:0 0 14px; border-bottom:1px solid rgba(255,255,255,.1); }
  .ghead h2 { font-size:13px; font-weight:700; color:#e5e7eb; margin:0;
              letter-spacing:.1em; text-transform:uppercase; white-space:nowrap; }
  .ghead p { font-size:11px; color:#9ca3af; margin:0; flex:1; min-width:280px; }
  .section { background:#fff; border-radius:12px; padding:16px 18px;
             margin:0 0 14px; box-shadow:0 4px 16px rgba(0,0,0,.4); }
  .head { display:flex; align-items:baseline; gap:10px; flex-wrap:wrap; margin:0 0 4px; }
  h3 { font-size:14px; color:#212121; margin:0; }
  .pills { display:flex; gap:4px; flex-wrap:wrap; }
  .pill { font-size:10px; font-weight:600; font-family:ui-monospace,SFMono-Regular,Menlo,monospace;
          padding:2px 8px; border-radius:999px; background:#eef1f5; color:#3f4756;
          border:1px solid #dde3ea; white-space:nowrap; }
  .pill i { font-style:normal; font-weight:500; color:#8b93a1; }
  .pill i:before { content:" · "; }
  .note { font-size:11px; color:#6b7280; margin:0 0 12px; }
  .grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(150px,1fr)); gap:10px; }
  .cell { border:1px solid #e5e7eb; border-radius:10px; padding:10px 8px 8px;
          display:flex; flex-direction:column; align-items:center; gap:3px; }
  .ic { height:32px; display:flex; align-items:center; }
  .st { font-size:11px; font-weight:700; color:#212121; text-align:center; }
  .nm { font-size:10px; color:#6b7280; text-align:center; }
  .hx { font-size:10px; font-family:monospace; color:#374151; display:flex; align-items:center; gap:4px; }
  .sw { width:10px; height:10px; border-radius:3px; display:inline-block; border:1px solid #d1d5db; }
  .bigsw { width:44px; height:26px; border-radius:6px; display:inline-block; border:1px solid #d1d5db; }
</style>
</head>
<body>
<h1>Toothbrush Card — icon &amp; colour reference</h1>
<p class="sub">All colours use Home Assistant theme tokens, rendered here with the default light theme palette. Generated by scripts/gen_icon_overview.mjs</p>
<p class="sub">Last generated: ${generated} · toothbrush-card v${version}</p>
${group('Header',
    'The strip along the top of the card. The toothbrush at the left tells what the brush is doing, the badge on it how the card is hearing from the handle. At the right the way into the device page. Every state has a shape or a text of its own, so none rests on the colour alone.',
    header)}
${group('Chips &amp; corner markers',
    'One reading each. In the wide layout they sit in the tile row, above the teeth or at the bottom, as icon + label + value; in the compact layout (≤ 350px) the label is hidden and the value stacks below the icon. Corner markers on the tooth diagram use the same icon at a smaller size.',
    chips)}
${group('Done badge',
    'Not a chip, and the one exception to the grid above: a single verdict on the session that just finished, latched at its end and cleared at the next start. There is one slot for it, and exactly one of the two below fills it - which of them depends on the handle, not on a setting.',
    badge)}
${group('Week and today',
    'What stands in place of the teeth while nobody brushes (idle_view: week or today). Marks rather than icons in the MDI sense, in the same palette as everything above.',
    week)}
${group('Palette',
    'Tones that carry no state of their own.',
    other)}
</body>
</html>
`;
// The few icons the README explains, as files of their own: a README cannot
// hold inline SVG. Same drawings as above.
const readmeIcons = {
    bluetooth: linkBadge('on', C.primary, 28),
    bluetooth_near: linkBadge('near', C.primary, 28),
    bluetooth_off: linkBadge('off', '#9e9e9e', 28),
    bridge: linkBadge('bridge', C.primary, 28),
    bridge_off: linkBadge('bridge_off', '#9e9e9e', 28),
    gateway: linkBadge('gateway', C.primary, 28),
    charger: linkBadge('charger', C.primary, 28),
    battery: svg(mdiBattery80, C.green),
    pressure_ok: pressureBars(2, C.green),
    pressure_high: pressureBars('all', C.red),
    head: headSvg(3, C.green),
    head_person: svg(headPath, C.btActive),
    face_excellent: svg(smiley.SMILEY_STAR_EYES, C.green),
    face_good: svg(smiley.SMILEY_HAPPY, C.green),
    face_fair: svg(smiley.SMILEY_NEUTRAL, C.amber),
    face_poor: svg(smiley.SMILEY_SAD, C.red),
    place_complete: place({ fill: PALE_GREEN, sign: CHECK, signColor: C.green }),
    place_stopped: place({ fill: RED_RUN, ran: 0.6, rest: PALE_RED, sign: DASH, signColor: C.red }),
    place_firm: place({ fill: PALE_GREEN, sign: CHECK, signColor: C.green, mark: 'dot' }),
    place_hard: place({ fill: PALE_GREEN, sign: CHECK, signColor: C.green, mark: 'bar' }),
    place_missed: place({ rest: TRACK }),
    place_open: place({ dash: '4 3', opacity: 0.7 }),
    place_unknown: place({ dash: '4 3', sign: '?' }),
    streak: svg(own.FIRE_PATH, C.amber),
    score: svg(mdiStar, C.gold),
    score_half: svg(mdiStarHalfFull, C.amber),
};
mkdirSync(join(repoRoot, 'docs/icons'), { recursive: true });
for (const [name, drawing] of Object.entries(readmeIcons)) {
    writeFileSync(join(repoRoot, `docs/icons/${name}.svg`),
        drawing.trim().replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ') + '\n');
}
writeFileSync(join(repoRoot, 'docs/icon-overview.html'), html);
console.log('written: docs/icon-overview.html,', html.length, 'bytes');
