import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';

const url = 'http://127.0.0.1:4199/Portfolio-Evolution/';
const server = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--host', '127.0.0.1', '--port', '4199', '--strictPort'], { stdio: 'inherit' });
let browser;
try {
  for (let attempt = 0; ; attempt++) {
    const ready = await fetch(url).then(result => result.ok, () => false);
    if (ready) break;
    assert(attempt < 40 && server.exitCode === null, 'Portfolio preview failed to start');
    await new Promise(resolve => setTimeout(resolve, 250));
  }
  browser = await chromium.launch(process.env.BROWSER_CHANNEL ? { channel: process.env.BROWSER_CHANNEL } : {});
  for (const width of [320, 375, 425, 768, 1024, 1440, 1920]) {
    const context = await browser.newContext({ viewport: { width, height: 1000 }, reducedMotion: 'reduce' });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(url);
    await page.locator('#home h1').waitFor();
    assert.equal(await page.locator('h1').count(), 1);
    for (const link of await page.locator('header a[href^="#"]').all()) {
      const target = await link.getAttribute('href');
      assert.equal(await page.locator(target).count(), 1, 'Broken header link ' + target);
    }
    assert.equal(await page.locator('a[href="mailto:brajesh31.dev@gmail.com"]').count(), 1);
    assert.equal(await page.locator('#projects a').count(), 9);
    assert.match(await page.locator('#home').innerText(), /Brajesh Kumar/);
    const sections = await page.locator('main > section').all();
    assert.equal(sections.length, 6);
    for (const section of sections) {
      await section.scrollIntoViewIfNeeded();
      await page.waitForTimeout(130);
    }
    for (const image of await page.locator('main img').all()) {
      await image.scrollIntoViewIfNeeded();
      await image.evaluate(node => node.decode());
    }
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width, 'Horizontal overflow at ' + width);
    await page.getByRole('button', { name: 'Get In Touch' }).click();
    await page.getByRole('textbox', { name: 'Your name' }).fill('Portfolio validation');
    await page.getByRole('textbox', { name: 'Your email' }).fill('test@example.com');
    await page.getByRole('textbox', { name: 'Project message' }).fill('A & B');
    assert.equal(await page.getByRole('button', { name: 'Open email draft' }).count(), 1);
    if (width === 375 || width === 1440) {
      const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
      assert.deepEqual(violations.map(item => ({ id: item.id, nodes: item.nodes.map(node => node.target) })), []);
    }
    await page.getByRole('button', { name: 'Close project form' }).click();
    await page.getByRole('button', { name: 'Get In Touch' }).waitFor();
    assert.deepEqual(errors, []);
    console.log('Browser checks passed at ' + width + 'px');
    await context.close();
  }
  const motionContext = await browser.newContext({ viewport: { width: 375, height: 800 }, reducedMotion: 'no-preference' });
  try {
    const page = await motionContext.newPage();
    await page.goto(url);
    await page.locator('#home h1').waitFor();
    const cards = page.locator('#projects [style*="opacity"]');
    assert.equal(await cards.count(), 4);
    assert.equal(await cards.first().evaluate(node => getComputedStyle(node).opacity), '0');
    await cards.first().scrollIntoViewIfNeeded();
    await page.waitForFunction(() => {
      const cards = document.querySelectorAll('#projects [style*="opacity"]');
      return cards.length === 4 && Array.from(cards).every(node => getComputedStyle(node).opacity === '1');
    });
    await page.getByRole('button', { name: 'Get In Touch' }).click();
    await page.getByRole('textbox', { name: 'Your name' }).waitFor();
    assert.equal(await page.getByRole('button', { name: 'Get In Touch' }).count(), 0);
    await page.getByRole('button', { name: 'Close project form' }).click();
    await page.getByRole('button', { name: 'Get In Touch' }).waitFor();
    assert.equal(await page.getByRole('textbox', { name: 'Your name' }).count(), 0);
    console.log('Standard-motion scroll reveals and contact transitions passed');
  } finally {
    await motionContext.close();
  }
} finally {
  await browser?.close();
  server.kill();
}


