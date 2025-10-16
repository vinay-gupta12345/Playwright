import { test, expect } from '@playwright/test';

test('Login and fill timesheet', async ({ page }) => {
  // Go to app
  await page.goto('https://rysunintranetrevampwebsitestage.rysun.in:9090/intranet');

  // Open login form
  await page.getByRole('link', { name: ' Others' }).click();

  // Wait for Username field
  const usernameField = page.getByRole('textbox', { name: 'Username' });
  await expect(usernameField).toBeVisible({ timeout: 10000 });

  // Login
  await usernameField.fill('amitpokar');
  await page.getByRole('textbox', { name: 'Password' }).fill('123456');
  await page.getByRole('button', { name: 'Login' }).click();

  // Wait for navigation
  await page.waitForLoadState('networkidle');

  // Debug: print page text after login
  console.log(await page.locator('body').innerText());

  // Verify Project Operations is visible (generic search)
  const projectOps = page.locator('text=PROJECT OPERATIONS');
  await expect(projectOps).toBeVisible({ timeout: 20000 });

  // Click on Project Operations
  await projectOps.click();

  // Continue flow
  await page.getByRole('link', { name: /Resource Time Sheet/i }).click();

  await page.locator('span:has-text("Select Project")').click();
  await page.getByRole('option', { name: 'BAPS - Samarpan' }).click();
  await page.getByRole('button', { name: 'Search' }).click();

  const row = page.getByRole('row', { name: /08-09-2025/ });
  await row.locator('span').click();
  await page.getByRole('option', { name: '12' }).click();
  await row.locator('textarea').fill('Hello I am doing some task');

  await page.getByRole('button', { name: 'Save' }).click();
});
