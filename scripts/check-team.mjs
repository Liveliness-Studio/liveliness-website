import { chromium } from 'playwright-core';

const base = process.argv[2] || 'http://127.0.0.1:4173';
const outDir = 'shots';

const browser = await chromium.launch({
  executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  args: ['--disable-gpu'],
});

const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
await page.goto(base + '/', { waitUntil: 'networkidle', timeout: 60000 });
await page.waitForTimeout(1800);

const team = page.locator('#team');
await team.scrollIntoViewIfNeeded();
await page.waitForTimeout(1200);
await team.screenshot({ path: `${outDir}/team-desktop.png` });

// card hover state
const card = page.locator('.team-card').first();
await card.hover();
await page.waitForTimeout(600);
await team.screenshot({ path: `${outDir}/team-hover.png` });

// mobile
const m = await browser.newPage({ viewport: { width: 390, height: 844 } });
await m.goto(base + '/', { waitUntil: 'networkidle', timeout: 60000 });
await m.waitForTimeout(1500);
const mteam = m.locator('#team');
await mteam.scrollIntoViewIfNeeded();
await m.waitForTimeout(1000);
await mteam.screenshot({ path: `${outDir}/team-mobile.png` });

const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
console.log('TEAM_OK, cards=' + (await page.locator('.team-card').count()));
console.log('errors=' + errors.length);
await browser.close();
