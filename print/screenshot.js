const puppeteer = require('puppeteer-core');
const path = require('path');
const fs   = require('fs');

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const DIR    = path.resolve(__dirname);
const PUB    = path.resolve(DIR, '..', 'public');

// Inline images as base64 so setContent() can render them
function b64(file) {
  const buf = fs.readFileSync(path.join(PUB, file));
  const ext = path.extname(file).slice(1).replace('jpg', 'jpeg');
  return `data:image/${ext};base64,${buf.toString('base64')}`;
}

const MJ_B64   = b64('logo-ministere-justice.png');
const LOGO_B64 = b64('logo.png');

function inlineImages(html) {
  return html
    .replace(/\.\.\/public\/logo-ministere-justice\.png/g, MJ_B64)
    .replace(/\.\.\/public\/logo\.png/g, LOGO_B64);
}

const W   = 321;  // 85mm at 96 CSS px/in
const H   = 204;  // 54mm
const DPR = 4;    // → 1284 × 816 px (~384 DPI)

(async () => {
  const browser = await puppeteer.launch({
    executablePath: CHROME,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--force-color-profile=srgb'],
    headless: 'new',
  });

  const page  = await browser.newPage();
  const sleep = (ms) => new Promise(r => setTimeout(r, ms));

  // ── recto.png ──────────────────────────────────────────
  await page.setViewport({ width: W, height: H, deviceScaleFactor: DPR });
  const rectoHtml = inlineImages(fs.readFileSync(path.join(DIR, 'render-recto.html'), 'utf8'));
  await page.setContent(rectoHtml, { waitUntil: 'domcontentloaded' });
  await sleep(1500);
  await page.screenshot({ path: path.join(DIR, 'recto.png'), clip: { x:0, y:0, width:W, height:H } });
  console.log('✓  recto.png  (1284 × 816 px)');

  // ── verso.png ──────────────────────────────────────────
  const versoHtml = inlineImages(fs.readFileSync(path.join(DIR, 'render-verso.html'), 'utf8'));
  await page.setContent(versoHtml, { waitUntil: 'domcontentloaded' });
  await sleep(1500);
  await page.screenshot({ path: path.join(DIR, 'verso.png'), clip: { x:0, y:0, width:W, height:H } });
  console.log('✓  verso.png  (1284 × 816 px)');

  // ── visite-card.pdf  (A4) ──────────────────────────────
  await page.setViewport({ width: 794, height: 1123, deviceScaleFactor: 1 });
  const a4Html = inlineImages(fs.readFileSync(path.join(DIR, 'render-a4.html'), 'utf8'));
  await page.setContent(a4Html, { waitUntil: 'domcontentloaded' });
  await sleep(1500);
  await page.pdf({
    path: path.join(DIR, 'visite-card.pdf'),
    format: 'A4',
    printBackground: true,
    margin: { top: 0, right: 0, bottom: 0, left: 0 },
  });
  console.log('✓  visite-card.pdf  (A4)');

  await browser.close();
})();
