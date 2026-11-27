// Interaction + a11y QA for the portfolio page.
import puppeteer from 'puppeteer-core';

const URL = process.argv[2] ?? 'http://localhost:5173/';
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: true,
  args: ['--hide-scrollbars'],
});

const page = await browser.newPage();
const errors = [];
page.on('pageerror', e => errors.push(String(e)));
page.on('console', m => m.type() === 'error' && errors.push(m.text()));
await page.setViewport({width: 1440, height: 900});
await page.goto(`${URL}?mode=light`, {waitUntil: 'networkidle0'});
await page.evaluate(() => document.fonts.ready);

const read = () =>
  page.evaluate(() => ({
    htmlTheme: document.documentElement.dataset.theme,
    bg: getComputedStyle(document.documentElement).backgroundColor,
    accent: getComputedStyle(document.documentElement).getPropertyValue('--color-accent'),
    bodyFont: getComputedStyle(document.body).fontFamily,
    interLoaded: document.fonts.check('600 16px "Inter Tight"'),
    monoLoaded: document.fonts.check('400 13px "JetBrains Mono"'),
    headingTree: [...document.querySelectorAll('h1,h2,h3,h4')].map(
      h => `${h.tagName}:${h.textContent.trim().slice(0, 34)}`,
    ),
    cards: document.querySelectorAll('[class*="card"]').length,
    visibleCards: [...document.querySelectorAll('h3')].length,
  }));

console.log('initial', JSON.stringify(await read(), null, 1));

// theme toggle
const buttons = await page.$$('button');
const toggle = (
  await page.$$eval('button[aria-label]', els =>
    els.map((e, i) => ({i, label: e.getAttribute('aria-label')})),
  )
).find(b => /mode/i.test(b.label));
if (toggle) {
  await page.evaluate(i => document.querySelectorAll('button[aria-label]')[i].click(), toggle.i);
  await new Promise(r => setTimeout(r, 400));
}
console.log('after toggle', JSON.stringify(await read(), null, 1));

// filter tabs
const tabTexts = await page.$$eval('[role="tab"]', els => els.map(e => e.textContent.trim()));
console.log('tabs', tabTexts);
if (tabTexts.length) {
  const idx = tabTexts.findIndex(t => /Options/.test(t));
  await page.evaluate(i => document.querySelectorAll('[role="tab"]')[i].click(), idx);
  await new Promise(r => setTimeout(r, 300));
  const cards = await page.$$eval('h3', els => els.map(e => e.textContent.trim()));
  console.log('after Options filter, project cards:', cards);
}

// nav scroll
await page.evaluate(() => [...document.querySelectorAll('button')].find(b => b.textContent.trim() === 'Work')?.click());
await new Promise(r => setTimeout(r, 1200));
console.log('scrollY after nav Work:', await page.evaluate(() => Math.round(window.scrollY)));

// mobile drawer
await page.setViewport({width: 390, height: 844});
await page.reload({waitUntil: 'networkidle0'});
await new Promise(r => setTimeout(r, 400));
const menuBtn = await page.$('button[aria-label="Open navigation"]');
if (menuBtn) {
  await menuBtn.click();
  await new Promise(r => setTimeout(r, 600));
}
console.log(
  'mobile drawer open:',
  await page.evaluate(() => {
    const d = document.querySelector('dialog');
    return d ? {open: d.open, text: d.textContent.slice(0, 60)} : null;
  }),
);
await page.screenshot({path: 'D:/temp/qa/mobile-drawer.png'});

console.log('errors', errors);
await browser.close();
