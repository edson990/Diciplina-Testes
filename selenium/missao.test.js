// Sua missão: automatize as operações do README, uma por vez, e rode a cada passo.
import { beforeEach, afterEach, test } from "node:test";
import assert from "node:assert/strict";
import { writeFile } from "node:fs/promises";
import { Key, until, By } from "selenium-webdriver";
import { abrirNavegador } from "./navegador.js";

const NOME = "Seu Nome";
const DIGITO = 0;                     // último dígito da sua matrícula
const CONCLUIR = DIGITO % 5;          // posição da tarefa a concluir (a primeira é 0)
const EXCLUIR = (DIGITO + 1) % 5;     // posição da tarefa a excluir

let driver;
beforeEach(async () => { driver = await abrirNavegador(); });
afterEach(async () => { await driver?.quit(); });

// Espera a lista ter n tarefas e devolve os elementos
async function esperarItens(n) {
  await driver.wait(async () => (await driver.findElements(By.css(".todo-list li"))).length === n, 10000);
  return driver.findElements(By.css(".todo-list li"));
}

test("minha missão", async () => {
  await driver.get("https://demo.playwright.dev/todomvc/");

  // Operação 1: adicione 5 tarefas (a primeira com o seu NOME)

  // Operação 2: verifique que há 5 tarefas e o texto "5 items left" (By.css(".todo-count"))

  // Operação 3: conclua a tarefa CONCLUIR
  // Dica: itens[CONCLUIR].findElement(By.css(".toggle")) e depois click()

  // Operação 4: clique em Completed (By.linkText) e verifique que só ela aparece

  // Operação 5: volte para All e exclua a tarefa EXCLUIR
  // Dica: driver.actions().move({ origin: item }).perform() faz o botão .destroy aparecer

  // Operação 6: edite a última tarefa da lista (duplo clique no label, novo texto, Enter)
  // Dica: driver.actions().doubleClick(label).perform(); o campo é ".edit". Para
  // apagar o texto antigo, envie várias vezes Key.BACK_SPACE

  // Operação 7: recarregue a página e verifique que tudo continua lá
  // Dica: driver.navigate().refresh()

  // Operação 8: tire a captura de tela
  // Dica: writeFile("evidencia.png", await driver.takeScreenshot(), "base64")
});
