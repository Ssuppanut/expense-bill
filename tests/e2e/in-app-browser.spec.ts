import { expect, test } from '@playwright/test';

const FB_UA =
  'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148 [FBAN/FBIOS;FBAV/430.0]';

test.use({
  locale: 'en-US',
  storageState: { cookies: [], origins: [] },
});

test.describe('Facebook in-app browser', () => {
  test.use({ userAgent: FB_UA });

  test('shows a dismissible banner on the welcome screen and in the app', async ({ page }) => {
    await page.goto('/');
    const banner = page.getByTestId('in-app-banner');
    await expect(banner).toBeVisible();
    await expect(banner).toContainText('Safari');

    await banner.getByRole('button', { name: 'Dismiss' }).click();
    await expect(banner).toHaveCount(0);

    await page.getByTestId('welcome-device').click();
    await expect(page.getByTestId('welcome-device')).toHaveCount(0);
    await expect(banner).toHaveCount(0);
  });

  test('shows the banner in the main layout too', async ({ page }) => {
    await page.goto('/');
    await page.getByTestId('welcome-device').click();
    await expect(page.getByTestId('in-app-banner')).toBeVisible();
  });
});

test('a normal browser sees no banner', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByTestId('welcome-device')).toBeVisible();
  await expect(page.getByTestId('in-app-banner')).toHaveCount(0);
});
