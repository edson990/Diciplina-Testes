
import { Builder } from "selenium-webdriver";
import chrome from "selenium-webdriver/chrome.js";

export async function abrirNavegador() {
  const opcoes = new chrome.Options();

  if (process.env.SEM_JANELA) {
    opcoes.addArguments("--headless=new");
    opcoes.addArguments("--no-sandbox");
    opcoes.addArguments("--disable-dev-shm-usage");
  }

  opcoes.addArguments("--window-size=1280,900");

  return new Builder()
    .forBrowser("chrome")
    .setChromeOptions(opcoes)
    .build();
}
