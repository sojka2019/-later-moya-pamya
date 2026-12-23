/**
 * Language-scoped protection against interpreting quantities and packaging
 * as dates.
 *
 * Language-specific units and month names are read only from the language
 * configuration. The small global lists below contain technical safeguards,
 * not language-specific parsing rules.
 */

const COMMON_TIME_WORDS = new Set([
  'нуль', 'нуля', 'нулю', 'нулём', 'нулем',
  'ноль', 'ноля', 'нолю', 'нолём', 'нолем',
  'утра', 'утром', 'вечера', 'вечером', 'ночи', 'ночью',
  'дня', 'днем', 'днём',
  'ранку', 'вранці', 'зранку',
  'увечері', 'ввечері'
]);

const FOREIGN_MONTH_TOKENS = new Set([
  'january', 'janvier', 'gennaio', 'enero', 'januar',
  'января', 'январь', 'січня', 'січень', 'stycznia', 'styczeń',

  'february', 'février', 'febbraio', 'febrero', 'februar',
  'февраля', 'февраль', 'лютого', 'лютий', 'lutego', 'luty',

  'march', 'märz', 'maerz', 'mars', 'marzo', 'marzec',
  'марта', 'март', 'березня', 'березень',

  'april', 'avril', 'aprile', 'abril',
  'апреля', 'апрель', 'квітня', 'квітень', 'kwietnia', 'kwiecień',

  'may', 'mai', 'maggio', 'mayo',
  'мая', 'май', 'травня', 'травень', 'maja', 'maj',

  'june', 'juin', 'giugno', 'junio',
  'июня', 'июнь', 'червня', 'червень', 'czerwca', 'czerwiec',

  'july', 'juillet', 'luglio', 'julio',
  'июля', 'июль', 'липня', 'липень', 'lipca', 'lipiec',

  'august', 'août', 'agosto',
  'августа', 'август', 'серпня', 'серпень', 'sierpnia', 'sierpień',

  'september', 'septembre', 'settembre', 'septiembre',
  'сентября', 'сентябрь', 'вересня', 'вересень',
  'września', 'wrzesień',

  'october', 'octobre', 'ottobre', 'octubre',
  'октября', 'октябрь', 'жовтня', 'жовтень',
  'października', 'październik',

  'november', 'novembre', 'noviembre',
  'ноября', 'ноябрь', 'листопада', 'листопад',
  'listopada', 'listopad',

  'december', 'décembre', 'dicembre', 'diciembre',
  'декабря', 'декабрь', 'грудня', 'грудень',
  'grudnia', 'grudzień'
]);

const UNIT_SUFFIXES =
  /^(?:мг|г|мкг|кг|ml|mg|mcg|g|kg)(?![\p{L}\p{N}])/iu;

const TIME_PREFIX =
  /(?<![\p{L}\p{N}])(?:о|об)\s*$/iu;

function normalizeWord(value, locale) {
  return value
    .toLocaleLowerCase(locale || undefined)
    .normalize('NFC');
}

function normalizeSet(values, locale) {
  if (!Array.isArray(values)) return new Set();

  return new Set(
    values
      .filter(value => typeof value === 'string')
      .map(value => normalizeWord(value, locale))
  );
}

function isValidMatch(text, match) {
  if (typeof text !== 'string' || !match || typeof match[0] !== 'string') {
    return false;
  }

  if (
    !Number.isInteger(match.index) ||
    match.index < 0 ||
    match[0].length === 0 ||
    match.index + match[0].length > text.length
  ) {
    return false;
  }

  return text.slice(
    match.index,
    match.index + match[0].length
  ) === match[0];
}

function getQuantityUnits(language) {
  return normalizeSet(language?.quantityUnits, language?.locale);
}

function getMonthNames(language) {
  return normalizeSet(
    Object.keys(language?.months || {}),
    language?.locale
  );
}

export function isQuantityWord(word, language) {
  if (typeof word !== 'string') return false;

  const normalized = normalizeWord(word, language?.locale);
  return getQuantityUnits(language).has(normalized);
}

export function shouldSkipMonthCorrection(word, language) {
  if (typeof word !== 'string' || !word.length) return true;

  const normalized = normalizeWord(word, language?.locale);

  if (COMMON_TIME_WORDS.has(normalized)) return true;
  if (FOREIGN_MONTH_TOKENS.has(normalized)) return true;
  if (isQuantityWord(normalized, language)) return true;
  if (getMonthNames(language).has(normalized)) return true;

  return false;
}

/**
 * Prevent numeric date recognition when the number is actually followed
 * by a measurement unit or preceded by a time preposition.
 */
export function isNumericDateBlocked(text, match, language) {
  if (!isValidMatch(text, match)) return false;

  const after = text.slice(match.index + match[0].length);
  const before = text.slice(0, match.index);

  const trimmedAfter = after.trimStart();

  if (UNIT_SUFFIXES.test(trimmedAfter)) {
    return true;
  }

  const suffixMatch = trimmedAfter.match(
    /^(\p{L}+(?:[.])?)/u
  );

  if (suffixMatch) {
    const suffix = normalizeWord(
      suffixMatch[1].replace(/[.]$/u, ''),
      language?.locale
    );

    if (getQuantityUnits(language).has(suffix)) {
      return true;
    }
  }

  if (TIME_PREFIX.test(before)) {
    return true;
  }

  return false;
}

/** Calculate Levenshtein distance between two strings. */
function editDistance(a, b) {
  const row = Array.from(
    { length: b.length + 1 },
    (_, index) => index
  );

  for (let i = 1; i <= a.length; i++) {
    let previous = row[0];
    row[0] = i;

    for (let j = 1; j <= b.length; j++) {
      const old = row[j];

      row[j] = Math.min(
        row[j] + 1,
        row[j - 1] + 1,
        previous + (a[i - 1] === b[j - 1] ? 0 : 1)
      );

      previous = old;
    }
  }

  return row[b.length];
}

/** Fold accents for approximate ASR month comparison. */
function foldMonthToken(value, locale) {
  return normalizeWord(value, locale)
    .normalize('NFD')
    .replace(/\p{M}/gu, '');
}

/**
 * Correct a likely ASR typo only when one unique month remains
 * at minimum edit distance.
 */
export function correctMonthToken(token, language) {
  if (
    typeof token !== 'string' ||
    token.length < 4 ||
    shouldSkipMonthCorrection(token, language)
  ) {
    return null;
  }

  const months = language?.months;

  if (!months || typeof months !== 'object') {
    return null;
  }

  const locale = language?.locale;
  const source = foldMonthToken(token, locale);

  const candidates = Object.entries(months)
    .filter(([name, month]) =>
      typeof name === 'string' &&
      name.length >= 4 &&
      Number.isInteger(month)
    )
    .map(([name, month]) => ({
      name,
      month,
      distance: editDistance(
        source,
        foldMonthToken(name, locale)
      )
    }))
    .filter(candidate => candidate.distance <= 2);

  if (!candidates.length) return null;

  const minimumDistance = Math.min(
    ...candidates.map(candidate => candidate.distance)
  );

  const best = candidates.filter(
    candidate => candidate.distance === minimumDistance
  );

  const uniqueMonths = new Set(
    best.map(candidate => candidate.month)
  );

  if (uniqueMonths.size !== 1) return null;

  return best.sort(
    (a, b) => a.name.length - b.name.length
  )[0].name;
}
