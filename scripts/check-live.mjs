import { chromium } from 'playwright-core';

const url = process.argv[2] || 'https://liveliness-studio.github.io/';
const browser = await chromium.launch({ channel: 'msedge', headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
const errors = [];
page.on('console', (m) => {
  if (m.type() === 'error') errors.push(m.text().slice(0, 200));
});
page.on('pageerror', (e) => errors.push(`PAGEERROR: ${e.message?.slice(0, 300)}`));
await page.goto(url, { waitUntil: 'load', timeout: 60000 });
await page.waitForTimeout(9000);
const info = await page.evaluate(() => ({
  title: document.title,
  rootChildren: document.getElementById('root')?.children.length ?? 0,
  bodyText: document.body.innerText.slice(0, 120).replace(/\s+/g, ' '),
  scrollW: document.documentElement.scrollWidth,
}));
console.log(JSON.stringify({ info, errors }, null, 2));
await page.screenshot({ path: 'shots/live-home.png' });
await browser.close();
