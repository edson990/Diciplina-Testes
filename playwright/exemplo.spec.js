
import { test, expect } from "@playwright/test";

test("adiciona uma tarefa", async ({ page }) => {
  await page.goto("https://demo.playwright.dev/todomvc/");

  const campo = page.getByPlaceholder("What needs to be done?");

  await campo.fill("Estudar testes");
  await campo.press("Enter");

  await expect(page.getByTestId("todo-item"))
    .toHaveText(["Estudar testes"]);

  // Captura de tela para entregar como evidência
  await page.screenshot({
    path: "evidencia.png"
  });
});
