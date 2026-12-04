# Roadmap Cyber: férias 2026/27

Planejador estático de estudos para o período de 7 de dezembro de 2026 a 20 de fevereiro de 2027. Os dados do plano ficam em `data.js`; progresso, notas, tema e filtros são salvos localmente no navegador.

## Como abrir

- Abra `index.html` no navegador para usar via `file://`.
- Para servir localmente com Node.js, execute `npx serve .` na pasta do projeto e abra o endereço indicado. Também funciona em hospedagem estática.
- O Google Fonts é opcional para a leitura e depende de conexão. O restante da página não faz chamadas de rede.

## Como editar o plano

Edite `data.js`, mantendo `window.ROADMAP` com as seções `meta`, `rhythm`, `rules`, `phases`, `calendar`, `resources` e `weeks`. Referências nas tarefas usam IDs do catálogo. O aplicativo renderiza esses dados sem carregar JSON local.

## Publicação

O projeto não tem etapa de build. Publique os arquivos na raiz de um site estático, por exemplo no GitHub Pages ou na Vercel. Garanta que `index.html`, `styles.css`, `app.js` e `data.js` permaneçam no mesmo diretório; mantenha também `README.md`, `TODO.md` e `scripts/` no repositório.

## Checador de links

Requer Node.js 18 ou mais novo e conexão com a internet. Na raiz do projeto:

```sh
node scripts/check-links.mjs
```

O script tenta `HEAD` e usa `GET` quando necessário. Sites podem bloquear checagens automatizadas; o resultado indica o status observado e não modifica URLs.

## Acessibilidade e desempenho

O layout é responsivo, aceita teclado, respeita `prefers-reduced-motion` e oferece temas escuro e claro. O Lighthouse não foi executado como parte da implementação; rode uma auditoria mobile em uma cópia publicada/local servida e registre qualquer diferença em `TODO.md`.
