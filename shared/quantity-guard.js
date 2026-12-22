/** Language-scoped protection against interpreting quantities and packaging as dates. */
const COMMON_TIME_WORDS = new Set([
  'нуль','нуля','нулю','нулём','нулем','ноль','ноля','нолю','нолём','нолем',
  'утра','утром','вечера','вечером','ночи','ночью','дня','днем','днём',
  'ранку','вранці','зранку','увечері','ввечері','вечора','ночі'
]);
const UNIT_SUFFIXES = /^(?:мг|г|мкг|кг|ml|mg|mcg|g|kg)(?![\p{L}\p{N}])/iu;
// Known month words from other locales must never be 'corrected' into this locale.
const FOREIGN_MONTH_TOKENS = new Set([
  'january','janvier','gennaio','enero','januar','января','январь','січня','січень','stycznia','styczeń',
  'february','février','febbraio','febrero','februar','февраля','февраль','лютого','лютий','lutego','luty',
  'march','märz','maerz','mars','marzo','marzec','марта','март','березня','березень',
  'april','avril','aprile','abril','апреля','апрель','квітня','квітень','kwietnia','kwiecień',
  'may','mai','maggio','mayo','м maio','мая','май','травня','травень','maja','maj',
  'june','juin','giugno','junio','июня','июнь','червня','червень','czerwca','czerwiec',
  'july','juillet','luglio','julio','июля','июль','липня','липень','lipca','lipiec',
  'august','août','agosto','августа','август','серпня','серпень','sierpnia','sierpień',
  'september','septembre','settembre','septiembre','сентября','сентябрь','вересня','вересень','września','wrzesień',
  'october','octobre','ottobre','octubre','октября','октябрь','жовтня','жовтень','października','październik',
  'november','novembre','novembre','noviembre','ноября','ноябрь','листопада','листопад','listopada','listopad',
  'december','décembre','dicembre','diciembre','декабря','декабрь','грудня','грудень','grudnia','grudzień'
]);
const TIME_PREFIX = /(?<![\p{L}\p{N}])(?:о|об)\s*$/iu;

export function isQuantityWord(word, language) {
  if (typeof word !== 'string') return false;
  const normalized = word.toLocaleLowerCase(language?.locale || undefined);
  const units = new Set((language?.quantityUnits || []).map(x => x.toLocaleLowerCase(language?.locale || undefined)));
  return units.has(normalized);
}

export function shouldSkipMonthCorrection(word, language) {
  if (typeof word !== 'string') return true;
  const normalized = word.toLocaleLowerCase(language?.locale || undefined);
  if (COMMON_TIME_WORDS.has(normalized)) return true;
  if (FOREIGN_MONTH_TOKENS.has(normalized)) return true;
  if (isQuantityWord(normalized, language)) return true;
  if (language?.months && Object.prototype.hasOwnProperty.call(language.months, normalized)) return true;
  return false;
}

export function isNumericDateBlocked(text, match, language) {
  if (!match || typeof text !== 'string') return false;
  const after = text.slice(match.index + match[0].length);
  const before = text.slice(0, match.index);
  const suffix = after.trimStart().match(/^(\p{L}+(?:[.])?)/u)?.[1]?.replace(/[.]$/u, '').toLocaleLowerCase(language?.locale || undefined);
  const unitSet = new Set((language?.quantityUnits || []).map(x => x.toLocaleLowerCase(language?.locale || undefined)));
  return UNIT_SUFFIXES.test(after.trimStart()) || (suffix && unitSet.has(suffix)) || TIME_PREFIX.test(before);
}

/** Correct a likely ASR typo only when one unique month remains at minimum edit distance. */
export function correctMonthToken(token, language) {
  if (typeof token !== 'string' || token.length < 4 || shouldSkipMonthCorrection(token, language)) return null;
  const fold = value => value.toLocaleLowerCase(language?.locale || undefined).normalize('NFD').replace(/\p{M}/gu, '');
  const source = fold(token);
  const distance = (a, b) => {
    const row = Array.from({length:b.length+1}, (_,i)=>i);
    for (let i=1;i<=a.length;i++) {
      let prev=row[0]; row[0]=i;
      for (let j=1;j<=b.length;j++) {
        const old=row[j];
        row[j]=Math.min(row[j]+1,row[j-1]+1,prev+(a[i-1]===b[j-1]?0:1));
        prev=old;
      }
    }
    return row[b.length];
  };
  const entries=Object.entries(language?.months || {});
  const candidates=entries.map(([name,month])=>({name,month,distance:distance(source,fold(name))}))
    .filter(x=>x.distance<=2 && x.name.length>=4);
  if (!candidates.length) return null;
  const min=Math.min(...candidates.map(x=>x.distance));
  const best=candidates.filter(x=>x.distance===min);
  const months=[...new Set(best.map(x=>x.month))];
  if (months.length!==1) return null;
  return best.sort((a,b)=>a.name.length-b.name.length)[0].name;
}
