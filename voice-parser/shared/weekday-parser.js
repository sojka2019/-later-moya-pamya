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

function normalizeWordList(values, locale) {
  if (!Array.isArray(values)) return [];

  return [...new Set(
    values
      .filter(value => typeof value === 'string' && value.length > 0)
      .map(value => normalizeWord(value, locale))
  )].sort((a, b) => b.length - a.length);
}

function buildAlternation(values) {
  return values.length
    ? values.map(escapeRegex).join('|')
    : '(?!)';
}

function resolveModifier(modifier, next, thisWords, ordinalEntries) {
  if (!modifier) {
    return {
      mode: 'unspecified',
      ordinal: null
    };
  }

  if (next.includes(modifier)) {
    return {
      mode: 'next',
      ordinal: null
    };
  }

  if (thisWords.includes(modifier)) {
    return {
      mode: 'this',
      ordinal: null
    };
  }

  const ordinalEntry = ordinalEntries.find(
    entry => entry.word === modifier
  );

  if (ordinalEntry) {
    return {
      mode: 'ordinal',
      ordinal: ordinalEntry.ordinal
    };
  }

  return null;
}

export function parseWeekdayExpression(text, language) {
  if (typeof text !== 'string' || !language?.weekdays) {
    return null;
  }

  const locale = language.locale || undefined;

  const weekdayEntries = Object.entries(language.weekdays)
    .filter(([word, weekday]) =>
      typeof word === 'string' &&
      word.length > 0 &&
      Number.isInteger(weekday) &&
      weekday >= 0 &&
      weekday <= 6
    )
    .map(([word, weekday]) => ({
      word: normalizeWord(word, locale),
      original: word,
      weekday
    }))
    .sort((a, b) => b.word.length - a.word.length);

  if (!weekdayEntries.length) return null;

  const modifiers = language.weekdayModifiers || {};
  const ordinalMap = language.weekdayOrdinals || {};

  const next = normalizeWordList(modifiers.next, locale);
  const thisWords = normalizeWordList(modifiers.this, locale);
  const prepositions = normalizeWordList(modifiers.prepositions, locale);

  const ordinalEntries = Object.entries(ordinalMap)
    .filter(([word, value]) =>
      typeof word === 'string' &&
      word.length > 0 &&
      Number.isInteger(value) &&
      value >= 1 &&
      value <= 5
    )
    .map(([word, value]) => ({
      word: normalizeWord(word, locale),
      ordinal: value
    }))
    .sort((a, b) => b.word.length - a.word.length);

  const modifierWords = normalizeWordList([
    ...next,
    ...thisWords,
    ...ordinalEntries.map(entry => entry.word)
  ], locale);

  const dayPattern = buildAlternation(
    weekdayEntries.map(entry => entry.word)
  );

  const modifierPattern = buildAlternation(modifierWords);

  const prepPattern = prepositions.length
    ? `(?:(?<preposition>${buildAlternation(prepositions)})\\s+)?`
    : '';

  const regex = new RegExp(
    `(?<![\\p{L}\\p{N}])` +
    `${prepPattern}` +
    `(?:(?<before>${modifierPattern})\\s+)?` +
    `(?<day>${dayPattern})` +
    `(?:\\s+(?<after>${modifierPattern}))?` +
    `(?![\\p{L}\\p{N}])`,
    'giu'
  );

  const candidates = [];

  for (const match of text.matchAll(regex)) {
    const dayKey = normalizeWord(match.groups.day, locale);

    const weekdayEntry = weekdayEntries.find(
      entry => entry.word === dayKey
    );

    if (!weekdayEntry) continue;

    const before = match.groups.before
      ? normalizeWord(match.groups.before, locale)
      : null;

    const after = match.groups.after
      ? normalizeWord(match.groups.after, locale)
      : null;

    // Два модифікатори одночасно можуть мати суперечливий зміст.
    if (before && after) continue;

    const modifier = before || after || '';
    const resolvedModifier = resolveModifier(
      modifier,
      next,
      thisWords,
      ordinalEntries
    );

    if (!resolvedModifier) continue;

    candidates.push({
      match: match[0],
      index: match.index,
      end: match.index + match[0].length,
      weekday: weekdayEntry.weekday,
      weekdayText: match.groups.day,
      modifier: modifier || null,
      mode: resolvedModifier.mode,
      ordinal: resolvedModifier.ordinal,
      modifierPosition: after
        ? 'after'
        : (before ? 'before' : null),
      preposition: match.groups.preposition || null
    });
  }

  if (!candidates.length) return null;

  // Кілька згадок не можна автоматично зводити до першої.
  if (candidates.length > 1) {
    const first = candidates[0];
    const last = candidates[candidates.length - 1];

    return {
      match: text.slice(first.index, last.end),
      index: first.index,
      end: last.end,
      weekday: null,
      mode: 'ambiguous',
      ambiguous: true,
      candidates: candidates.map(candidate => ({
        match: candidate.match,
        index: candidate.index,
        end: candidate.end,
        weekday: candidate.weekday,
        weekdayText: candidate.weekdayText,
        modifier: candidate.modifier,
        mode: candidate.mode,
        ordinal: candidate.ordinal,
        modifierPosition: candidate.modifierPosition,
        preposition: candidate.preposition
      }))
    };
  }

  const candidate = candidates[0];

  return {
    match: candidate.match,
    index: candidate.index,
    end: candidate.end,
    weekday: candidate.weekday,
    weekdayText: candidate.weekdayText,
    modifier: candidate.modifier,
    mode: candidate.mode,
    ordinal: candidate.ordinal,
    modifierPosition: candidate.modifierPosition,
    preposition: candidate.preposition
  };
}
