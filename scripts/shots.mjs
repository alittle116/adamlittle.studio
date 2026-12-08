// Takes desktop and phone screenshots of key pages for review (used by the build check).
import { chromium } from 'playwright';
import { mkdirSync, writeFileSync } from 'node:fs';

const base = 'http://localhost:4321';
const pages = [
  '/', '/about', '/teaching', '/design-consulting', '/lab',
  '/teaching/generative-design', '/teaching/video-prototyping',
  '/design-consulting/mobile-money', '/design-consulting/civic-design',
  '/design-consulting/grid-alternatives', '/design-consulting/renewable-energy',
  '/lab/garden-planner', '/lab/cue-my-picnic', '/404',
];
const sizes = [
  { name: 'desktop', width: 1440, height: 900, scale: 1 },
  { name: 'mobile', width: 390, height: 844, scale: 1 },
];
mkdirSync('shots', { recursive: true });
const browser = await chromium.launch();
const report = [];
for (const size of sizes) {
  const ctx = await browser.newContext({ viewport: { width: size.width, height: size.height }, deviceScaleFactor: size.scale, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(`${page.url()}: ${e.message}`));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(`${page.url()}: ${m.text()}`); });
  for (const p of pages) {
    const res = await page.goto(base + p, { waitUntil: 'networkidle' });
    const name = (p === '/' ? 'home' : p.slice(1).replace(/\//g, '_')) + `.${size.name}.jpg`;
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    await page.screenshot({ path: `shots/${name}`, fullPage: true, type: 'jpeg', quality: 70 });
    report.push(`${size.name} ${p} status=${res?.status()} horizontalOverflow=${overflow}`);
  }
  if (size.name === 'mobile') {
    await page.goto(base + '/about', { waitUntil: 'networkidle' });
    await page.click('[data-menu-open]');
    await page.screenshot({ path: 'shots/menu-open.mobile.jpg', type: 'jpeg', quality: 70 });
  }
  report.push(...errors.map((e) => `ERROR ${e}`));
  await ctx.close();
}
await browser.close();
writeFileSync('shots/report.txt', report.join('\n') + '\n');
console.log(report.join('\n'));
