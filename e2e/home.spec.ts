import { expect, test } from './fixtures/test-fixtures';

test('should display the Doomy landing page', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { name: /Las cosas que te gustan/ })).toBeVisible();

  await expect(page.locator('.home__primary-button')).toBeVisible();
  await expect(page.locator('.home__primary-button')).toHaveAttribute('href', '/catalog');
});
