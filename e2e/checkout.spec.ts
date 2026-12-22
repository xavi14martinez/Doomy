import { expect, test } from './fixtures/test-fixtures';

test('should prevent checkout when required address fields are empty', async ({ page }) => {
  await page.goto('/catalog');
  await page.locator('.product-card').first().click();

  await page.getByRole('button', { name: 'Añadir al carrito' }).click();
  await page.getByRole('link', { name: 'Ver carrito' }).click();
  await page.getByRole('link', { name: 'Finalizar compra' }).click();

  await expect(page.getByRole('heading', { name: 'Finalizar compra' })).toBeVisible();

  await page.getByLabel('Nombre completo').clear();
  await page.getByRole('textbox', { name: 'Dirección', exact: true }).clear();

  await expect(page.getByRole('button', { name: 'Confirmar pedido' })).toBeDisabled();
});

test('should reject an invalid postal code', async ({ page }) => {
  await page.goto('/catalog');
  await page.locator('.product-card').first().click();

  await page.getByRole('button', { name: 'Añadir al carrito' }).click();
  await page.getByRole('link', { name: 'Ver carrito' }).click();
  await page.getByRole('link', { name: 'Finalizar compra' }).click();

  const postalCodeInput = page.getByRole('textbox', { name: 'Código postal' });
  const confirmButton = page.getByRole('button', { name: 'Confirmar pedido' });

  await postalCodeInput.fill('1234');

  await expect(confirmButton).toBeDisabled();

  await postalCodeInput.fill('08013');

  await expect(confirmButton).toBeEnabled();
});

test('should complete checkout using the saved demo address', async ({ page }) => {
  await page.goto('/catalog');
  await page.locator('.product-card').first().click();

  await page.getByRole('button', { name: 'Añadir al carrito' }).click();
  await page.getByRole('link', { name: 'Ver carrito' }).click();
  await page.getByRole('link', { name: 'Finalizar compra' }).click();

  await expect(page.getByLabel('Nombre completo')).toHaveValue('Lucas Fernández Vidal');
  await expect(page.getByLabel('Ciudad')).toHaveValue('Barcelona');

  await page.getByRole('button', { name: 'Confirmar pedido' }).click();

  await expect(page.getByRole('heading', { name: '¡Gracias por tu pedido!' })).toBeVisible();
  await expect(page.getByText(/DMY-/)).toBeVisible();

  await page.goto('/cart');

  await expect(page.getByText('Tu carrito está vacío')).toBeVisible();
});

test('should not create duplicate orders when checkout is submitted twice quickly', async ({
  page,
}) => {
  await page.goto('/catalog');
  await page.locator('.product-card').first().click();

  await page.getByRole('button', { name: 'Añadir al carrito' }).click();
  await page.getByRole('link', { name: 'Ver carrito' }).click();
  await page.getByRole('link', { name: 'Finalizar compra' }).click();

  const confirmButton = page.getByRole('button', { name: 'Confirmar pedido' });

  await confirmButton.evaluate((button: HTMLButtonElement) => {
    button.click();
    button.click();
  });

  await expect(page.getByRole('heading', { name: '¡Gracias por tu pedido!' })).toBeVisible();

  const savedOrders = await page.evaluate(() => {
    return JSON.parse(localStorage.getItem('doomy-orders') ?? '[]');
  });

  expect(savedOrders).toHaveLength(1);
});
