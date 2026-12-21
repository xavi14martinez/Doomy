import { expect, test } from './fixtures/test-fixtures';

test('should persist communication preferences after reloading settings', async ({ page }) => {
  await page.goto('/settings');

  const promotionalEmails = page.locator('#promotional-emails');

  await expect(promotionalEmails).not.toBeChecked();

  // Click the visible label because the native checkbox is visually hidden by the custom switch.
  await page.locator('label[for="promotional-emails"]').click();

  await expect(promotionalEmails).toBeChecked();

  await page.reload();

  await expect(page.locator('#promotional-emails')).toBeChecked();
});
