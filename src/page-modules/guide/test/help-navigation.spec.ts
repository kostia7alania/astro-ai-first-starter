import { expect, test } from '@playwright/test';

test('help center links three static pages with current topic and direct reload', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./guide/');
  const nav = page.getByRole('navigation', { name: 'Help topics' });
  await expect(
    nav.getByRole('link', { name: 'Getting started' }),
  ).toHaveAttribute('aria-current', 'page');
  await nav.getByRole('link', { name: 'Design and interaction' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Make interaction earn its place.',
  );
  await expect(
    nav.getByRole('link', { name: 'Design and interaction' }),
  ).toHaveAttribute('aria-current', 'page');
  await nav.getByRole('link', { name: 'Quality and release' }).click();
  await page.reload();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Ship proof, not promises.',
  );
  await page.setViewportSize({ width: 320, height: 812 });
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(320);
  await expect(
    nav.getByRole('link', { name: 'Quality and release' }),
  ).toHaveAttribute('aria-current', 'page');
});
