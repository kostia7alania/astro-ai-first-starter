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
    'From a prompt',
  );
  const cta = page.getByRole('link', { name: /Use this template/ });
  await expect(cta).toHaveAttribute('href', /github\.com/);
  await expect(cta).toHaveCSS('background-color', 'rgb(112, 228, 174)');
  await expect(cta).toHaveCSS('color', 'rgb(16, 40, 34)');
  await page.getByRole('link', { name: 'Explore the help center' }).click();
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

test('progressive motion respects reduced-motion and history navigation', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('./');
  await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'auto');
  await expect(page.locator('header')).toHaveCSS('position', 'sticky');
  await page.evaluate(() => window.scrollTo({ top: 600, behavior: 'instant' }));
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(600);
  const link = await page
    .getByRole('link', { name: 'Guide', exact: true })
    .boundingBox();
  if (!link) throw new Error('Missing sticky navigation link');
  await page.mouse.click(link.x + link.width / 2, link.y + link.height / 2);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'From intent to evidence.',
  );
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  await page.goBack();
  await expect(page.getByRole('heading', { level: 1 })).toContainText(
    'From a prompt',
  );
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(600);
});

test('keyboard skip and 320px reflow', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 812 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('./');
  await page.keyboard.press('Tab');
  await expect(
    page.getByRole('link', { name: 'Skip to content' }),
  ).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(320);
});

test('native cross-document transition is opt-in and respects reduced motion', async ({
  page,
}) => {
  for (const motion of ['no-preference', 'reduce'] as const) {
    await page.emulateMedia({ reducedMotion: motion });
    await page.goto('./');
    await page.evaluate(() => {
      addEventListener(
        'pageswap',
        (event) => {
          sessionStorage.setItem(
            'motion-probe',
            String('viewTransition' in event && !!event.viewTransition),
          );
        },
        { once: true },
      );
    });
    await page.getByRole('link', { name: 'Guide', exact: true }).click();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'From intent to evidence.',
    );
    expect(
      await page.evaluate(() => sessionStorage.getItem('motion-probe')),
    ).toBe(String(motion === 'no-preference'));
  }
});

test('build metadata and bundled icons do not need any external HTTP requests', async ({
  page,
  baseURL,
}) => {
  if (!baseURL) throw new Error('Missing base URL');
  const origin = new URL(baseURL).origin;
  const external: string[] = [];
  const errors: string[] = [];
  page.on('request', (request) => {
    const url = new URL(request.url());
    if (['http:', 'https:'].includes(url.protocol) && url.origin !== origin)
      external.push(url.href);
  });
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('./');
  await expect(page.locator('footer .build-badge')).toHaveCount(1);
  if (process.env.BUILD_DATE) {
    await expect(page.locator('time')).toHaveAttribute(
      'datetime',
      process.env.BUILD_DATE,
    );
  } else {
    await expect(page.locator('.build-badge summary')).toContainText(
      'Local build',
    );
  }
  await page.getByRole('radio', { name: /Mixed/ }).check();
  await page.waitForLoadState('networkidle');
  expect(errors).toEqual([]);
  expect(external).toEqual([]);
});
