#!/usr/bin/env node

const { latinToCyrillic, cyrillicToLatin, convert, detectScript } = require("./index");

const args = process.argv.slice(2);

if (args.length === 0 || args[0] === "--help" || args[0] === "-h") {
  console.log(`
uz-converter — O'zbek lotin ↔ kirill konvertori

Ishlatish:
  uz-converter <matn>               Avtomatik aniqlaydi va o'giradi
  uz-converter --to-cyrillic <matn> Lotindan kirillga
  uz-converter --to-latin <matn>    Kirilldan lotinga
  uz-converter --detect <matn>      Alifboni aniqlaydi

Misol:
  uz-converter "Salom dunyo"
  uz-converter --to-cyrillic "O'zbekiston"
  uz-converter --to-latin "Салом дунё"
  `);
  process.exit(0);
}

const flag = args[0];
const text = args.slice(1).join(" ");

if (flag === "--to-cyrillic") {
  console.log(latinToCyrillic(text));
} else if (flag === "--to-latin") {
  console.log(cyrillicToLatin(text));
} else if (flag === "--detect") {
  console.log(detectScript(text));
} else {
  // Flag yo'q, to'g'ridan matn
  const fullText = args.join(" ");
  console.log(convert(fullText));
}