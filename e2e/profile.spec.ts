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

test('should prevent saving a profile with an invalid email address', async ({ page }) => {
  await page.goto('/profile');

  await page.getByRole('textbox', { name: 'Correo electrónico' }).fill('correo-no-valido');

  await expect(page.getByRole('button', { name: 'Guardar cambios' })).toBeDisabled();
});
