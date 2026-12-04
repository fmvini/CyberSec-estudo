## 2026-12-04 — Planejador estático do roadmap Cyber

### Implementado
- Criada página estática acessível com painel de status, visão diária, linha do tempo, acordeões semanais, biblioteca, rotina e aviso ético.
- Incluídos os dados fornecidos para as 11 semanas e 23 recursos, com filtros, progresso, notas, exportação/importação e tema.
- Adicionado checador de URLs e instruções de uso/publicação.

### Arquivos principais alterados
- `index.html`
- `styles.css`
- `app.js`
- `data.js`
- `scripts/check-links.mjs`
- `README.md`
- `TODO.md`

### Decisões técnicas
- Dados embutidos em `data.js` como `window.ROADMAP` para compatibilidade com `file://` e hospedagem estática.
- Persistência local isolada em `cybroadmap:v1:progress`, com operações protegidas contra falhas de storage.
- Data corrente obtida no fuso `America/Sao_Paulo`; a query `?date=YYYY-MM-DD` permite simular datas no painel.

### Estado atual
- Página abriu em servidor local e renderizou as 11 semanas e os 23 recursos.
- Progresso de tarefas atualizou e persistiu após recarregar; as datas simuladas de aceite retornaram as semanas esperadas.
- Lighthouse ainda não foi executado.
- Datas de Carnaval permanecem conforme o bloco fornecido e aguardam confirmação.

### Próximos passos
- Confirmar as datas de Carnaval e atualizar `data.js` e `TODO.md` se necessário.
- Rodar Lighthouse mobile em servidor local ou hospedagem estática e registrar os resultados.
