# Sync com o Worker vivo v20 (2026-12-15)

`worker.js` neste branch reflete o antiabuso já em produção
(`cpfvalidator-pro-api`, v20): sem chave obrigatória, chave falsa ou só com
prefixo não eleva (só secret exato `API_KEY`/`PRO_KEY`, se configurado),
limite por IP 60/min (300 com secret exato), lote CPF máx. 10 (100 com
secret), lote IE máx. 10 (50 com secret), corpo máx. 16 KB, URL máx. 4096,
health mínimo, respostas de CPF mínimas sem eco e `Cache-Control: no-store`.

## Não sincronizado neste lote (não publicar do repo sem tratar)

- `index.html` e `site-assets.js` do repo ainda têm os 3 links para o
  marketplace desligado removidos do vivo na v20; rebuild a partir do repo
  os traria de volta.
- `wrangler.toml` não declara `redact_query_string = true` (hoje só no
  vivo; observability já está declarada). Conferir antes de qualquer
  Workers Builds publicar do repo.
- Resíduo de marca "Ponte API" (title/sidebar, `ponte.theme`,
  `/ponte-suite.css`, endpoint padrão do SDK) segue como no vivo;
  rebrand é decisão pendente do dono, não foi renomeado aqui.
