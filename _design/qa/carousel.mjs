// Carousel QA: screenshot the reviews section, exercise prev/next, measure scroll.
import puppeteer from 'puppeteer-core';

const URL = process.argv[2] ?? 'http://127.0.0.1:8099/';
const b = await puppeteer.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
  args: ['--hide-scrollbars'],
});

for (const [name, w, h] of [
  ['desktop', 1440, 900],
  ['mobile', 390, 844],
]) {
  const pg = await b.newPage();
  const errors = [];
  pg.on('pageerror', e => errors.push(String(e)));
  pg.on('console', m => m.type() === 'error' && errors.push(m.text()));
  await pg.setViewport({width: w, height: h});
  await pg.goto(`${URL}?mode=light`, {waitUntil: 'networkidle0'});
  await pg.evaluate(() => document.fonts.ready);

  const info = await pg.evaluate(() => {
    const region = document.querySelector('[aria-label="Client recommendations"]');
    if (!region) return {found: false};
    const scroller = [...region.querySelectorAll('*')].find(
      el => el.scrollWidth > el.clientWidth + 4,
    );
    return {
      found: true,
      scrollWidth: scroller?.scrollWidth ?? null,
      clientWidth: scroller?.clientWidth ?? null,
      scrollLeft: scroller?.scrollLeft ?? null,
      cards: region.querySelectorAll('blockquote').length,
      buttons: [...region.querySelectorAll('button')].map(
        x => x.getAttribute('aria-label') ?? x.textContent.trim(),
      ),
      text: region.textContent.slice(0, 120),
    };
  });
  console.log(name, JSON.stringify(info));

  await pg.evaluate(() => {
    const h = [...document.querySelectorAll('h2')].find(x =>
      /in their own words/i.test(x.textContent),
    );
    h?.scrollIntoView({block: 'center'});
  });
  await new Promise(r => setTimeout(r, 400));
  await pg.screenshot({path: `D:/temp/qa/reviews-${name}.png`});

  // click next
  const clicked = await pg.evaluate(() => {
    const region = document.querySelector('[aria-label="Client recommendations"]');
    const btns = [...region.querySelectorAll('button')];
    const nextBtn = btns.find(x => /next/i.test(x.getAttribute('aria-label') ?? '')) ?? btns[btns.length - 1];
    if (!nextBtn) return 'none';
    nextBtn.click();
    return nextBtn.getAttribute('aria-label') ?? nextBtn.textContent;
  });
  console.log(name, 'clicked:', clicked);
  await new Promise(r => setTimeout(r, 700));
  const after = await pg.evaluate(() => {
    const region = document.querySelector('[aria-label="Client recommendations"]');
    const scroller = [...region.querySelectorAll('*')].find(
      el => el.scrollWidth > el.clientWidth + 4,
    );
    return scroller ? scroller.scrollLeft : null;
  });
  console.log(name, 'scrollLeft after next:', after, 'errors', errors.slice(0, 2));
  await pg.close();
}

await b.close();
