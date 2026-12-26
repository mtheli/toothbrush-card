// Small pictures for the choices in the editor, as Home Assistant's own editors
// have them. They are shown as images, so theme variables do not reach them.

const THEME = {
    light: { line: '#bdbdbd', card: '#ffffff', part: '#d5d5d5' },
    dark: { line: '#6f6f6f', card: '#1c1c1c', part: '#4d4d4d' },
};
const MARK = '#009ac7';

/** The card in outline, with the row of chips marked where it would sit. */
function chipsPicture(position, teeth, { line, card, part }) {
    const chipsY = position === 'bottom' ? 66 : 22;
    const middle = position === 'bottom' ? 40 : 56;
    const chips = [10, 36, 62].map((x) => `<rect x="${x}" y="${chipsY}" width="24" height="12" rx="4" fill="${MARK}"/>`).join('');
    // Without the teeth there is the big timer and the bar under it.
    const center = teeth
        ? `<circle cx="48" cy="${middle}" r="15" fill="none" stroke="${part}" stroke-width="6" stroke-dasharray="5.2 1.53"/>`
        : `<rect x="30" y="${middle - 10}" width="36" height="12" rx="3" fill="${part}"/><rect x="14" y="${middle + 9}" width="68" height="3" rx="1.5" fill="${part}"/>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="84" viewBox="0 0 96 84"><rect x="1" y="1" width="94" height="82" rx="9" fill="${card}" stroke="${line}" stroke-width="1.5"/><circle cx="14" cy="12" r="5" fill="${part}"/><rect x="23" y="10" width="32" height="4" rx="2" fill="${part}"/>${chips}${center}</svg>`;
}

const asUrl = (svg) => `data:image/svg+xml,${encodeURIComponent(svg)}`;

/** The picture for `chips_position`, in the form the select selector takes. */
export function chipsPositionImage(position, teeth = true) {
    return {
        src: asUrl(chipsPicture(position, teeth, THEME.light)),
        src_dark: asUrl(chipsPicture(position, teeth, THEME.dark)),
    };
}
