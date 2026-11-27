// QA harness: screenshots + computed-style probes for the portfolio page.
// Usage: node qa/shoot.mjs [url]
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';

const URL = process.argv[2] ?? 'http://localhost:5173/';
const OUT = 'D:/temp/qa';
fs.mkdirSync(OUT, {recursive: true});

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: true,
  args: ['--hide-scrollbars', '--force-device-scale-factor=1'],
});

const reports = [];

for (const mode of ['light', 'dark']) {
  for (const [name, width, height] of [
    ['desktop', 1440, 900],
    ['mobile', 390, 844],
  ]) {
    const page = await browser.newPage();
    const errors = [];
    page.on('console', m => {
      if (m.type() === 'error') errors.push(m.text());
    });
    page.on('pageerror', e => errors.push(String(e)));
    await page.setViewport({width, height, deviceScaleFactor: 1});
    await page.goto(`${URL}?mode=${mode}`, {waitUntil: 'networkidle0'});
    await page.evaluate(() => document.fonts.ready);
    await new Promise(r => setTimeout(r, 600));

    await page.screenshot({
      path: `${OUT}/${mode}-${name}.png`,
      fullPage: true,
    });

    const probe = await page.evaluate(() => {
      const pick = (el, props) => {
        if (!el) return null;
        const cs = getComputedStyle(el);
        const out = {};
        for (const p of props) out[p] = cs[p];
        return out;
      };
      const q = sel => document.querySelector(sel);
      const all = sel => [...document.querySelectorAll(sel)];

      const sections = all('main, section, [data-qa]');
      const scrollW = document.documentElement.scrollWidth;
      const innerW = window.innerWidth;

      return {
        title: document.title,
        scrollW,
        innerW,
        overflowX: scrollW - innerW,
        docHeight: document.documentElement.scrollHeight,
        h1: pick(q('h1'), ['fontSize', 'fontWeight', 'lineHeight', 'fontFamily', 'letterSpacing', 'color']),
        h2: pick(q('h2'), ['fontSize', 'fontWeight', 'lineHeight', 'fontFamily', 'color']),
        h3: pick(q('h3'), ['fontSize', 'fontWeight', 'lineHeight']),
        body: pick(q('p, [class*="text"]'), ['fontSize', 'lineHeight', 'color']),
        bodyBg: getComputedStyle(document.body).backgroundColor,
        rootBg: getComputedStyle(document.documentElement).backgroundColor,
        eyebrow: pick(q('h2')?.previousElementSibling, ['fontSize', 'color', 'letterSpacing']),
        navH: q('nav')?.getBoundingClientRect().height ?? null,
        headingSizes: all('h1,h2,h3').map(el => ({
          tag: el.tagName,
          text: el.textContent.slice(0, 42),
          size: getComputedStyle(el).fontSize,
          color: getComputedStyle(el).color,
        })),
        sectionTops: all('h2').map(el => ({
          text: el.textContent.slice(0, 30),
          top: Math.round(el.getBoundingClientRect().top + window.scrollY),
        })),
        accents: all('a,button').slice(0, 6).map(el => ({
          text: el.textContent.trim().slice(0, 24),
          bg: getComputedStyle(el).backgroundColor,
          color: getComputedStyle(el).color,
        })),
      };
    });

    reports.push({mode, name, errors, probe});
    await page.close();
  }
}

await browser.close();
fs.writeFileSync(`${OUT}/report.json`, JSON.stringify(reports, null, 2));
console.log(JSON.stringify(reports, null, 2));
