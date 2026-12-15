import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';

const BASE = process.env.SITE_URL || 'http://127.0.0.1:4173';
const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const OUT = path.resolve('shots');
fs.mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch({
  executablePath: EDGE,
  headless: true,
  args: ['--disable-gpu', '--autoplay-policy=no-user-gesture-required', '--hide-scrollbars'],
});

const issues = [];
const results = {};

function watch(page, tag) {
  page.on('console', (msg) => {
    if (msg.type() === 'error') issues.push(`[console:${tag}] ${msg.text().slice(0, 220)}`);
  });
  page.on('pageerror', (err) => issues.push(`[pageerror:${tag}] ${err.message.slice(0, 220)}`));
  page.on('requestfailed', (req) => {
    if (!req.url().endsWith('.webm')) {
      issues.push(`[requestfailed:${tag}] ${req.url().slice(-90)} ${req.failure()?.errorText || ''}`);
    }
  });
}

async function waitReady(page) {
  await page.waitForFunction(() => document.body.classList.contains('ls-ready'), null, { timeout: 8000 }).catch(() => {});
  await page
    .waitForFunction(
      () => {
        const v = document.querySelector('.hero-video');
        return !v || (v.classList.contains('is-ready') && v.readyState >= 2);
      },
      null,
      { timeout: 9000 },
    )
    .catch(() => {});
  await page.waitForTimeout(1200);
}

async function autoScroll(page) {
  await page.evaluate(async () => {
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    const h = document.documentElement.scrollHeight;
    for (let y = 0; y < h; y += 460) {
      window.scrollTo(0, y);
      await sleep(80);
    }
    window.scrollTo(0, document.documentElement.scrollHeight);
    await sleep(400);
    window.scrollTo(0, 0);
    await sleep(300);
  });
}

async function metrics(page) {
  return page.evaluate(() => {
    const v = document.querySelector('.hero-video');
    const reveals = [...document.querySelectorAll('[data-reveal]')];
    const over = [...document.querySelectorAll('body *')]
      .filter((el) => {
        const r = el.getBoundingClientRect();
        if (r.width === 0 || r.height === 0) return false;
        const cs = getComputedStyle(el);
        if (cs.position === 'fixed' || cs.visibility === 'hidden') return false;
        if (el.closest('.ticker, .demo-diff, .core-ring, .hero-core, .swiper, [aria-hidden="true"]')) return false;
        return r.right > window.innerWidth + 2 || r.left < -2;
      })
      .slice(0, 8)
      .map((el) => `${el.tagName.toLowerCase()}.${String(el.className).split(' ').slice(0, 2).join('.')}`);
    return {
      innerWidth: window.innerWidth,
      scrollWidth: document.documentElement.scrollWidth,
      scrollHeight: document.documentElement.scrollHeight,
      hiddenReveals: reveals.filter((el) => !el.classList.contains('is-visible')).length,
      totalReveals: reveals.length,
      over,
      video: v
        ? {
            duration: Number.isFinite(v.duration) ? Math.round(v.duration * 10) / 10 : null,
            w: v.videoWidth,
            h: v.videoHeight,
            paused: v.paused,
            ready: v.readyState,
            t: Math.round(v.currentTime * 10) / 10,
            cls: v.className,
          }
        : null,
    };
  });
}

async function scrollToSel(page, sel, offset = 0) {
  await page.evaluate(
    ([s, o]) => {
      const el = document.querySelector(s);
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY + o;
      window.scrollTo({ top, behavior: 'instant' });
    },
    [sel, offset],
  );
  await page.waitForTimeout(450);
}

/* ------------------------------ HOME · desktop ------------------------------ */
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  watch(page, 'home-desktop');
  await page.goto(`${BASE}/`, { waitUntil: 'domcontentloaded' });
  await waitReady(page);
  await page.waitForTimeout(900);
  await page.screenshot({ path: path.join(OUT, 'home-hero-desktop.png') });

  // solid-header scrolled state
  await scrollToSel(page, '#studio', -20);
  await page.screenshot({ path: path.join(OUT, 'home-scrolled-header.png') });

  await autoScroll(page);
  results.homeDesktop = await metrics(page);

  await page.addStyleTag({ content: '.site-header{display:none!important}' });
  for (const [name, sel] of [
    ['studio', '#studio'],
    ['flagship', '#sprightwork'],
    ['index', '#index'],
    ['principles', '#principles'],
    ['contact', '#contact'],
    ['footer', 'footer.site-footer'],
  ]) {
    await page.locator(sel).scrollIntoViewIfNeeded();
    await page.waitForTimeout(350);
    await page.locator(sel).screenshot({ path: path.join(OUT, `home-${name}-desktop.png`) });
  }
  await ctx.close();
}

/* ---------------------------- SPRIGHTWORK · desktop --------------------------- */
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  watch(page, 'product-desktop');
  await page.goto(`${BASE}/sprightwork.html`, { waitUntil: 'domcontentloaded' });
  await waitReady(page);
  await page.waitForTimeout(900);
  await page.screenshot({ path: path.join(OUT, 'product-hero-desktop.png') });

  await scrollToSel(page, '#why', -20);
  await page.screenshot({ path: path.join(OUT, 'product-scrolled-header.png') });

  await autoScroll(page);
  results.productDesktop = await metrics(page);

  await page.addStyleTag({ content: '.site-header{display:none!important}' });

  for (const [name, sel] of [
    ['why', '#why'],
    ['capabilities', '#capabilities'],
    ['loop', '#loop'],
    ['access', '#access'],
    ['footer', 'footer.site-footer'],
  ]) {
    await page.locator(sel).scrollIntoViewIfNeeded();
    await page.waitForTimeout(350);
    await page.locator(sel).screenshot({ path: path.join(OUT, `product-${name}-desktop.png`) });
  }

  // --- Interactive live demo ---
  const demoLog = [];
  await page.locator('#workspace').scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await page.locator('#workspace').screenshot({ path: path.join(OUT, 'product-workspace-idle-desktop.png') });

  // Scenario 1: run, mid-flight, complete
  await page.locator('.demo-run').click();
  await page.waitForTimeout(1400);
  demoLog.push('running status=' + (await page.locator('.demo-status').innerText()).replace(/\s+/g, ' '));
  await page.locator('.demo-window').screenshot({ path: path.join(OUT, 'product-demo-running.png') });
  await page.waitForSelector('.demo-status[data-status="done"]', { timeout: 14000 });
  await page.waitForTimeout(900);
  demoLog.push('weekly result=' + (await page.locator('.demo-result h4').innerText()));
  await page.locator('#workspace').screenshot({ path: path.join(OUT, 'product-workspace-done-desktop.png') });

  // Scenario 2: research table
  await page.locator('.demo-task').nth(1).click();
  await page.waitForTimeout(250);
  await page.locator('.demo-run').click();
  await page.waitForSelector('.demo-status[data-status="done"]', { timeout: 14000 });
  await page.waitForTimeout(700);
  demoLog.push('research table rows=' + (await page.locator('.demo-table tbody tr').count()) + ' title=' + (await page.locator('.demo-result h4').innerText()));
  await page.locator('.demo-window').screenshot({ path: path.join(OUT, 'product-demo-table.png') });

  // Scenario 3: bugfix diff
  await page.locator('.demo-task').nth(2).click();
  await page.locator('.demo-run').click();
  await page.waitForSelector('.demo-status[data-status="done"]', { timeout: 14000 });
  await page.waitForTimeout(700);
  demoLog.push('bugfix diff lines=' + (await page.locator('.demo-diff-line').count()) + ' tests=' + (await page.locator('.demo-tests li').count()));
  await page.locator('.demo-window').screenshot({ path: path.join(OUT, 'product-demo-diff.png') });

  // Scenario 4: digest
  await page.locator('.demo-task').nth(3).click();
  await page.locator('.demo-run').click();
  await page.waitForSelector('.demo-status[data-status="done"]', { timeout: 14000 });
  await page.waitForTimeout(700);
  demoLog.push('digest items=' + (await page.locator('.demo-digest li').count()) + ' title=' + (await page.locator('.demo-result h4').innerText()));
  await page.locator('.demo-window').screenshot({ path: path.join(OUT, 'product-demo-digest.png') });

  // Stop flow
  await page.locator('.demo-task').nth(0).click();
  await page.locator('.demo-run').click();
  await page.waitForTimeout(1300);
  await page.locator('.demo-stop').click();
  await page.waitForTimeout(300);
  const stoppedStatus = await page.locator('.demo-status').getAttribute('data-status');
  const stoppedText = (await page.locator('.demo-stopped').innerText()).replace(/\s+/g, ' ');
  let stayedStopped = true;
  await page.waitForTimeout(2200);
  if ((await page.locator('.demo-status').getAttribute('data-status')) !== 'stopped') stayedStopped = false;
  demoLog.push(`stop status=${stoppedStatus} stayed=${stayedStopped} text=${stoppedText}`);

  results.demo = demoLog;
  await ctx.close();
}

/* -------------------------- Responsive overflow probes ------------------------- */
for (const [w, h] of [
  [1920, 1080],
  [1280, 800],
  [1024, 768],
  [768, 1024],
  [390, 844],
  [360, 760],
]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  watch(page, `probe-${w}`);
  for (const [key, url] of [
    ['home', `${BASE}/`],
    ['product', `${BASE}/sprightwork.html`],
  ]) {
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await waitReady(page);
    await autoScroll(page);
    const m = await metrics(page);
    results[`probe-${key}-${w}`] = {
      sw: m.scrollWidth,
      iw: m.innerWidth,
      overflow: m.scrollWidth > m.innerWidth + 1,
      over: m.over,
      hiddenReveals: m.hiddenReveals,
    };
  }
  await ctx.close();
}

/* ------------------------------- Mobile visual QA ------------------------------ */
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  const page = await ctx.newPage();
  watch(page, 'mobile');
  await page.goto(`${BASE}/`, { waitUntil: 'domcontentloaded' });
  await waitReady(page);
  await page.waitForTimeout(600);
  await page.screenshot({ path: path.join(OUT, 'm-home-hero.png') });

  // Mobile menu
  await page.locator('.menu-toggle').click();
  await page.waitForTimeout(650);
  await page.screenshot({ path: path.join(OUT, 'm-home-menu.png') });
  const expanded = await page.locator('.menu-toggle').getAttribute('aria-expanded');
  results.mobileMenu = { expanded };
  await page.locator('#mobile-menu .mobile-link').first().click();
  await page.waitForTimeout(600);
  results.mobileMenu.closed = (await page.locator('.menu-toggle').getAttribute('aria-expanded')) === 'false';

  await autoScroll(page);
  results.homeMobile = await metrics(page);
  await page.addStyleTag({ content: '.site-header{display:none!important}' });

  await scrollToSel(page, '#studio');
  await page.screenshot({ path: path.join(OUT, 'm-home-studio-top.png') });
  await page.locator('.plates').scrollIntoViewIfNeeded();
  await page.waitForTimeout(350);
  await page.locator('.plates').screenshot({ path: path.join(OUT, 'm-home-plates.png') });
  await scrollToSel(page, '#sprightwork');
  await page.screenshot({ path: path.join(OUT, 'm-home-flagship-top.png') });
  await page.locator('.preview-wrap').scrollIntoViewIfNeeded();
  await page.waitForTimeout(350);
  await page.locator('.preview-wrap').screenshot({ path: path.join(OUT, 'm-home-preview.png') });
  await page.locator('.index-list').scrollIntoViewIfNeeded();
  await page.waitForTimeout(350);
  await page.locator('.index-list').screenshot({ path: path.join(OUT, 'm-home-index.png') });
  await page.locator('#contact').scrollIntoViewIfNeeded();
  await page.waitForTimeout(350);
  await page.locator('#contact').screenshot({ path: path.join(OUT, 'm-home-contact.png') });

  // Product mobile
  await page.goto(`${BASE}/sprightwork.html`, { waitUntil: 'domcontentloaded' });
  await waitReady(page);
  await page.waitForTimeout(600);
  await page.screenshot({ path: path.join(OUT, 'm-product-hero.png') });
  await autoScroll(page);
  results.productMobile = await metrics(page);
  await page.addStyleTag({ content: '.site-header{display:none!important}' });
  await scrollToSel(page, '#why');
  await page.screenshot({ path: path.join(OUT, 'm-product-why-top.png') });
  await scrollToSel(page, '#workspace');
  await page.waitForTimeout(350);
  await page.screenshot({ path: path.join(OUT, 'm-product-workspace-idle.png') });
  await page.locator('.demo-run').click();
  await page.waitForSelector('.demo-status[data-status="done"]', { timeout: 14000 });
  await page.waitForTimeout(900);
  await page.screenshot({ path: path.join(OUT, 'm-product-workspace-done.png') });
  results.mobileDemo = await page.evaluate(() => {
    const log = document.querySelector('.demo-log');
    const win = document.querySelector('.demo-window');
    const res = document.querySelector('.demo-result');
    return {
      logClientH: log.clientHeight,
      logScrollH: log.scrollHeight,
      logScrollTop: log.scrollTop,
      winW: win.getBoundingClientRect().width,
      winH: win.getBoundingClientRect().height,
      resTop: res ? Math.round(res.getBoundingClientRect().top - log.getBoundingClientRect().top) : null,
    };
  });
  await scrollToSel(page, '#capabilities');
  await page.screenshot({ path: path.join(OUT, 'm-product-caps-top.png') });
  await scrollToSel(page, '#access');
  await page.screenshot({ path: path.join(OUT, 'm-product-access-top.png') });
  await ctx.close();
}

await browser.close();

console.log(JSON.stringify({ results, issues }, null, 2));
fs.writeFileSync(path.join(OUT, 'report.json'), JSON.stringify({ results, issues }, null, 2));
