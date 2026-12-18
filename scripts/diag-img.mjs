import { chromium } from 'playwright-core';

const browser = await chromium.launch({
  executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  args: ['--disable-gpu', '--no-proxy-server'],
});

const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
page.on('requestfailed', (r) => {
  if (r.url().includes('.jpg') || r.url().includes('.webm')) {
    console.log('FAILED:', r.url().slice(-60), '|', r.failure()?.errorText);
  }
});
page.on('response', (r) => {
  if (r.url().includes('.jpg')) console.log('RESP:', r.status(), r.url().slice(-50));
});
page.on('pageerror', (e) => console.log('PAGEERR:', String(e).slice(0, 120)));

await page.goto('https://liveliness-studio.us.ci/', { waitUntil: 'domcontentloaded', timeout: 60000 });
await page.waitForTimeout(4000);
await page.locator('#team').scrollIntoViewIfNeeded();
await page.waitForTimeout(15000);
const imgs = await page.evaluate(() =>
  [...document.querySelectorAll('.team-avatar')].map((i) => ({
    src: i.currentSrc.slice(-40),
    complete: i.complete,
    nw: i.naturalWidth,
  }))
);
console.log(JSON.stringify(imgs));
await browser.close();
