import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('home renders every section from the mockup', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('feel human');
  await expect(page.getByRole('link', { name: 'Matheus Motta' })).toBeVisible();
  await expect(page.getByRole('img', { name: 'Matheus Motta' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Selected work' })).toBeVisible();
  await expect(page.locator('#work .card')).toHaveCount(3);
  await expect(page.getByRole('navigation', { name: 'Case studies' }).getByRole('link')).toHaveCount(4);
  await expect(page.getByRole('region', { name: 'By the numbers' })).toContainText('400+');
  await expect(page.getByRole('heading', { name: 'Experience' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'AI work' })).toBeVisible();
  await expect(page.locator('#ai h3')).toHaveCount(4);
  await expect(page.locator('#experience li')).toHaveCount(3);
  await expect(page.locator('#contact')).toContainText('Let’s talk');
});

test('nav anchors point at real sections', async ({ page }) => {
  await page.goto('/');
  for (const id of ['work', 'ai', 'experience', 'contact']) {
    await expect(page.locator(`#${id}`)).toHaveCount(1);
  }
});

test('ships no JavaScript beyond the analytics beacon', async ({ page }) => {
  await page.goto('/');
  const srcs = await page.$$eval('script[src]', (s) => s.map((x) => x.getAttribute('src')));
  expect(srcs.filter((s) => !s?.includes('/_vercel/insights'))).toEqual([]);
});

test('portrait is optimised (modern format, sized)', async ({ page }) => {
  await page.goto('/');
  const img = page.getByRole('img', { name: 'Matheus Motta' });
  await expect(img).toHaveAttribute('src', /\.(webp|avif)/);
  await expect(img).toHaveAttribute('width', /\d+/);
});

test('no page-level horizontal scroll', async ({ page }) => {
  await page.goto('/');
  const [sw, cw] = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
  expect(sw).toBeLessThanOrEqual(cw);
});

test('no serious accessibility violations', async ({ page }) => {
  await page.goto('/');
  const { violations } = await new AxeBuilder({ page }).analyze();
  const bad = violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
  expect(bad.map((v) => `${v.id}: ${v.help}`)).toEqual([]);
});

test('LinkedIn and the work are reachable above the fold on a laptop', async ({ page }) => {
  await page.setViewportSize({ width: 1536, height: 695 });
  await page.goto('/');
  const linkedin = page.getByRole('link', { name: /Message me on LinkedIn/ }).first();
  await expect(linkedin).toHaveAttribute('href', /linkedin\.com\/in\/motta-matheus/);
  await expect(linkedin).toBeInViewport();
  await expect(page.getByRole('link', { name: /See the work/ })).toBeInViewport();
  await expect(page.locator('a[href^="mailto:"]').first()).toBeAttached();
});

test('no dead in-page links', async ({ page }) => {
  await page.goto('/');
  const hrefs = await page.$$eval('a[href^="#"]', (as) => as.map((a) => a.getAttribute('href')));
  for (const internal of await page.$$eval('a[href^="/"]', (as) => [...new Set(as.map((a) => a.getAttribute('href')!))])) {
    const res = await page.request.get(internal.split('#')[0]);
    expect(res.status(), internal).toBe(200);
  }
  for (const h of hrefs) {
    if (h === '#pt') continue; // language switch, phase 5
    await expect(page.locator(h!)).toHaveCount(1);
  }
});
