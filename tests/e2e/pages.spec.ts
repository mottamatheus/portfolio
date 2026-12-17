import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

// Islands load on view (client:visible); wait until React has taken over before interacting.
async function demoReady(page: import('@playwright/test').Page) {
  const demo = page.getByRole('region', { name: 'Interactive demo' });
  await demo.scrollIntoViewIfNeeded();
  await expect(page.locator('astro-island')).not.toHaveAttribute('ssr', '');
  return demo;
}

const cases = ['aura-onboarding', 'aura-analytics', 'globo-cms', 'agi-design-system'];
const pages = ['/', ...cases.map((c) => `/work/${c}/`)];

for (const path of pages) {
  test(`${path} has no serious accessibility violations`, async ({ page }) => {
    await page.goto(path);
    const { violations } = await new AxeBuilder({ page }).analyze();
    const bad = violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
    expect(bad.map((v) => `${v.id}: ${v.help}`)).toEqual([]);
  });
}

test('each home card opens its case study', async ({ page }) => {
  for (const slug of cases) {
    await page.goto('/');
    await page.locator(`main a[href="/work/${slug}/"]`).first().click();
    await expect(page).toHaveURL(new RegExp(`/work/${slug}/$`));
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  }
});

test('onboarding demo follows the state machine', async ({ page }) => {
  await page.goto('/work/aura-onboarding/');
  const demo = await demoReady(page);
  for (let i = 0; i < 3; i++) await demo.getByRole('button', { name: 'Continue' }).click();
  await demo.getByRole('button', { name: 'Pay' }).click();
  await expect(demo.getByRole('button', { name: 'Back' })).toHaveCount(0);
  await demo.getByRole('button', { name: 'Simulate: card declined' }).click();
  await expect(demo).toContainText('Card declined');
  await demo.getByRole('button', { name: 'Try another card' }).click();
  await demo.getByRole('button', { name: 'Pay' }).click();
  await demo.getByRole('button', { name: 'Simulate: payment succeeds' }).click();
  await expect(demo).toContainText("You're live");
});

test('funnel demo reports conversion for the chosen stage', async ({ page }) => {
  await page.goto('/work/aura-analytics/');
  const demo = await demoReady(page);
  await demo.getByRole('button', { name: /^Sales/ }).click();
  await expect(demo).toContainText('Sales: 2,200');
  await expect(demo).toContainText('55% of calls');
});
