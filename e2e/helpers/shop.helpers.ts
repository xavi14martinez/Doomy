import type { Page } from '@playwright/test';

/**
 * Adds the first mocked product to the shopping cart.
 */
export async function addFirstProductToCart(page: Page): Promise<void> {
  await page.goto('/catalog');
  await page.locator('.product-card').first().click();
  await page.getByRole('button', { name: 'Añadir al carrito' }).click();
  await page.getByRole('link', { name: 'Ver carrito' }).click();
}

/**
 * Completes the demo checkout using the default demo profile.
 */
export async function completeDemoPurchase(page: Page): Promise<void> {
  await addFirstProductToCart(page);

  await page.getByRole('link', { name: 'Finalizar compra' }).click();

  await page.getByRole('button', { name: 'Confirmar pedido' }).click();
}
