import {test, expect} from "@playwright/test";

const {abrirSite2, digitarEmail2, digitarSenha2, clicarLogin2, validarLoginComSucesso2, loginComSucesso2} = require('./page-login2');

test('Cenario 1 - Login2', async ({page}) => {
    await abrirSite2(page);
    await digitarEmail2(page);
    await digitarSenha2(page);
    await clicarLogin2(page);
    await validarLoginComSucesso2(page);
});

test('Cenario 2 - Login2', async ({page}) => {
    await loginComSucesso2(page);
});