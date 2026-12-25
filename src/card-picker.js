// What Home Assistant's card picker shows and searches for this card.

// The description is what the picker searches, next to the card's type and
// name. It names every supported integration, so that looking for one of them
// finds this card. A new integration needs its name added here.
import { t } from './translations.js';

export const INTEGRATION_NAMES = [
    'Oral-B', 'Oral-B Live', 'Philips Sonicare BLE', 'Xiaomi BLE',
    'Laifen BLE', 'quip BLE', 'Oclean BLE',
];

export function cardDescription(hass) {
    return `${t(hass, 'card_description')}: ${INTEGRATION_NAMES.join(', ')}`;
}

/** The configs suggested for a brush: the full card, and the one without teeth. */
export function cardSuggestions(hass, device_id) {
    const config = { type: 'custom:toothbrush-card', device_id };
    return [
        { config },
        { label: t(hass, 'suggestion_compact'), config: { ...config, tooth_style: 'none' } },
    ];
}
