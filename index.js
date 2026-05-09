/**
 * uz-converter
 * O'zbek tilida lotin <-> kirill alifbosi konvertori
 */

const LATIN_TO_CYRILLIC_MAP = {
  // Ko'p harfli (tartib muhim)
  "She": "Ше", "she": "ше", "SHE": "ШЕ",
  "Shi": "Ши", "shi": "ши", "SHI": "ШИ",
  "Sh": "Ш",   "sh": "ш",   "SH": "Ш",
  "Ch": "Ч",   "ch": "ч",   "CH": "Ч",
  "Yo": "Ё",   "yo": "ё",   "YO": "Ё",
  "Yu": "Ю",   "yu": "ю",   "YU": "Ю",
  "Ya": "Я",   "ya": "я",   "YA": "Я",
  "Ye": "Е",   "ye": "е",   "YE": "Е",
  "Ts": "Ц",   "ts": "ц",   "TS": "Ц",
  "Ng": "Нг",  "ng": "нг",  "NG": "НГ",
  "Oʻ": "Ў",   "oʻ": "ў",   "Oʼ": "Ў",  "oʼ": "ў",  "O'": "Ў",  "o'": "ў",
  "Gʻ": "Ғ",   "gʻ": "ғ",   "Gʼ": "Ғ",  "gʼ": "ғ",  "G'": "Ғ",  "g'": "ғ",
  "A": "А", "a": "а", "B": "Б", "b": "б",
  "D": "Д", "d": "д", "E": "Е", "e": "е",
  "F": "Ф", "f": "ф", "G": "Г", "g": "г",
  "H": "Ҳ", "h": "ҳ", "I": "И", "i": "и",
  "J": "Ж", "j": "ж", "K": "К", "k": "к",
  "L": "Л", "l": "л", "M": "М", "m": "м",
  "N": "Н", "n": "н", "O": "О", "o": "о",
  "P": "П", "p": "п", "Q": "Қ", "q": "қ",
  "R": "Р", "r": "р", "S": "С", "s": "с",
  "T": "Т", "t": "т", "U": "У", "u": "у",
  "V": "В", "v": "в", "X": "Х", "x": "х",
  "Y": "Й", "y": "й", "Z": "З", "z": "з",
};

// Regex tartibida (uzunidan qisqasiga)
const LATIN_KEYS = Object.keys(LATIN_TO_CYRILLIC_MAP).sort((a, b) => b.length - a.length);
const LATIN_REGEX = new RegExp(
  LATIN_KEYS.map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|'),
  'g'
);

// Kirill undoshlari
const CYR_CONSONANTS = new Set(['б','в','г','д','ж','з','й','к','л','м','н','п','р','с','т','ф','х','ц','ч','ш','ъ','ь','ғ','қ','ҳ','Б','В','Г','Д','Ж','З','Й','К','Л','М','Н','П','Р','С','Т','Ф','Х','Ц','Ч','Ш','Ъ','Ь','Ғ','Қ','Ҳ']);

function latinToCyrillic(text) {
  if (typeof text !== "string") throw new TypeError("Matn string bo'lishi kerak");
  return text.replace(LATIN_REGEX, match => LATIN_TO_CYRILLIC_MAP[match] || match);
}

function cyrillicToLatin(text) {
  if (typeof text !== "string") throw new TypeError("Matn string bo'lishi kerak");
  let result = '';
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const ch2 = text[i] + text[i + 1];

    // "нг" -> "ng"
    if (ch2 === 'нг') { result += 'ng'; i++; continue; }
    if (ch2 === 'Нг') { result += 'Ng'; i++; continue; }
    if (ch2 === 'НГ') { result += 'NG'; i++; continue; }

    // "е" qoidasi: undosh keyin -> "e", boshqa holda -> "ye"
    if (ch === 'е') {
      const prev = result.length > 0 ? text[i - 1] : '';
      if (prev && CYR_CONSONANTS.has(prev)) {
        result += 'e';
      } else {
        result += 'ye';
      }
      continue;
    }
    if (ch === 'Е') {
      const prev = result.length > 0 ? text[i - 1] : '';
      if (prev && CYR_CONSONANTS.has(prev)) {
        result += 'E';
      } else {
        result += 'Ye';
      }
      continue;
    }

    const MAP = {
      'Ш':'Sh','ш':'sh','Ч':'Ch','ч':'ch','Ц':'Ts','ц':'ts',
      'Ё':'Yo','ё':'yo','Ю':'Yu','ю':'yu','Я':'Ya','я':'ya',
      'Ў':'Oʻ','ў':'oʻ','Ғ':'Gʻ','ғ':'gʻ','Қ':'Q','қ':'q',
      'Ҳ':'H','ҳ':'h','А':'A','а':'a','Б':'B','б':'b',
      'В':'V','в':'v','Г':'G','г':'g','Д':'D','д':'d',
      'Э':'E','э':'e','Ф':'F','ф':'f','И':'I','и':'i',
      'Й':'Y','й':'y','К':'K','к':'k','Л':'L','л':'l',
      'М':'M','м':'m','Н':'N','н':'n','О':'O','о':'o',
      'П':'P','п':'p','Р':'R','р':'r','С':'S','с':'s',
      'Т':'T','т':'t','У':'U','у':'u','Х':'X','х':'x',
      'З':'Z','з':'z','Ж':'J','ж':'j','Ъ':'','ъ':'','Ь':'','ь':'',
    };

    result += MAP[ch] !== undefined ? MAP[ch] : ch;
  }
  return result;
}

function detectScript(text) {
  if (typeof text !== "string") throw new TypeError("Matn string bo'lishi kerak");
  const cyrillicCount = (text.match(/[а-яёА-ЯЁўқғҳ]/g) || []).length;
  const latinCount = (text.match(/[a-zA-Z]/g) || []).length;
  if (cyrillicCount > latinCount) return "cyrillic";
  if (latinCount > cyrillicCount) return "latin";
  return "unknown";
}

function convert(text) {
  const script = detectScript(text);
  if (script === "latin") return latinToCyrillic(text);
  if (script === "cyrillic") return cyrillicToLatin(text);
  return text;
}

module.exports = { latinToCyrillic, cyrillicToLatin, detectScript, convert };