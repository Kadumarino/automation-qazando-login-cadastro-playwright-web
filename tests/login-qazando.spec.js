import { test, expect } from '@playwright/test';

test('Teste de login qazando', async ({ page }) => {
  await page.goto('https://www.automationpratice.com.br/register');
  await page.locator('#user').fill('Carlos Eduardo');
  await page.locator('#email').fill('carlos@carlos.com');
  await page.locator('#password').fill('123456');
  await page.getByRole('button', { name: 'Cadastrar' }).click();
  await expect(page.getByRole('heading', { name: 'Cadastro realizado!' })).toBeVisible();
}); 


// criar testes de login e cadastro para a aplicação automationpratice.com.br