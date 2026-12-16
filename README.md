# 👤 CpfValidator Pro

> **Validação de CPF (Módulo 11), Inscrição Estadual das 27 UFs e
> inspeção de IP/User-Agent, no Cloudflare Workers.**
> Leitura pública **sem chave obrigatória**, com proteção antiabuso
> (limite por IP, `405` em escrita indevida e respostas de CPF mínimas,
> sem eco do número).

[![CI](https://github.com/clepta2/cpfvalidator-pro/actions/workflows/ci.yml/badge.svg)](https://github.com/clepta2/cpfvalidator-pro/actions/workflows/ci.yml)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES%20Modules-yellow.svg)](#)
[![Cloudflare Workers](https://img.shields.io/badge/Cloudflare-Workers-orange.svg)](#)
[![License: Proprietary](https://img.shields.io/badge/License-Propriet%C3%A1ria-red.svg)](LICENSE)
[![Version](https://img.shields.io/badge/Version-1.2.0-informational.svg)](package.json)

---

## O que é

Validação para cadastros e formulários: CPF pelo Módulo 11 da Receita
Federal (com região fiscal), Inscrição Estadual (SINTEGRA/CONFAZ) e
leitura de IP/navegador da requisição. A validação de CPF também roda
localmente com o SDK `cpfvalidator-pro.js` deste repositório, sem rede.

## SDK local (sem rede)

```javascript
import { CpfValidatorPro } from './cpfvalidator-pro.js';

const resultado = CpfValidatorPro.validarLocal('529.982.247-25');
console.log(resultado.valido); // true
console.log(resultado.regiaoFiscal.descricao); // 'Espírito Santo e Rio de Janeiro'

console.log(CpfValidatorPro.validarLocal('111.111.111-11').valido); // false
```

## API pública (sem chave)

Base URL: **`https://cpfvalidator-pro-api.maputo2.workers.dev`**

```bash
# Validação individual (prefira POST: o CPF não vai para log de URL)
curl -X POST "https://cpfvalidator-pro-api.maputo2.workers.dev/api/validar-cpf" \
  -H "Content-Type: application/json" \
  -d '{"cpf": "52998224725"}'

# Lote: até 10 CPFs por requisição sem chave
curl -X POST "https://cpfvalidator-pro-api.maputo2.workers.dev/api/cpf/lote" \
  -H "Content-Type: application/json" \
  -d '{"cpfs": ["529.982.247-25", "111.111.111-11"]}'

# Inscrição Estadual
curl "https://cpfvalidator-pro-api.maputo2.workers.dev/api/ie/estados"
curl "https://cpfvalidator-pro-api.maputo2.workers.dev/api/ie/SP/110042490114"

# Saúde
curl "https://cpfvalidator-pro-api.maputo2.workers.dev/health"
```

Pelo SDK, a chamada remota usa o mesmo host por padrão, sem chave:

```javascript
const api = new CpfValidatorPro();
const res = await api.validar('52998224725');
```

## Rate limiting e antiabuso

- **Sem chave obrigatória**: 60 requisições/minuto por IP, com binding
  de rate limiting da Cloudflare (aproximado por colo) e bucket local
  de fallback. Toda resposta traz `X-RateLimit-Limit/Remaining/Reset`
  e `X-RateLimit-Scope` (`colo` ou `isolate-fallback`).
- Lote conta pelo tamanho: até 10 CPFs (ou 10 IEs) por requisição sem
  chave; acima disso, `413`. Corpo máximo de 16 KB.
- Chave falsa (inclusive com prefixo conhecido) **não eleva** limite
  nem lote; só eleva uma chave exatamente igual a um segredo
  configurado no Worker, se houver.
- Métodos indevidos (`PUT`/`DELETE`/`PATCH`) respondem `405` com
  `Allow` e `Cache-Control: no-store`; respostas de CPF são
  `no-store` e mínimas (`{ ok, valido }`, sem eco do número).
- Ao exceder o limite, a API responde `429` com `Retry-After`.

## Testes

```bash
npm test
```

## Licença

Distribuído sob termos proprietários. Veja [LICENSE](LICENSE).

Copyright (c) 2026 clepta2
