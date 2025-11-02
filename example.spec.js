import { test, expect } from '@playwright/test';

test('testing loging in correct way', async ({ page }) => {
  await page.goto('https://practicetestautomation.com/practice-test-login/');
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('student');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('Password123');
  await page.getByRole('button', { name: 'Submit' }).click();
  await expect(page).toHaveURL("https://practicetestautomation.com/logged-in-successfully/");
  await page.getByText('Logged In Successfully');
  await page.getByRole('link', { name: 'Log out' }).click();
  await expect(page).toHaveURL("https://practicetestautomation.com/practice-test-login/");
});
test('testing incorrect username', async ({ page }) => {
  await page.goto('https://practicetestautomation.com/practice-test-login/');
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('incorrectUser');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('Password123');
  await page.getByRole('button', { name: 'Submit' }).click();
  await expect(page.locator('div#error.show')).toContainText('Your username is invalid!');

});
test('testing incorrect password', async ({ page }) => {
  await page.goto('https://practicetestautomation.com/practice-test-login/');
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('student');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('incorrectpassword');
  await page.getByRole('button', { name: 'Submit' }).click();
  await expect(page.locator('div#error.show')).toContainText('Your password is invalid!');

});