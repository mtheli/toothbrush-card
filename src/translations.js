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

const LOCALES = { en, de, nl, ru, da, sl, es, zh, ja, bg };

// Home Assistant reports Simplified Chinese as `zh-Hans`.
const ALIASES = { 'zh-Hans': 'zh' };

export function t(hass, key) {
  const lang = hass?.language || 'en';
  const locale = LOCALES[lang] || LOCALES[ALIASES[lang]] || LOCALES.en;
  return locale[key] || LOCALES.en[key] || key;
}
