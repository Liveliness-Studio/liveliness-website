import { chromium } from 'playwright-core';

const base = process.argv[2] || 'http://127.0.0.1:4173';
const outDir = 'shots';

const browser = await chromium.launch({
  executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  args: ['--disable-gpu', '--no-proxy-server'],
});

const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
await page.goto(base + '/', { waitUntil: 'domcontentloaded', timeout: 60000 });
await page.waitForTimeout(4000);

const team = page.locator('#team');
await team.scrollIntoViewIfNeeded();
await page.waitForTimeout(2500);
try {
  await page.waitForFunction(
    () => [...document.querySelectorAll('.team-avatar')].every((img) => img.complete && img.naturalWidth > 0),
    { timeout: 30000 }
  );
} catch (e) {
  console.log('WARN: avatars not fully loaded, continuing');
}
const box = await team.boundingBox();
await page.screenshot({ path: `${outDir}/team-desktop.png`, clip: box, timeout: 60000 });

// card hover state
const card = page.locator('.team-card').first();
await card.hover();
await page.waitForTimeout(600);
await page.screenshot({ path: `${outDir}/team-hover.png`, clip: box, timeout: 60000 });

// mobile
const m = await browser.newPage({ viewport: { width: 390, height: 844 } });
await m.goto(base + '/', { waitUntil: 'domcontentloaded', timeout: 60000 });
await m.waitForTimeout(3500);
const mteam = m.locator('#team');
await mteam.scrollIntoViewIfNeeded();
await m.waitForTimeout(1500);
const mbox = await mteam.boundingBox();
await m.screenshot({ path: `${outDir}/team-mobile.png`, clip: { x: 0, y: Math.max(0, mbox.y - 20), width: mbox.width, height: Math.min(mbox.height + 40, 800) }, timeout: 60000 });

const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
console.log('TEAM_OK, cards=' + (await page.locator('.team-card').count()));
console.log('errors=' + errors.length);
await browser.close();
