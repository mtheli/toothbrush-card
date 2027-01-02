// What Home Assistant's card picker shows and searches for this card.

// The description is what the picker searches, next to the card's type and
// name. It names every supported integration, so that looking for one of them
// finds this card. A new integration needs its name added here.
import { t } from './translations.js';

export const INTEGRATION_NAMES = [
    'Oral-B', 'Oral-B Live', 'Philips Sonicare BLE', 'Xiaomi BLE',
    'Laifen BLE', 'quip BLE', 'Oclean BLE', 'GUM Playbrush',
];

export function cardDescription(hass) {
    return `${t(hass, 'card_description')}: ${INTEGRATION_NAMES.join(', ')}`;
}

// The card's other looks, as the picker offers them next to the full card.
const VARIANTS = {
    compact: { label: 'suggestion_compact', config: { tooth_style: 'none' } },
    tile: { label: 'view_tile', config: { view: 'tile' } },
    today: { label: 'daily_today', config: { view: 'today' } },
    week: { label: 'view_week', config: { view: 'week' } },
};

/** The configs suggested for a brush: the full card and each of its variants. */
export function cardSuggestions(hass, device_id) {
    const config = { type: 'custom:toothbrush-card', device_id };
    return [
        { config },
        ...Object.values(VARIANTS).map((v) => ({ label: t(hass, v.label), config: { ...config, ...v.config } })),
    ];
}

/**
 * A variant's own entry in the card list. The list shows one card per type, so
 * each variant gets a type for it - and hands out the card itself, set to the
 * variant: Home Assistant takes the type from the config as well. Dashboards
 * only ever hold `custom:toothbrush-card`.
 */
export const variantEntry = (Card, variant) => class extends Card {
    static getStubConfig(hass) {
        return { type: 'custom:toothbrush-card', ...Card.getStubConfig(hass), ...VARIANTS[variant].config };
    }
};
