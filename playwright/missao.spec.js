// Sua missão: automatize as operações do README, uma por vez, e rode a cada passo.
import { test, expect } from "@playwright/test";

const NOME = "Edson";
const DIGITO = 8;                     // último dígito da sua matrícula
const CONCLUIR = DIGITO % 5;          // posição da tarefa a concluir (a primeira é 0)
const EXCLUIR = (DIGITO + 1) % 5;     // posição da tarefa a excluir

test("minha missão", async ({ page }) => {
  await page.goto("https://demo.playwright.dev/todomvc/");
  const itens = page.getByTestId("todo-item");

  // Operação 1: adicione 5 tarefas (a primeira com o seu NOME)

  const campo = page.getByPlaceholder("What needs to be done?");

const tarefas = [
  NOME,
  "Estudar JavaScript",
  "Fazer atividade de QA",
  "Estudar Playwright",
  "Entregar atividade"
];

for (const tarefa of tarefas) {
  await campo.fill(tarefa);
  await campo.press("Enter");
}

  // Operação 2: verifique que há 5 tarefas e o texto "5 items left"

await expect(itens).toHaveCount(5);
await expect(page.getByText("5 items left")).toBeVisible();


  // Operação 3: conclua a tarefa CONCLUIR
  await itens.nth(CONCLUIR).getByRole("checkbox").check();
  // Dica: itens.nth(CONCLUIR).getByRole("checkbox").check()

  // Operação 4: clique em Completed e verifique que só ela aparece
await page.getByRole("link", { name: "Completed" }).click();
await expect(itens).toHaveCount(1);
await expect(itens.nth(0)).toContainText("Estudar Playwright");
  // Operação 5: volte para All e exclua a tarefa EXCLUIR
  await page.getByRole("link", { name: "All" }).click();

const tarefaExcluir = itens.nth(EXCLUIR);

await tarefaExcluir.hover();

await tarefaExcluir.getByRole("button", { name: "Delete" }).click();

await expect(itens).toHaveCount(4);
  // Dica: passe o mouse (hover) para o botão Delete aparecer

  // Operação 6: edite a última tarefa da lista (duplo clique, novo texto, Enter)
  const ultimaTarefa = itens.last();

await ultimaTarefa.dblclick();

const campoEdicao = ultimaTarefa.getByRole("textbox", { name: "Edit" });

await campoEdicao.fill("Estudar automação de testes");
await campoEdicao.press("Enter");

await expect(itens.last()).toContainText("Estudar automação de testes");
  // Dica: itens.last().getByRole("textbox", { name: "Edit" })

  // Operação 7: recarregue a página e verifique que tudo continua lá
await page.reload();

await expect(itens.first()).toBeVisible();

await page.getByRole("link", { name: "All" }).click();

await expect(itens).toHaveCount(4);
await expect(itens.nth(3)).toContainText("Estudar automação de testes");
await expect(itens.nth(0)).toContainText("Edson");
  // Operação 8: tire a captura de tela
await page.screenshot({
  path: "evidencia.png",
  fullPage: true
});
  // Dica: page.screenshot({ path: "evidencia.png" })
});
