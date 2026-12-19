// Renders Ripen's Play artwork from store-images.html: per language the feature graphic, 8 phone screenshots and the
// store video's thumbnail. Every language is checked for overflowing text, missing strings and unloaded fonts first.
// node ripen/render-store-images.mjs [lang…]   (default: every language that has store-copy/<lang>.js)
import puppeteer from 'puppeteer-core';
import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const config = JSON.parse(await fs.readFile(path.join(here, 'store-assets.json'), 'utf8'));
const ready = config.languages.filter(l => existsSync(path.join(here, 'store-copy', `${l}.js`)));
const languages = process.argv.slice(2).length ? process.argv.slice(2) : ready;
const chrome = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const browser = await puppeteer.launch({ executablePath: chrome, headless: true, args: ['--allow-file-access-from-files'],
  defaultViewport: { width: 1400, height: 2200, deviceScaleFactor: 1 } });
const reportPath = path.join(here, '../_probe/ripen-store-render.json');
let report = {};
try { report = JSON.parse(await fs.readFile(reportPath, 'utf8')); } catch {}
try {
  for (const lang of languages) {
    if (!ready.includes(lang)) throw new Error(`No copy for ${lang}: add store-copy/${lang}.js (languages: store-assets.json)`);
    const page = await browser.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(pathToFileURL(path.join(here, 'store-images.html')).href + '?lang=' + lang, { waitUntil: 'networkidle0', timeout: 90000 });
    await page.evaluate(() => window.READY);
    const problems = await page.evaluate(() => {
      const issues = [];
      const label = el => (el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 60);
      const inside = (r, b, slack = 2) => r.left >= b.left - slack && r.right <= b.right + slack && r.top >= b.top - slack && r.bottom <= b.bottom + slack;
      // Captions and side texts: every child inside its box; headline lines unwrapped and within the width.
      for (const box of document.querySelectorAll('.cap, #fg .fgl, #yt .ytl')) {
        const b = box.getBoundingClientRect();
        for (const child of box.children) if (!inside(child.getBoundingClientRect(), b)) issues.push('Overflow: ' + label(child));
        for (const el of box.querySelectorAll('h1, .fgt, .fgs, .ytsub, .brandrow'))
          if (el.scrollWidth > el.clientWidth + 1) issues.push('Too wide: ' + label(el));
      }
      // Floating cards and the loop stay whole inside the canvas, and nothing in them is cut.
      for (const el of document.querySelectorAll('.float, .loop')) {
        const shot = el.closest('.shot').getBoundingClientRect(), r = el.getBoundingClientRect();
        if (!inside(r, shot, 0)) issues.push('Off canvas: ' + label(el));
        // Every element that holds text (not an icon) is unclipped and inside the card.
        for (const d of [el, ...el.querySelectorAll('*')]) {
          if (/material-icons/.test(d.className) || ![...d.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) continue;
          if (getComputedStyle(d).display !== 'inline' && d.scrollWidth > d.clientWidth + 1) issues.push('Cut: ' + label(d));
          if (!inside(d.getBoundingClientRect(), r)) issues.push('Outside its card: ' + label(d));
        }
      }
      const hit = (a, b) => a.left < b.right - 2 && a.right > b.left + 2 && a.top < b.bottom - 2 && a.bottom > b.top + 2;
      // Floating cards keep clear of the caption's text.
      for (const shot of document.querySelectorAll('.shot.phone')) for (const f of shot.querySelectorAll('.float'))
        for (const c of shot.querySelectorAll('.cap > *')) if (hit(c.getBoundingClientRect(), f.getBoundingClientRect())) issues.push(`Over the caption in #${shot.id}: ${label(f)}`);
      // The phone's key content stays uncovered by the floating cards (answers, timer, reward, status, block message).
      for (const key of document.querySelectorAll('.ui .opt, .ui .ring, .ui .reward, .ui .camc, .ui .tiles, .ui .block .title, .ui .block .msg, .ui .block .b1')) {
        const shot = key.closest('.shot'), r = key.getBoundingClientRect();
        if (!shot.classList.contains('phone')) continue; // the feature graphic and thumbnail are checked by eye
        for (const f of shot.querySelectorAll('.float')) if (hit(r, f.getBoundingClientRect())) issues.push(`Covered in #${shot.id}: ${label(key)} by ${label(f)}`);
      }
      // The phone's own labels: buttons, chips, tiles, tabs and cards keep their text inside.
      for (const el of document.querySelectorAll('.ui .btn, .ui .b1, .ui .b2, .ui .chip, .ui .opt, .ui .tile b, .ui .tile small, .ui .tabs div, .ui .tb .tx b, .ui .nav div, .ui .seg span, .ui .ab .ttl, .ui .title'))
        if (el.scrollWidth > el.clientWidth + 1) issues.push('Phone text cut: ' + label(el));
      if (!document.fonts.check('24px "Material Icons"')) issues.push('Material Icons not loaded');
      const head = getComputedStyle(document.documentElement).getPropertyValue('--head').split(',').map(s => s.trim().replace(/'/g, '')).filter(f => f !== 'sans-serif');
      // Inter carries Latin, Cyrillic and Vietnamese; the script's Noto face the rest (Latin inside CJK lines stays with Inter).
      const ownText = (f, s) => [...s.replace(/\s/g, '')].filter(ch => (f === 'Inter') === (ch.codePointAt(0) < 0x0590 || (ch.codePointAt(0) >= 0x1E00 && ch.codePointAt(0) < 0x2000))).join('');
      for (const h1 of document.querySelectorAll('.phone .cap h1')) for (const f of head)
        if (ownText(f, h1.textContent) && !document.fonts.check(`${getComputedStyle(h1).fontWeight} 40px "${f}"`, ownText(f, h1.textContent))) { issues.push(`Font not loaded: ${f} (${h1.textContent})`); break; }
      return issues;
    });
    if (errors.length || problems.length) throw new Error(`${lang}: ${[...errors, ...problems].join('; ')}`);
    const dir = path.join(here, 'images/store', lang);
    await fs.mkdir(dir, { recursive: true });
    for (const [selector, name] of [['#fg', 'store-image-feature.png'], ...config.screenshotOrder.map(n => ['#p' + n, `store-image-${n}.png`])])
      await (await page.$(selector)).screenshot({ path: path.join(dir, name), omitBackground: false });
    // The store video's thumbnail (JPEG under YouTube's 2 MB).
    await fs.mkdir(path.join(here, 'images/promo'), { recursive: true });
    await (await page.$('#yt')).screenshot({ path: path.join(here, 'images/promo', `thumb-${lang}.jpg`), type: 'jpeg', quality: 90 });
    report[lang] = await page.evaluate(() => ({
      headlines: [...document.querySelectorAll('.phone .cap h1')].map(h => [h.textContent, parseFloat(getComputedStyle(h).fontSize)]),
      subs: [...document.querySelectorAll('.phone .cap p')].map(p => parseFloat(getComputedStyle(p).fontSize)),
      fonts: document.fonts.status,
    }));
    console.log(`${lang}: ${config.screenshotOrder.length + 1} images + thumbnail verified`);
    await page.close();
  }
  await fs.mkdir(path.dirname(reportPath), { recursive: true });
  await fs.writeFile(reportPath, JSON.stringify(report, null, 2));
} finally { await browser.close(); }
