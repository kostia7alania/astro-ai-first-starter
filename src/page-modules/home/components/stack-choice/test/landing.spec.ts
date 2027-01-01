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
  await expect(page.getByRole('heading', { level: 1 })).toContainText(
    'Less JavaScript.',
  );
  await expect(
    page.getByRole('link', { name: /Use this template/ }),
  ).toHaveAttribute('href', /github\.com/);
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
