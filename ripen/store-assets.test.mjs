// node --test ripen/store-assets.test.mjs — the Play artwork: languages, copy, app strings and the rendered files.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const config = JSON.parse(fs.readFileSync(path.join(here, 'store-assets.json'), 'utf8'));
const context = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(here, 'store-images-app-strings.js'), 'utf8'), context);
const copyFiles = fs.readdirSync(path.join(here, 'store-copy')).filter(f => f.endsWith('.js'));
for (const f of copyFiles) vm.runInNewContext(fs.readFileSync(path.join(here, 'store-copy', f), 'utf8'), context);
const APP = context.window.APP_STRINGS, COPY = context.window.STORE_COPY;
const ready = config.languages.filter(l => COPY[l]);
const [SW, SH] = config.sizes.screenshot, [FW, FH] = config.sizes.feature, [TW, TH] = config.sizes.thumbnail;

const png = file => {
  const b = fs.readFileSync(file);
  assert.equal(b.toString('ascii', 1, 4), 'PNG', file);
  return { w: b.readUInt32BE(16), h: b.readUInt32BE(20), depth: b[24], type: b[25], trns: b.includes(Buffer.from('tRNS')) };
};
const jpeg = file => {
  const b = fs.readFileSync(file);
  assert.equal(b.readUInt16BE(0), 0xFFD8, file);
  for (let i = 2; i < b.length;) {
    const marker = b.readUInt16BE(i);
    if (marker >= 0xFFC0 && marker <= 0xFFC2) return { h: b.readUInt16BE(i + 5), w: b.readUInt16BE(i + 7), bytes: b.length };
    i += 2 + b.readUInt16BE(i + 2);
  }
  throw new Error('No frame header in ' + file);
};

test('the language list, its right-to-left subset and the screenshot order', () => {
  assert.equal(config.languages.length, 20);
  assert.equal(new Set(config.languages).size, 20);
  assert.ok(config.rtl.every(l => config.languages.includes(l)));
  assert.deepEqual([...config.screenshotOrder].sort((a, b) => a - b), [1, 2, 3, 4, 5, 6, 7, 8]);
  assert.deepEqual(Object.keys(config.playLanguages).sort(), [...config.languages].sort());
  for (const f of copyFiles) assert.ok(config.languages.includes(f.replace(/\.js$/, '')), `${f} is not a listed language`);
});

test('every language with copy has the full copy, short enough and without promotional words', () => {
  const keys = Object.keys(COPY.en).sort();
  for (const lang of ready) {
    const c = COPY[lang];
    assert.deepEqual(Object.keys(c).sort(), keys, lang);
    for (const [k, v] of Object.entries(c)) {
      const list = Array.isArray(v) ? v : [v];
      assert.ok(list.length && list.every(s => typeof s === 'string' && s.trim()), `${lang}.${k}`);
      for (const s of list) {
        // Play: no prices, "free", rankings or superlatives in the artwork.
        assert.doesNotMatch(s, /\bfree\b|無料|免費|免费|무료|gratis|gratuit|kostenlos|бесплат|ücretsiz|miễn phí|ฟรี|darmow|مجان|मुफ़्त|ফ্রি|No\.?\s?1|#1|\bbest\b|\btop\b|[$€¥₹]|\d+\s?%\s?off/i, `${lang}.${k}: ${s}`);
      }
    }
    assert.equal(c.privacy.length, COPY.en.privacy.length, lang);
    for (let n = 1; n <= 8; n++) {
      const h = c['h' + n];
      assert.equal(h.split('\n').length, 2, `${lang}.h${n} has two lines`);
      assert.equal((h.match(/<em>/g) || []).length, 1, `${lang}.h${n} has one accent`);
      assert.equal((h.match(/<\/em>/g) || []).length, 1, `${lang}.h${n} closes its accent`);
      assert.doesNotMatch(h.replace(/<\/?em>/g, ''), /[<>]/, `${lang}.h${n}: only <em> markup`);
    }
  }
});

test('every app string the artwork uses exists in each language with copy', () => {
  const src = ['store-art.js', 'store-images.html', 'promo.html'].map(f => fs.readFileSync(path.join(here, f), 'utf8')).join('\n');
  const uiKeys = new Set([...src.matchAll(/\bt\('([A-Za-z0-9]+)'/g)].map(m => m[1]));
  for (const m of src.matchAll(/\[\s*'(vocabDeck[A-Za-z]+)'\s*,\s*'(vocabDeck[A-Za-z]+)'\s*\]/g)) { uiKeys.add(m[1]); uiKeys.add(m[2]); }
  const androidKeys = new Set([...src.matchAll(/\ba\('([a-z0-9_]+)'/g)].map(m => m[1]));
  assert.ok(uiKeys.size > 40 && androidKeys.size >= 4);
  for (const lang of ready) {
    const s = APP[lang];
    assert.ok(s, `${lang}: run node ripen/store-images-strings.mjs`);
    for (const k of uiKeys) assert.equal(typeof s[k], 'string', `${lang}: app string ${k}`);
    for (const k of androidKeys) assert.equal(typeof s['android.' + k], 'string', `${lang}: Android string ${k}`);
    assert.equal(s.quizWords.length, 4, lang);
    assert.ok(s.quizWords.every(w => w.meaning && w.meaning.trim()), `${lang}: the sample word needs a meaning in assets/vocab/en.json`);
  }
});

test('each language with copy has exactly the feature graphic and 8 screenshots, RGB without alpha', () => {
  for (const lang of ready) {
    const dir = path.join(here, 'images/store', lang);
    const expected = ['store-image-feature.png', ...config.screenshotOrder.map(n => `store-image-${n}.png`)].sort();
    assert.deepEqual(fs.readdirSync(dir).filter(f => f.endsWith('.png')).sort(), expected, lang);
    for (const f of expected) {
      const p = png(path.join(dir, f));
      const [w, h] = f.includes('feature') ? [FW, FH] : [SW, SH];
      assert.deepEqual([p.w, p.h], [w, h], `${lang}/${f} size`);
      assert.equal(p.depth, 8, `${lang}/${f} bit depth`);
      assert.equal(p.type, 2, `${lang}/${f} must be RGB (no alpha)`);
      assert.ok(!p.trns, `${lang}/${f} must not carry transparency`);
    }
  }
});

test('each language with copy has the video thumbnail at 1280x720 under 2 MB', () => {
  for (const lang of ready) {
    const j = jpeg(path.join(here, 'images/promo', `thumb-${lang}.jpg`));
    assert.deepEqual([j.w, j.h], [TW, TH], lang);
    assert.ok(j.bytes < 2 * 1024 * 1024, lang);
  }
});

test('each language has its promo video (an MP4 recorded by record-promo.mjs)', () => {
  for (const lang of config.languages) {
    const file = path.join(here, 'images/promo', `promo-${lang}.mp4`);
    assert.ok(fs.existsSync(file), `${lang}: run node ripen/record-promo.mjs ${lang}`);
    const b = fs.readFileSync(file);
    assert.equal(b.toString('ascii', 4, 8), 'ftyp', lang);
    assert.ok(b.length > 1e6 && b.length < 50e6, `${lang}: ${b.length} bytes`);
  }
});

test('all 20 languages have copy and artwork, and no other folders are left', () => {
  assert.deepEqual(ready, config.languages);
  const folders = fs.readdirSync(path.join(here, 'images/store'), { withFileTypes: true }).filter(d => d.isDirectory()).map(d => d.name).sort();
  assert.deepEqual(folders, [...config.languages].sort());
});
