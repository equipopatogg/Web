import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

async function expectNoSeriousAccessibilityViolations(page) {
  const results = await new AxeBuilder({ page }).analyze();
  const blocking = results.violations.filter(({ impact }) => impact === 'serious' || impact === 'critical');
  expect(blocking, JSON.stringify(blocking, null, 2)).toEqual([]);
}

test('la landing presenta el producto, la tienda y el flujo principal', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Tus retos entre amigos');
  await expect(page.locator('a.play-link')).toHaveAttribute('href', /play\.google\.com\/store\/apps\/details/);
  await page.getByRole('button', { name: 'Ver cómo funciona' }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await expect(page.getByText('Primero, las reglas.')).toBeVisible();
  await page.waitForTimeout(700);
  await expectNoSeriousAccessibilityViolations(page);
});

test('el consentimiento bloquea Analytics hasta que la persona decide', async ({ page }) => {
  const analyticsRequests = [];
  page.on('request', (request) => {
    if (request.url().includes('googletagmanager.com')) analyticsRequests.push(request.url());
  });
  await page.goto('/');
  await expect(page.getByLabel('Consentimiento de analítica')).toBeVisible();
  expect(analyticsRequests).toHaveLength(0);
  await page.getByRole('button', { name: 'No gracias' }).click();
  await expect(page.getByLabel('Consentimiento de analítica')).toBeHidden();
  expect(await page.evaluate(() => localStorage.getItem('pactogg-analytics-consent'))).toBe('rejected');
});

test('el aviso de privacidad contiene eliminación de cuenta y proveedores', async ({ page }) => {
  await page.goto('/privacidad');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Aviso de privacidad');
  await expect(page.locator('#eliminar-cuenta')).toBeVisible();
  await expect(page.getByText(/Application Insights/).first()).toBeVisible();
  await expectNoSeriousAccessibilityViolations(page);
});

test('la verificación elimina el token de la URL y maneja el éxito sin cookies', async ({ page }) => {
  await page.route('**/api/v1/auth/verify-email', async (route) => {
    const request = route.request();
    expect(request.method()).toBe('POST');
    expect(request.postDataJSON()).toEqual({ token: 'synthetic-code' });
    expect(request.headers().authorization).toBeUndefined();
    await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ data: { email_verified: true } }) });
  });
  await page.goto('/verificar-correo?token=synthetic-code');
  await expect(page).toHaveURL(/\/verificar-correo$/);
  await page.getByRole('button', { name: 'Verificar correo' }).click();
  await expect(page.getByRole('heading', { name: 'Correo verificado' })).toBeVisible();
  await expectNoSeriousAccessibilityViolations(page);
});

test('ninguna vista principal genera desplazamiento horizontal', async ({ page }) => {
  for (const path of ['/', '/privacidad', '/verificar-correo']) {
    await page.goto(path);
    const dimensions = await page.evaluate(() => ({ width: document.documentElement.scrollWidth, viewport: document.documentElement.clientWidth }));
    expect(dimensions.width).toBeLessThanOrEqual(dimensions.viewport + 1);
  }
});
