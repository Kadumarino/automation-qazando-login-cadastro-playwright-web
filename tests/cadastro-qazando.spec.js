import { test, expect } from '@playwright/test';

test("Cadastro com sucesso", async ({ page }) => {
  await page.goto("/register");
  await page.locator('#user').fill('Carlos Eduardo Marino Junior');
  await page.locator('#email').fill('carlos@carlos.com');
  await page.locator('#password').fill('123456');
  await page.getByRole('button', { name: 'Cadastrar' }).click();
  await expect(page.getByRole('heading', { name: 'Cadastro realizado' })).toBeVisible();
  await page.locator('.swal2-confirm.swal2-styled',{name: 'OK'}).click();

});

test('Cadastro com email vazio', async ({ page }) => {
  await page.goto("/register");
  await page.locator('#user').fill('Carlos Eduardo Marino Junior');
  await page.locator('#password').fill('123456');
  await page.getByRole('button', { name: 'Cadastrar' }).click();
  await expect(page.getByText('O campo e-mail deve ser prenchido corretamente')).toBeVisible();

});

test("Cadastro com senha vazia", async ({ page }) => {
  await page.goto("/register");
  await page.locator('#user').fill('Carlos Eduardo Marino Junior');
  await page.locator('#email').fill('carlos@carlos.com');
  await page.getByRole('button', { name: 'Cadastrar' }).click();
  await expect(page.getByText('O campo senha deve ter pelo menos 6 dígitos')).toBeVisible();

});

test("Cadastro com nome vazio", async ({ page }) => {
  await page.goto("/register");
  await page.locator('#email').fill('carlos@carlos.com');
  await page.locator('#password').fill('123456');
  await page.getByRole('button', { name: 'Cadastrar' }).click();
  await expect(page.getByText('O campo nome deve ser prenchido')).toBeVisible();

});
