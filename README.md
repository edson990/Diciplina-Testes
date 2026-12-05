# Prática individual: automatize um site

Site: https://demo.playwright.dev/todomvc/ (lista de tarefas pública, sem login). A lista fica só no seu navegador.

## Preparação

Node.js 22 ou mais recente, **Google Chrome** e internet.

```bash
npm install
npm run exemplo:playwright
npm run exemplo:selenium
```

O Chrome abre e você vê o teste trabalhar. O Selenium baixa o ChromeDriver na primeira vez.

Escolha **uma** ferramenta e complete o arquivo da missão. Se o arquivo não tiver nenhuma verificação, ele passa sem testar nada!

| Ferramenta | Arquivo | Comando |
|---|---|---|
| Playwright | `playwright/missao.spec.js` | `npm run playwright` |
| Selenium | `selenium/missao.test.js` | `npm run selenium` |

No início do arquivo, preencha `NOME` (basta o primeiro nome) e `DIGITO` (último dígito da matrícula).

## Missão

1. **Adicione** 5 tarefas. A primeira tem o seu nome.
2. **Verifique** que há 5 tarefas e que aparece `5 items left`.
3. **Conclua** a tarefa da posição `CONCLUIR`.
4. **Filtre** por *Completed* e verifique que só ela aparece.
5. **Exclua**, em *All*, a tarefa da posição `EXCLUIR`. Verifique que restam 4.
6. **Edite** a última tarefa com duplo clique.
7. **Recarregue** a página e verifique que a lista e a tarefa concluída continuam lá.
8. **Registre** uma captura de tela: `evidencia.png`.

Nada de pausa fixa (`waitForTimeout`, `sleep`): espere uma condição.

**Entrega:** o arquivo da missão e `evidencia.png`. **Terminou cedo?** Faça na outra ferramenta.
"# Diciplina-Testes" 
