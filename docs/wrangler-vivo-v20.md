# wrangler.toml equivalente ao vivo v20 (2026-12-15)

Worker `cpfvalidator-pro-api` (`cpfvalidator-pro-api.maputo2.workers.dev`),
versao v20 `23b87e79-4437-4c87-90ae-5d97a53707e9`, deployment
`36555091-a2e4-4c83-a205-ea1de5e6454a` a 100%. Nenhum deploy foi feito
neste lote; producao nao foi tocada.

## Vivo x repo (antes deste lote)

| Item | Vivo v20 | `wrangler.toml` na `main` |
| --- | --- | --- |
| `name` / `main` | `cpfvalidator-pro-api` / modulo fetch | igual |
| `compatibility_date` | `2026-10-01`, sem flags | igual |
| workers.dev / previews | ligados | `workers_dev = true`; previews nao declarados |
| `logpush` / tail consumers | `false` / nenhum | nao declarado |
| observability | ligada, sampling 1, `redact_query_string = true`; logs ligados (persist + invocation), traces desligados | so `enabled = true` (redact ausente: publicar do repo o desligaria) |
| bindings | so 5 vars `plain_text` (`SERVICE_NAME`, `ENVIRONMENT`, `GITHUB_REPO`, `DOCS_URL`, `API_VERSION`); sem secret, KV, R2, D1, DO, fila ou service | mesmas 5 vars e valores |
| rotas / cron / assets | nenhuma rota, nenhum cron, sem assets | nada declarado (igual) |

Este lote declara no `wrangler.toml` exatamente o vivo acima. Nao inventa
recurso, rota, dominio nem var. Rebrand segue decisao pendente do dono e
nao entra aqui.

## Ordem de merge

1. PR #3 primeiro (sync do `worker.js` com o vivo v20).
2. Este PR depois (so `wrangler.toml` + este doc; arquivos disjuntos do
   #3, do #1 README e do #2 SDK).
3. #1 e #2 em ordem livre entre si.

## Checklist pre-merge / pre-publicacao

- [ ] PR #3 mergeado e `main` reconferida contra o vivo (versao/deployment).
- [ ] Workers Builds/CI da conta confirmado: merge nao pode disparar
      publicacao nao revisada do repo.
- [ ] `index.html`/`site-assets.js` sincronizados com o vivo (links do
      marketplace desligado removidos na v20) antes de publicar do repo.
- [ ] `redact_query_string = true` presente no `wrangler.toml` que for
      publicado (este lote) e conferido no vivo apos qualquer deploy.
- [ ] Nenhum deploy sem revisao manual; este PR e draft, sem merge.

Rollback deste lote: fechar o PR e apagar a branch `fix/wrangler-vivo-v20`.
