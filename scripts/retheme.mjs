// One-shot retheme: warm amber/gold -> deep-space navy + aurora cyan
import { readFileSync, writeFileSync } from 'node:fs';
import { globSync } from 'node:fs';

const files = [
  'src/styles/base.css',
  'src/styles/home.css',
  'src/styles/product.css',
  'src/styles/agent-window.css',
  'src/components/StudioPlates.jsx',
  'src/components/Brand.jsx',
  'src/components/Header.jsx',
  'src/components/Footer.jsx',
  'src/components/Preloader.jsx',
  'src/components/Ticker.jsx',
  'src/components/AgentWindowPreview.jsx',
  'src/components/ProductHeroVisual.jsx',
  'src/components/AgentDemo.jsx',
  'src/pages/Home.jsx',
  'src/pages/Sprightwork.jsx',
  'index.html',
  'sprightwork.html',
];

const MAP = [
  // warm whites -> cool whites
  ['#fff8ea', '#f2f7ff'],
  ['#fff6e6', '#eef4ff'],
  ['#fff4e0', '#e7f2ff'],
  ['#ffefd4', '#dcedff'],
  ['#ffe9c4', '#cfeaff'],
  ['#ffe9b8', '#c6e6ff'],
  ['#ffcf7a', '#8fd9ff'],
  ['#ffd58a', '#95ddff'],
  ['#fff0c8', '#d6efff'],
  ['#f6efe1', '#eef2fb'],
  // ambers -> cyans
  ['#ffc44f', '#82e2ff'],
  ['#ffc85a', '#9be9ff'],
  ['#ffc247', '#7eddff'],
  ['#ffb21a', '#5cd6ff'],
  ['#ef8422', '#3f9fe0'],
  ['#e29600', '#2f9cd4'],
  ['#e0a45b', '#6aa8d8'],
  ['#c56a1c', '#3f7fc0'],
  ['#8a4b20', '#2c5c8f'],
  ['#8f3613', '#1f4e7e'],
  ['#a8531b', '#3d55c8'],
  ['#25150d', '#0d1c30'],
  ['#1a110b', '#0b1424'],
  ['#9a5220', '#2f5f9e'],
  ['#43210e', '#14294a'],
  // warm inks -> navy
  ['#17130e', '#131a28'],
  ['#160d08', '#0a0f1c'],
  ['#1b1610', '#0f1522'],
  ['#13100c', '#0a0f1a'],
  ['#0b0907', '#060a13'],
  ['#0b0806', '#060a12'],
  ['#0a0806', '#060a12'],
  ['#090705', '#05080f'],
  ['#080605', '#05070e'],
  ['#070605', '#04070d'],
  ['#060504', '#04070c'],
  ['#050403', '#030509'],
  ['#241c13', '#131b2a'],
  ['#4b3d2a', '#2c3550'],
  // warm papers -> cool paper
  ['#ebe2d0', '#e2e8f4'],
  ['#ebe4d5', '#e5e9f2'],
  ['#f3eee2', '#eef1f7'],
  ['#f8f5ed', '#f4f6fa'],
  ['#211c15', '#181e2a'],
  ['#655c4e', '#5b6373'],
  // rgba forms
  ['rgba(255, 178, 26,', 'rgba(92, 214, 255,'],
  ['rgba(255,178,26,', 'rgba(92,214,255,'],
  ['rgba(255, 246, 230,', 'rgba(226, 240, 255,'],
  ['rgba(255,246,230,', 'rgba(226,240,255,'],
  ['rgba(255, 240, 215,', 'rgba(226, 240, 255,'],
  ['rgba(255, 150, 40,', 'rgba(96, 170, 255,'],
  ['rgba(255, 170, 40,', 'rgba(110, 180, 255,'],
  ['rgba(255, 140, 30,', 'rgba(90, 160, 255,'],
  ['rgba(181, 90, 30,', 'rgba(84, 118, 226,'],
  ['rgba(11, 9, 7,', 'rgba(6, 10, 19,'],
  ['rgba(33, 28, 21,', 'rgba(24, 30, 42,'],
  ['rgba(255, 244, 224,', 'rgba(214, 234, 255,'],
  ['rgba(255, 220, 160,', 'rgba(160, 210, 255,'],
  ['rgba(255, 236, 200,', 'rgba(214, 238, 255,'],
];

let total = 0;
for (const f of files) {
  let src;
  try {
    src = readFileSync(f, 'utf8');
  } catch {
    console.log('skip (missing):', f);
    continue;
  }
  let out = src;
  let n = 0;
  for (const [from, to] of MAP) {
    const re = new RegExp(from.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
    out = out.replace(re, () => {
      n += 1;
      return to;
    });
  }
  if (n) {
    writeFileSync(f, out);
    total += n;
    console.log(`${f}: ${n} replacements`);
  }
}
console.log('TOTAL:', total);
