const {expect} = require('@playwright/test');

const abrirSite2 = async (page) => {
    await page.goto('/login');
}

const digitarEmail2 = async (page, email) => {
 await page.locator('#user').fill('carlos@carlos.com');

}

const digitarSenha2 = async (page, senha) => {
 await page.locator('#password').fill('123456');
}

const clicarLogin2 = async (page) => {
 await page.getByRole('button', { name: 'login' }).click();

}

const validarLoginComSucesso2 = async (page) => {
 await expect(page.getByRole('heading', { name: 'Login realizado' })).toBeVisible();

}

const loginComSucesso2 = async (page) => {
    await abrirSite2(page);
    await digitarEmail2(page);
    await digitarSenha2(page);
    await clicarLogin2(page);
    await validarLoginComSucesso2(page);
}

module.exports = {
    abrirSite2,
    digitarEmail2,
    digitarSenha2,
    clicarLogin2,
    validarLoginComSucesso2,
    loginComSucesso2
};