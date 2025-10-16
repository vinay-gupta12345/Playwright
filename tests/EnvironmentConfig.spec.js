const testData = [
  { baseUrl: process.env.BASE_URL, user: process.env.LOGIN_USER, pass: process.env.LOGIN_PASS, project: 'BAPS - Samarpan' },
  { baseUrl: process.env.BASE_URL, user: 'anotherUser', pass: 'anotherPass', project: 'Another Project' }
];

for (const data of testData) {
  test(`Login and fill timesheet for ${data.user}`, async ({ page }) => {
    await page.goto(data.baseUrl, { waitUntil: 'domcontentloaded' });

    await page.getByRole('link', { name: /Others/i }).click();
    await page.getByRole('textbox', { name: /Username/i }).fill(data.user);
    await page.getByRole('textbox', { name: /Password/i }).fill(data.pass);
    await page.getByRole('button', { name: /Login/i }).click();

    await page.waitForLoadState('networkidle');

    const projectOps = page.locator('text=PROJECT OPERATIONS');
    await expect(projectOps).toBeVisible({ timeout: 20000 });
    await projectOps.click();

    await page.getByRole('link', { name: /Resource Time Sheet/i }).click();
    await page.locator('span:has-text("Select Project")').click();
    await page.getByRole('option', { name: data.project }).click();
    await page.getByRole('button', { name: 'Search' }).click();

    // Continue same timesheet flow...
  });
}
