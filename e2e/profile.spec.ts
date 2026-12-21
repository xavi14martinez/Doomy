import { expect, test } from './fixtures/test-fixtures';

test('should persist profile changes after reloading the page', async ({ page }) => {
  await page.goto('/profile');

  const firstNameInput = page.getByRole('textbox', {
    name: 'Nombre',
    exact: true,
  });

  await firstNameInput.fill('Carlos');

  await page.getByRole('button', { name: 'Guardar cambios' }).click();

  await expect(page.getByText('Tus datos se han guardado correctamente.')).toBeVisible();

  await page.reload();

  await expect(firstNameInput).toHaveValue('Carlos');
});
