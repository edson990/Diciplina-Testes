import { defineConfig } from "@playwright/test";

const semJanela = !!process.env.SEM_JANELA;

export default defineConfig({
  testDir: "./playwright",
  timeout: 60_000,
  workers: 1,
  reporter: "list",
  use: {
    channel: "chrome",                              // Google Chrome instalado
    headless: semJanela,                            // abre a janela para você ver
    launchOptions: { slowMo: semJanela ? 0 : 600 }, // devagar, para acompanhar
  },
});
