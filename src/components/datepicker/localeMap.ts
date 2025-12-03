// Locale utilities for AmDatePicker
// This file centralizes mapping between app/i18n locales and dayjs/Element Plus locales.

import ar from 'element-plus/es/locale/lang/ar'
import bg from 'element-plus/es/locale/lang/bg'
import ca from 'element-plus/es/locale/lang/ca'
import cs from 'element-plus/es/locale/lang/cs'
import da from 'element-plus/es/locale/lang/da'
import de from 'element-plus/es/locale/lang/de'
import el from 'element-plus/es/locale/lang/el'
import en from 'element-plus/es/locale/lang/en'
import es from 'element-plus/es/locale/lang/es'
import fa from 'element-plus/es/locale/lang/fa'
import fi from 'element-plus/es/locale/lang/fi'
import fr from 'element-plus/es/locale/lang/fr'
import he from 'element-plus/es/locale/lang/he'
import hr from 'element-plus/es/locale/lang/hr'
import hu from 'element-plus/es/locale/lang/hu'
import it from 'element-plus/es/locale/lang/it'
import ja from 'element-plus/es/locale/lang/ja'
import ko from 'element-plus/es/locale/lang/ko'
import lt from 'element-plus/es/locale/lang/lt'
import lv from 'element-plus/es/locale/lang/lv'
import nb from 'element-plus/es/locale/lang/nb-no'
import nl from 'element-plus/es/locale/lang/nl'
import pl from 'element-plus/es/locale/lang/pl'
import ptBr from 'element-plus/es/locale/lang/pt-br'
import ro from 'element-plus/es/locale/lang/ro'
import ru from 'element-plus/es/locale/lang/ru'
import sk from 'element-plus/es/locale/lang/sk'
import srLatn from 'element-plus/es/locale/lang/sr'
import svSe from 'element-plus/es/locale/lang/sv'
import th from 'element-plus/es/locale/lang/th'
import trTr from 'element-plus/es/locale/lang/tr'
import uk from 'element-plus/es/locale/lang/uk'
import vi from 'element-plus/es/locale/lang/vi'
import type { Language } from 'element-plus/es/locale'

export type SupportedLocale =
  | 'ar'
  | 'bg'
  | 'ca'
  | 'cs'
  | 'da'
  | 'de'
  | 'el'
  | 'en'
  | 'en-gb'
  | 'es'
  | 'fa'
  | 'fi'
  | 'fr'
  | 'he'
  | 'hr'
  | 'hu'
  | 'it'
  | 'ja'
  | 'ko'
  | 'lt'
  | 'lv'
  | 'nb'
  | 'nl'
  | 'pl'
  | 'pt-br'
  | 'ro'
  | 'ru-ru'
  | 'sk'
  | 'sr-latn'
  | 'sv-se'
  | 'th'
  | 'tr-tr'
  | 'uk'
  | 'vi'

export const localeMap: Record<string, SupportedLocale> = {
  // Arabic
  ar: 'ar',
  'ar-ar': 'ar',

  // Bulgarian
  bg: 'bg',
  'bg-bg': 'bg',

  // Catalan
  ca: 'ca',
  'ca-es': 'ca',

  // Czech
  cs: 'cs',
  'cs-cz': 'cs',

  // Danish
  da: 'da',
  'da-dk': 'da',

  // German
  de: 'de',
  'de-de': 'de',
  'de-at': 'de',

  // Greek
  el: 'el',
  'el-gr': 'el',

  // English
  en: 'en',
  'en-us': 'en',
  'en-gb': 'en-gb',

  // Spanish (generic, ES, MX, CL, etc. all map to es)
  es: 'es',
  'es-es': 'es',
  'es-mx': 'es',
  'es-cl': 'es',

  // Persian (Farsi)
  fa: 'fa',
  'fa-ir': 'fa',

  // Finnish
  fi: 'fi',
  'fi-fi': 'fi',

  // French
  fr: 'fr',
  'fr-fr': 'fr',

  // Hebrew
  he: 'he',
  'he-il': 'he',

  // Croatian
  hr: 'hr',
  'hr-hr': 'hr',

  // Hungarian
  hu: 'hu',
  'hu-hu': 'hu',

  // Italian
  it: 'it',
  'it-it': 'it',

  // Japanese
  ja: 'ja',
  'ja-jp': 'ja',

  // Korean
  ko: 'ko',
  'ko-kr': 'ko',

  // Lithuanian
  lt: 'lt',
  'lt-lt': 'lt',

  // Latvian
  lv: 'lv',
  'lv-lv': 'lv',

  // Norwegian Bokmål
  nb: 'nb',
  'nb-no': 'nb',

  // Dutch
  nl: 'nl',
  'nl-nl': 'nl',
  'nl-be': 'nl',

  // Polish
  pl: 'pl',
  'pl-pl': 'pl',

  // Portuguese (Brazil)
  'pt-br': 'pt-br',
  'pt-pt': 'pt-br', // fallback to pt-br; adjust if you add distinct pt-pt locale

  // Romanian
  ro: 'ro',
  'ro-ro': 'ro',

  // Russian
  'ru-ru': 'ru-ru',
  ru: 'ru-ru',

  // Slovak
  sk: 'sk',
  'sk-sk': 'sk',

  // Serbian (Latin)
  'sr-latn': 'sr-latn',
  'sr-rs': 'sr-latn',

  // Swedish
  sv: 'sv-se',
  'sv-se': 'sv-se',

  // Thai
  th: 'th',

  // Turkish
  tr: 'tr-tr',
  'tr-tr': 'tr-tr',

  // Ukrainian
  uk: 'uk',
  'uk-ua': 'uk',

  // Vietnamese
  vi: 'vi',
  'vi-vn': 'vi'
}

// Map canonical SupportedLocale to Element Plus locale objects
export const elementPlusLocales: Record<SupportedLocale, Language> = {
  ar,
  bg,
  ca,
  cs,
  da,
  de,
  el,
  en,
  'en-gb': en,
  es,
  fa,
  fi,
  fr,
  he,
  hr,
  hu,
  it,
  ja,
  ko,
  lt,
  lv,
  nb,
  nl,
  pl,
  'pt-br': ptBr,
  ro,
  'ru-ru': ru,
  sk,
  'sr-latn': srLatn,
  'sv-se': svSe,
  th,
  'tr-tr': trTr,
  uk,
  vi
}

export function normalizeLocale(input: string | undefined | null): SupportedLocale {
  if (!input) return 'en'

  const lower = input.toLowerCase().replace('_', '-')

  if (localeMap[lower]) return localeMap[lower]

  const base = lower.split('-')[0]
  if (localeMap[base]) return localeMap[base]

  return 'en'
}
