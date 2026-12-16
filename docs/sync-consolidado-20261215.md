# Sync consolidado com o Worker vivo — 2026-12-15

Caminho único de merge deste repo (PR draft consolidado). Sem deploy
neste lote, sem merge automático, nenhum segredo neste documento.

## Vivo conferido (Cloudflare, só leitura)

- Worker `cpfvalidator-pro-api`
  (`cpfvalidator-pro-api.maputo2.workers.dev`), deployment `4d6ee7c9` a 100% (versão `64311884`), incluindo a
  landing sem marca legada publicada em seguida à primeira conferência.
- O vivo é um bundle único (sem módulos separados). O `worker.js`
  deste PR é a fonte equivalente reconstruída a partir do branch
  `sync/vivo-v20` + as mudanças recentes do vivo lidas do bundle:
  binding `RATE_LIMITER` 60/min por IP (namespace 1002, key
  `cpf:`+IP, health em `cpf-health:`+IP), custo de lote no binding e
  no bucket local, `X-RateLimit-*`/`X-RateLimit-Scope` em toda
  resposta, `code` estável nos erros, `Allow` no `405` e `no-store`
  nos erros. Único delta intencional: o bucket local conta o custo
  do lote por inteiro também nas chamadas seguintes (o bundle só
  contava 1); é mais estrito, sem regressão de limite.
- `site-assets.js` sincronizado dos literais do bundle vivo
  (`STYLES_CSS`/`HTML_INDEX`/`OZPRO_MARK_SVG`), para publicar do repo
  não trazer de volta links/marca que o vivo já não serve.
- Bindings vivos: `RATE_LIMITER` (ratelimit 60/60s) + 5 vars de
  texto. Nenhum binding de segredo listado; as settings consultadas
  não listavam observability após os uploads recentes.
- Prova viva: `GET /health` 200 limite 60 scope colo,
  `POST /api/validar-cpf` 200 `no-store` limite 60, chave falsa
  mantém 60, `PUT` 405 com `Allow`.

## O que este PR consolida

- `worker.js` fonte equivalente ao vivo atual + `site-assets.js` vivo
  (landing sem marca legada, rotas `/suite.css` e `/brand/cpf-mark.svg`).
- `wrangler.toml` com `[[ratelimits]] RATE_LIMITER` (namespace 1002)
  e observability com `redact_query_string=true` (publicar do repo
  restaura o redact e mantém o teto por colo).
- README/LICENSE/package verdadeiros: sem chave obrigatória, sem
  badge de chave, licença proprietária alinhada ao `UNLICENSED`,
  limites reais (60/min, lote 10). A LICENSE antiga dizia que o
  acesso exigia chave e estava com encoding quebrado; foi reescrita.
- SDK com endpoint Cloudflare por padrão (sem ponte) e `test.js`
  cobrindo `405`/`Allow`/`no-store`, chave falsa sem elevação e o
  binding (scope colo / bloqueio 429), com asserções que falham o CI.

## Pendências / decisão do dono

- Merge deste PR e fechar os PRs substituídos (não fechados aqui).
- Antes de merge/deploy: confirmar Workers Builds (merge publica?)
  e validar na rota real após publicar (health, validar-cpf, lote
  11 = 413, `PUT` 405). Publicar do repo gera bundle novo a partir
  da fonte; conferir que a landing servida continua a do vivo.
- Assets soltos do repo (`ponte-icons.js`/`ponte-suite.css` se
  existirem, `styles.css`) não são módulos vivos; limpeza separada.
- `index.html` solto no repo não é o que o Worker serve (a landing
  vem de `site-assets.js`); decidir remover/atualizar num lote de
  limpeza, sem pressa.

Rollback: fechar o PR e apagar a branch; a API no ar não muda.
