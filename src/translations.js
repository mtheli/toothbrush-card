import en from './locales/en.json';
import de from './locales/de.json';
import nl from './locales/nl.json';
import ru from './locales/ru.json';
import da from './locales/da.json';
import sl from './locales/sl.json';
import es from './locales/es.json';
import zh from './locales/zh.json';
import ja from './locales/ja.json';
import bg from './locales/bg.json';
import el from './locales/el.json';
import it from './locales/it.json';

const LOCALES = { en, de, nl, ru, da, sl, es, zh, ja, bg, el, it };

// Home Assistant reports Simplified Chinese as `zh-Hans`.
const ALIASES = { 'zh-Hans': 'zh' };

function localeFor(hass) {
  const lang = hass?.language || 'en';
  return LOCALES[lang] || LOCALES[ALIASES[lang]] || LOCALES.en;
}

/** Whether the texts shown are the English ones, also as the fallback. */
export function readsEnglish(hass) {
  return localeFor(hass) === LOCALES.en;
}

export function t(hass, key) {
  const locale = localeFor(hass);
  return locale[key] || LOCALES.en[key] || key;
}
