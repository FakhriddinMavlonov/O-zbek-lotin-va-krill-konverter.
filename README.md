# uz-converter

O'zbek tilida **lotin ↔ kirill** alifbosi konvertori.

## O'rnatish

```bash
npm install uz-converter
```

Yoki global (CLI uchun):
```bash
npm install -g uz-converter
```

---

## JavaScript ichida ishlatish

```js
const { latinToCyrillic, cyrillicToLatin, detectScript, convert } = require("uz-converter");

// Lotindan kirillga
latinToCyrillic("Salom dunyo");      // → "Салом дунё"
latinToCyrillic("O'zbekiston");      // → "Ўзбекистон"
latinToCyrillic("G'alla");           // → "Ғалла"

// Kirilldan lotinga
cyrillicToLatin("Салом дунё");       // → "Salom dunyo"
cyrillicToLatin("Ўзбекистон");       // → "Oʻzbekiston"

// Alifboni aniqlash
detectScript("Salom");               // → "latin"
detectScript("Салом");               // → "cyrillic"

// Avtomatik aniqlash va o'girish
convert("Salom dunyo");              // → "Салом дунё"
convert("Салом дунё");              // → "Salom dunyo"
```

---

## CLI ishlatish

```bash
# Avtomatik
uz-converter "Salom dunyo"
# → Салом дунё

# Lotindan kirillga
uz-converter --to-cyrillic "O'zbekiston"
# → Ўзбекистон

# Kirilldan lotinga
uz-converter --to-latin "Салом дунё"
# → Salom dunyo

# Alifboni aniqlash
uz-converter --detect "Salom"
# → latin
```

---

## API

| Funksiya | Kirish | Chiqish |
|----------|--------|---------|
| `latinToCyrillic(text)` | Lotin matn | Kirill matn |
| `cyrillicToLatin(text)` | Kirill matn | Lotin matn |
| `detectScript(text)` | Istalgan matn | `"latin"` \| `"cyrillic"` \| `"unknown"` |
| `convert(text)` | Istalgan matn | Avtomatik o'girilgan matn |

---

## Litsenziya

MIT