// How Home Assistant wants dates and times written.
//
// The clock is a profile setting, not a property of the language: somebody
// can read a German dashboard and still want half past eight written as
// 8:30 PM. `toLocaleString(language)` cannot see that setting, so a card
// that formats by language alone answers the question nobody asked - and
// gets it wrong for whoever changed it.
//
// These follow what the frontend does with `hass.locale`, so a timestamp
// the card writes matches the ones sitting beside it on the dashboard.

/**
 * Whether times should be written on a twelve-hour clock.
 *
 * The profile stores four values: the two explicit choices arrive as '12'
 * and '24', while 'language' and 'system' defer - to the chosen language or
 * to the browser's own. A locale without the setting is read as 'language',
 * which is what every hass looked like before the profile had the option.
 *
 * Deferring is answered by asking Intl which clock that locale resolves to,
 * rather than by formatting a late hour and reading the answer back out of
 * the string: the tests run with a mocked Date, and a rule that depends on
 * one would quietly answer about the wrong moment.
 */
export function useAmPm(locale) {
    const format = locale?.time_format ?? 'language';
    if (format === '12') return true;
    if (format === '24') return false;
    const language = format === 'system' ? undefined : locale?.language;
    try {
        const cycle = new Intl.DateTimeFormat(language, { hour: 'numeric' })
            .resolvedOptions().hourCycle;
        return cycle === 'h11' || cycle === 'h12';
    } catch {
        return false;
    }
}

/** The language tag to format in, or undefined to leave it to the browser. */
function tag(hass) {
    return hass?.locale?.language || hass?.language || undefined;
}

/**
 * A full date and time - "16 Aug 2026, 08:55" - for the moment the card
 * hides behind the relative age of a session.
 */
export function formatDateTime(hass, timestampMs) {
    const ampm = useAmPm(hass?.locale);
    try {
        return new Date(timestampMs).toLocaleString(tag(hass), {
            year: 'numeric', month: 'short', day: 'numeric',
            hour: ampm ? 'numeric' : '2-digit', minute: '2-digit',
            hourCycle: ampm ? 'h12' : 'h23',
        });
    } catch {
        return new Date(timestampMs).toLocaleString();
    }
}

/** A time of day - "07:12" or "7:12 AM" - in the profile's clock. */
export function formatClock(hass, timestampMs) {
    const ampm = useAmPm(hass?.locale);
    try {
        return new Date(timestampMs).toLocaleTimeString(tag(hass), {
            hour: ampm ? 'numeric' : '2-digit', minute: '2-digit',
            hourCycle: ampm ? 'h12' : 'h23',
        });
    } catch {
        return new Date(timestampMs).toLocaleTimeString();
    }
}


/** A short day name - "Mo", "Tue" - for the week view's columns. */
export function formatWeekday(hass, timestampMs) {
    try {
        return new Date(timestampMs).toLocaleDateString(tag(hass), { weekday: 'short' });
    } catch {
        return new Date(timestampMs).toLocaleDateString(undefined, { weekday: 'short' });
    }
}

/** Like formatDayMonth, with the year once the day could be taken for a later one. */
export function formatDayMonthYear(hass, timestampMs, now = Date.now()) {
    const date = new Date(timestampMs);
    if (now - timestampMs < 300 * 86400000) return formatDayMonth(hass, timestampMs);
    const style = { day: 'numeric', month: 'short', year: 'numeric' };
    try {
        return date.toLocaleDateString(tag(hass), style);
    } catch {
        return date.toLocaleDateString(undefined, style);
    }
}

/** Day and month - "3 Dec", "3. Dez." - for the week view's paged title. */
export function formatDayMonth(hass, timestampMs) {
    try {
        return new Date(timestampMs).toLocaleDateString(tag(hass), { day: 'numeric', month: 'short' });
    } catch {
        return new Date(timestampMs).toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
    }
}

// The profile's number format, as the frontend resolves it: the explicit
// choices stand for a locale that writes numbers that way, 'none' is a plain
// decimal point, 'system' leaves it to the browser, and 'language' (or a
// missing setting) follows the chosen language.
const NUMBER_FORMAT_LOCALES = {
    comma_decimal: ['en-US', 'en'],
    decimal_comma: ['de', 'es', 'it'],
    space_comma: ['fr', 'sv', 'cs'],
    quote_decimal: ['de-CH'],
    none: ['en-US'],
};

function numberTag(hass) {
    const format = hass?.locale?.number_format ?? 'language';
    if (format === 'system') return undefined;
    return NUMBER_FORMAT_LOCALES[format] ?? tag(hass);
}

/**
 * A number with a fixed count of decimals - "2.3" or "2,3" - in the
 * profile's number format, so a value the card writes reads like the
 * sensor states beside it.
 */
export function formatDecimal(hass, value, digits) {
    const options = {
        minimumFractionDigits: digits, maximumFractionDigits: digits,
        useGrouping: hass?.locale?.number_format !== 'none',
    };
    try {
        return new Intl.NumberFormat(numberTag(hass), options).format(value);
    } catch {
        return value.toFixed(digits);
    }
}

/** "3 days ago", in the words of the language: whole days, at least one. */
export function formatDaysAgo(hass, at, now = Date.now()) {
    const days = Math.max(1, Math.floor((now - at) / 86400_000));
    try {
        return new Intl.RelativeTimeFormat(tag(hass)).format(-days, 'day');
    } catch {
        return new Intl.RelativeTimeFormat('en').format(-days, 'day');
    }
}
