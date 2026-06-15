import { test, expect } from '@playwright/test';

test.describe('Login Page UI E2E', () => {
  // Navigate to the root before each test
  test.beforeEach(async ({ page }) => {
   // await page.goto('http://localhost:5173');
   await page.goto('/');
  });

  // 1. Page loads correctly
  test('Page loads correctly', async ({ page }) => {
    await expect(page.locator('input[name="email"], input[placeholder="Email"]')).toBeVisible();
    await expect(page.locator('input[name="password"], input[placeholder="Password"]')).toBeVisible();
    await expect(page.getByRole('button', { name: /login|sign in/i })).toBeVisible();
  });

  // 2. Successful login
  test('Successful login', async ({ page }) => {
    await page.fill('input[name="email"]', 'test@example.com');
    await page.fill('input[name="password"]', 'password123');
    await page.click('button:has-text("Login")');
    await expect(page).toHaveURL(/.*\/dashboard/);
  });

  // 3. Failed login — wrong password
  test('Failed login — wrong password', async ({ page }) => {
    await page.fill('input[name="email"]', 'test@example.com');
    await page.fill('input[name="password"]', 'wrongpassword');
    await page.click('button:has-text("Login")');
    const errorMessage = page.locator(':text-is("Invalid credentials"), :text-is("incorrect")');
    await expect(errorMessage).toBeVisible();
  });

  // 4. Empty form submission
  test('Empty form submission', async ({ page }) => {
    await page.click('button:has-text("Login")');
    // Ensure we are still on the root page and haven't navigated
    await expect(page).not.toHaveURL(/.*\/dashboard/);
  });

  // 5. Loading state
  test('Loading state', async ({ page }) => {
    await page.fill('input[name="email"]', 'test@example.com');
    await page.fill('input[name="password"]', 'password123');
    
    // Trigger click and immediately check for disabled state
    const loginButton = page.getByRole('button', { name: /login|sign in/i });
    await loginButton.click();
    
    // Assert button is disabled or loading is visible
    await expect(loginButton).toBeDisabled();
  });
});