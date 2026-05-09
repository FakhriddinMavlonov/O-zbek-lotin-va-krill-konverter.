const { latinToCyrillic, cyrillicToLatin, detectScript, convert } = require("./index");

let passed = 0;
let failed = 0;

function test(name, result, expected) {
  if (result === expected) {
    console.log(`✅ ${name}`);
    passed++;
  } else {
    console.log(`❌ ${name}`);
    console.log(`   Kutilgan: "${expected}"`);
    console.log(`   Natija:   "${result}"`);
    failed++;
  }
}

console.log("\n=== uz-converter testlar ===\n");

// Lotin -> Kirill
test("Salom",         latinToCyrillic("Salom"),         "Салом");
test("dunyo",         latinToCyrillic("dunyo"),         "дунё");
test("O'zbekiston",   latinToCyrillic("O'zbekiston"),   "Ўзбекистон");
test("G'alla",        latinToCyrillic("G'alla"),        "Ғалла");
test("shart",         latinToCyrillic("shart"),         "шарт");
test("choy",          latinToCyrillic("choy"),          "чой");
test("qoʻshiq",       latinToCyrillic("qoʻshiq"),       "қўшиқ");

// Kirill -> Lotin
test("Салом",         cyrillicToLatin("Салом"),         "Salom");
test("дунё",          cyrillicToLatin("дунё"),          "dunyo");
test("Ўзбекистон",    cyrillicToLatin("Ўзбекистон"),    "Oʻzbekiston");
test("Ғалла",         cyrillicToLatin("Ғалла"),         "Gʻalla");
test("шарт",          cyrillicToLatin("шарт"),          "shart");
test("чой",           cyrillicToLatin("чой"),           "choy");

// Aniqlash
test("detect latin",   detectScript("Salom dunyo"),   "latin");
test("detect cyrillic",detectScript("Салом дунё"),    "cyrillic");

// Auto convert
test("auto lotin->kirill", convert("Salom"), "Салом");
test("auto kirill->lotin", convert("Салом"), "Salom");

console.log(`\n${passed} ta test o'tdi, ${failed} ta xato\n`);