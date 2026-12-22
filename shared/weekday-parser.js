/**
 * Розпізнає день тижня лише за словниками конкретної мови.
 * Обчислення календарної дати винесене в resolveWeekdayDate().
 */
function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function normalizeWord(value, locale) {
  return value.toLocaleLowerCase(locale || undefined).normalize('NFC');
}

export function parseWeekdayExpression(text, language) {
  if (typeof text !== 'string' || !language?.weekdays) return null;

  const locale = language.locale || undefined;
  const weekdayEntries = Object.entries(language.weekdays)
    .sort(([a], [b]) => b.length - a.length);
  if (!weekdayEntries.length) return null;

  const modifiers = language.weekdayModifiers || {};
  const ordinalMap = language.weekdayOrdinals || {};
  const next = modifiers.next || [];
  const thisWords = modifiers.this || [];
  const ordinalWords = Object.keys(ordinalMap);
  const prepositions = modifiers.prepositions || [];

  const dayPattern = weekdayEntries.map(([word]) => escapeRegex(word)).join('|');
  const modifierWords = [...new Set([...next, ...thisWords, ...ordinalWords])]
    .sort((a, b) => b.length - a.length);
  const modifierPattern = modifierWords.length
    ? modifierWords.map(escapeRegex).join('|')
    : '(?!)';
  const prepPattern = prepositions.length
    ? `(?:(?<preposition>${prepositions.map(escapeRegex).join('|')})\\s+)?`
    : '';

  // Підтримуємо modifier + weekday та weekday + modifier (FR/IT),
  // з необов'язковим локальним прийменником.
  const regex = new RegExp(
    `(?<![\\p{L}\\p{N}])${prepPattern}(?:(?<before>${modifierPattern})\\s+)?(?<day>${dayPattern})(?:\\s+(?<after>${modifierPattern}))?(?![\\p{L}\\p{N}])`,
    'iu'
  );
  const match = regex.exec(text);
  if (!match) return null;

  const dayKey = normalizeWord(match.groups.day, locale);
  const weekday = weekdayEntries.find(([word]) => normalizeWord(word, locale) === dayKey)?.[1];
  if (!Number.isInteger(weekday)) return null;

  const modifier = normalizeWord(match.groups.before || match.groups.after || '', locale);
  const normalizedNext = next.map(word => normalizeWord(word, locale));
  const normalizedThis = thisWords.map(word => normalizeWord(word, locale));
  const normalizedOrdinals = new Map(Object.entries(ordinalMap).map(([word, value]) => [normalizeWord(word, locale), value]));

  let mode = 'unspecified';
  let ordinal = null;
  if (modifier) {
    if (normalizedNext.includes(modifier)) mode = 'next';
    else if (normalizedThis.includes(modifier)) mode = 'this';
    else if (normalizedOrdinals.has(modifier)) {
      mode = 'ordinal';
      ordinal = normalizedOrdinals.get(modifier);
    }
  }

  return {
    match: match[0],
    index: match.index,
    weekday,
    weekdayText: match.groups.day,
    modifier: modifier || null,
    mode,
    ordinal,
    modifierPosition: match.groups.after ? 'after' : (match.groups.before ? 'before' : null),
    preposition: match.groups.preposition || null
  };
}
