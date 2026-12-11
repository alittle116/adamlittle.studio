// Takes desktop and phone screenshots of key pages for review (used by the build check).
import { chromium } from 'playwright';
import { mkdirSync, writeFileSync } from 'node:fs';

const base = 'http://localhost:4321';
const pages = [
  '/', '/about', '/teaching', '/design-consulting', '/lab',
  '/teaching/generative-design', '/teaching/video-prototyping',
  '/design-consulting/mobile-money', '/design-consulting/civic-design',
  '/design-consulting/clean-energy-access',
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
    // Scroll through the page so lazy-loaded images and embeds load before the screenshot.
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); }
      window.scrollTo(0, 0);
    });
    await page.waitForLoadState('networkidle').catch(() => {});
    await page.waitForTimeout(500);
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
// The About strip with motion on: two frames a few seconds apart should differ.
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(base + '/about', { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);
  const a = await page.$eval('.strip-track', (el) => getComputedStyle(el).transform);
  await page.waitForTimeout(3000);
  const b = await page.$eval('.strip-track', (el) => getComputedStyle(el).transform);
  await page.screenshot({ path: 'shots/about-moving.desktop.jpg', type: 'jpeg', quality: 70 });
  await page.mouse.move(720, 300);
  await page.waitForTimeout(1500);
  const c = await page.$eval('.strip-track', (el) => getComputedStyle(el).transform);
  await page.waitForTimeout(1000);
  const d = await page.$eval('.strip-track', (el) => getComputedStyle(el).transform);
  report.push(`strip moving: ${a !== b} (${a} -> ${b}); paused in middle: ${c === d}`);
  report.push(...errors.map((e) => `ERROR strip: ${e}`));
  await ctx.close();
}
// Slideshow: clicking next should move to slide 2 and update the figure number and caption.
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(base + '/teaching/generative-design', { waitUntil: 'networkidle' });
  const before = await page.$eval('[data-slideshow] .fignum', (el) => el.textContent);
  await page.click('[data-slideshow] [data-next]');
  await page.waitForTimeout(1200);
  const after = await page.$eval('[data-slideshow] .fignum', (el) => el.textContent);
  const cap = await page.$eval('[data-slideshow] .figtext', (el) => el.textContent);
  await page.screenshot({ path: 'shots/slideshow-next.desktop.jpg', type: 'jpeg', quality: 70 });
  report.push(`slideshow next: ${before} -> ${after} (${cap})`);
  await ctx.close();
}
// Lightbox: clicking a photo in a 3-photo plate opens it; next moves to photo 2.
for (const [vw, vh, tag] of [[1440, 900, 'desktop'], [390, 844, 'mobile']]) {
  const ctx = await browser.newContext({ viewport: { width: vw, height: vh } });
  const page = await ctx.newPage();
  await page.goto(base + '/design-consulting/civic-design', { waitUntil: 'networkidle' });
  const btn = page.locator('.plate-3 .plate-zoom').first();
  await btn.scrollIntoViewIfNeeded();
  await btn.click();
  await page.waitForTimeout(600);
  const open = await page.$eval('[data-lightbox]', (d) => d.open);
  await page.click('[data-lb-next]');
  await page.waitForTimeout(900);
  const count = await page.$eval('[data-lb-count]', (el) => el.textContent);
  await page.screenshot({ path: `shots/lightbox.${tag}.jpg`, type: 'jpeg', quality: 70 });
  await page.keyboard.press('Escape');
  await page.waitForTimeout(300);
  const closed = await page.$eval('[data-lightbox]', (d) => !d.open);
  // Reopen: the caption and controls must be visible again.
  await btn.click();
  await page.waitForTimeout(600);
  const reopenOpacity = await page.$eval('.lb-foot', (el) => getComputedStyle(el).opacity);
  await page.keyboard.press('Escape');
  await page.waitForTimeout(300);
  report.push(`lightbox ${tag} reopen: caption opacity ${reopenOpacity}`);
  report.push(`lightbox ${tag}: open ${open}, after next "${count}", closes on Escape ${closed}`);
  await ctx.close();
}
// Lightbox with a video: figure 6 on Generative Design, second item is a looping video.
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(base + '/teaching/generative-design', { waitUntil: 'networkidle' });
  const btn = page.locator('.plate-zoom:has(video[poster*="06b"])').first();
  await btn.scrollIntoViewIfNeeded();
  await btn.click();
  await page.waitForTimeout(1500);
  const info = await page.$eval('[data-lightbox]', (d) => {
    const v = d.querySelector('.lb-slide video');
    return { open: d.open, video: !!v, playing: v ? !v.paused : false, count: d.querySelector('[data-lb-count]').textContent };
  });
  await page.screenshot({ path: 'shots/lightbox-video.desktop.jpg', type: 'jpeg', quality: 70 });
  report.push(`lightbox video: ${JSON.stringify(info)}`);
  await ctx.close();
}
// Short screen recordings of the motion, for review (WebM files in the ci-screens branch).
{
  const { renameSync } = await import('node:fs');
  const rec = async (name, size, steps) => {
    const ctx = await browser.newContext({ viewport: size, recordVideo: { dir: 'shots/videos', size } });
    const page = await ctx.newPage();
    page.on('pageerror', (e) => report.push(`motion ${name} error: ${e.message}`));
    try { await steps(page); } catch (e) { report.push(`motion ${name} step failed: ${e.message.split('\n')[0]}`); }
    const v = page.video();
    await ctx.close();
    if (v) renameSync(await v.path(), `shots/motion-${name}.webm`);
  };
  await rec('desktop', { width: 1280, height: 800 }, async (page) => {
    await page.goto(base + '/', { waitUntil: 'networkidle' });
    const card = page.locator('.card').first();
    await card.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await card.hover();
    await page.waitForTimeout(700);
    await page.mouse.move(5, 5);
    await page.goto(base + '/design-consulting/civic-design', { waitUntil: 'networkidle' });
    await page.waitForTimeout(400);
    await page.hover('.back-link');
    await page.waitForTimeout(600);
    const z = page.locator('.plate-3 .plate-zoom').first();
    await z.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await z.click();
    await page.waitForTimeout(900);
    await page.click('[data-lb-next]');
    await page.waitForTimeout(900);
    await page.keyboard.press('Escape');
    await page.waitForTimeout(900);
    await page.goto(base + '/teaching/generative-design', { waitUntil: 'networkidle' });
    await page.waitForTimeout(400);
    await page.locator('[data-next]').first().click();
    await page.waitForTimeout(900);
    await page.locator('[data-next]').first().click();
    await page.waitForTimeout(900);
  });
  await rec('mobile', { width: 390, height: 844 }, async (page) => {
    await page.goto(base + '/', { waitUntil: 'networkidle' });
    await page.waitForTimeout(400);
    await page.click('[data-menu-open]');
    await page.waitForTimeout(800);
    await page.click('[data-menu-close]');
    await page.waitForTimeout(800);
  });
}
await browser.close();
writeFileSync('shots/report.txt', report.join('\n') + '\n');
console.log(report.join('\n'));
