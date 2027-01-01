import { gzipSync } from 'node:zlib';
import { expect, test } from '@playwright/test';

test('static landing is meaningful with JavaScript disabled', async ({
  browser,
  baseURL,
}) => {
  if (!baseURL) throw new Error('Missing test base URL');
  const context = await browser.newContext({
    javaScriptEnabled: false,
    baseURL,
  });
  const page = await context.newPage();
  await page.goto('./');
  await expect(page.locator('html')).toHaveClass('dark');
  await expect(page.locator('astro-island')).toHaveCount(0);
  expect(
    await page
      .locator('html')
      .evaluate((el) => getComputedStyle(el).colorScheme),
  ).toBe('dark');
  await expect(page.getByRole('heading', { level: 1 })).toContainText(
    'Less JavaScript.',
  );
  const cta = page.getByRole('link', { name: /Use this template/ });
  await expect(cta).toHaveAttribute('href', /github\.com/);
  await expect(cta).toHaveCSS('background-color', 'rgb(112, 228, 174)');
  await expect(cta).toHaveCSS('color', 'rgb(16, 40, 34)');
  await page.getByRole('link', { name: 'Read the guide' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'From intent to evidence.',
  );
  await page.reload();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'From intent to evidence.',
  );
  await context.close();
});

test('decision demo and mobile layout', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('./');
  await expect(page.locator('#pick-result')).toHaveText('Astro');
  await page.getByRole('radio', { name: /App-first/ }).check();
  await expect(page.locator('#pick-result')).toHaveText('Vue + Vite');
  await page.getByRole('radio', { name: /Mixed/ }).check();
  await expect(page.locator('#pick-result')).toHaveText('Astro + Vue');
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(390);
  expect(errors).toEqual([]);
});

test('content-first network budget does not load a Vue runtime', async ({
  page,
}) => {
  const assetReads: Array<Promise<number>> = [];
  const scripts: string[] = [];
  page.on('response', (response) => {
    const type = response.request().resourceType();
    if (type === 'script') scripts.push(response.url());
    if (['document', 'stylesheet', 'script'].includes(type)) {
      assetReads.push(response.body().then((body) => gzipSync(body).length));
    }
  });
  await page.goto('./');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('astro-island')).toHaveCount(0);
  expect(scripts).toEqual([]);
  const total = (await Promise.all(assetReads)).reduce((sum, n) => sum + n, 0);
  expect(total).toBeLessThan(25 * 1024);
});
