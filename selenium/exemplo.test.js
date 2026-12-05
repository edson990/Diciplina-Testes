// Exemplo pronto: abre o site, adiciona uma tarefa e verifica.
import { beforeEach, afterEach, test } from "node:test";
import { Key, until, By } from "selenium-webdriver";
import { abrirNavegador } from "./navegador.js";

let driver;
beforeEach(async () => { driver = await abrirNavegador(); });
afterEach(async () => { await driver?.quit(); });

test("adiciona uma tarefa", async () => {
  await driver.get("https://demo.playwright.dev/todomvc/");

  const campo = await driver.wait(until.elementLocated(By.css(".new-todo")), 10000);
  await campo.sendKeys("Estudar testes", Key.ENTER);

  const item = await driver.wait(until.elementLocated(By.css(".todo-list li")), 10000);
  await driver.wait(until.elementTextIs(item, "Estudar testes"), 10000);
});
