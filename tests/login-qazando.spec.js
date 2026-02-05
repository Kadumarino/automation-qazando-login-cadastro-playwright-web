import { test, expect } from "@playwright/test";

test("Login com sucesso", async ({ page }) => {
  await page.goto("https://www.automationpratice.com.br/login");
  await page.locator('#user').fill('carlos@carlos.com');
  await page.locator('#password').fill('123456');
  await page.getByRole('checkbox', { name: 'Lembrar de mim' }).check();
  await page.getByRole('button', { name: 'login' }).click();
  await expect(page.getByRole('heading', { name: 'Login realizado' })).toBeVisible();
});

test("Login com senha vazia exibe erro", async ({ page }) => {
  await page.goto("https://www.automationpratice.com.br/login");
  await page.locator("#user").fill("carlos@carlos.com");
  await page.getByRole("button", { name: "login" }).click();
  await expect(page.getByText('Senha inválida.')).toBeVisible();
});

test("Login com senha menor que 6 digitos", async ({ page }) => {
  await page.goto("https://www.automationpratice.com.br/login");
  await page.locator("#user").fill("carlos@carlos.com");
  await page.locator('#password').fill('1122');
  await page.getByRole("button", { name: "login" }).click();
  await expect(page.getByText('Senha inválida.')).toBeVisible();
});

test("Login com campos vazios exibe validação obrigatória", async ({ page }) => {
  await page.goto("https://www.automationpratice.com.br/login");
  await page.getByRole("button", { name: "login" }).click();
  await expect(page.getByText('E-mail inválido.')).toBeVisible();

});

test("Login com email em formato inválido exibe validação de formato", async ({ page }) => {
  await page.goto("https://www.automationpratice.com.br/login");
  await page.locator('#user').fill('carloscarlos.com');
  await page.locator('#password').fill('123456');
  await page.getByRole('button', { name: 'login' }).click();
  await expect(page.getByText('E-mail inválido.')).toBeVisible();
});
