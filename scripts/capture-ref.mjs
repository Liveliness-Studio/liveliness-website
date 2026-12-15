import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';

const edge = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const outDir = path.join(os.tmpdir(), 'refshots');
fs.mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch({ executablePath: edge, headless: true, args: ['--disable-gpu'] });

async function shot(name, url, opts = {}) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
  try {
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 });
    await page.waitForTimeout(opts.wait ?? 4500);
    await page.screenshot({ path: path.join(outDir, `${name}.png`) });
    if (opts.full) {
      const h = await page.evaluate(() => document.documentElement.scrollHeight);
      const total = Math.min(h, 9000);
      await page.setViewportSize({ width: 1440, height: total });
      await page.waitForTimeout(1200);
      await page.screenshot({ path: path.join(outDir, `${name}-full.png`) });
    }
    const info = await page.evaluate(() => {
      const nav = [...document.querySelectorAll('header a, nav a')].slice(0, 20).map(a => a.textContent.trim().replace(/\s+/g, ' ')).filter(Boolean);
      const cs = getComputedStyle(document.body);
      return { nav, bodyBg: cs.backgroundColor, bodyColor: cs.color, bodyFont: cs.fontFamily.slice(0, 80), h: document.documentElement.scrollHeight };
    });
    console.log(name, JSON.stringify(info));
  } catch (e) {
    console.log(name, 'ERR', e.message.slice(0, 200));
  }
  await page.close();
}

await shot('corona', 'https://corona.studio/', { wait: 5000, full: true });
await shot('dream', 'https://dream-pep.cn/', { wait: 5000, full: true });

// video preview frame
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.setContent(`<body style="margin:0;background:#000"><video id="v" src="file:///E:/5294c11cb3ed6be81d6f855f42b0bfb8.webm" muted autoplay loop playsinline style="width:100vw;height:100vh;object-fit:cover"></video></body>`);
await page.waitForTimeout(3500);
const vinfo = await page.evaluate(() => { const v = document.getElementById('v'); return { duration: v.duration, w: v.videoWidth, h: v.videoHeight, ready: v.readyState, t: v.currentTime }; });
console.log('video', JSON.stringify(vinfo));
await page.screenshot({ path: path.join(outDir, 'video-frame.png') });
await browser.close();
