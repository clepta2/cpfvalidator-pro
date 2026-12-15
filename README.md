# CpfValidator Pro — validação de CPF em JavaScript e Cloudflare Workers

SDK e API de borda para conferir se um CPF digitado num cadastro está
bem formado: remove a formatação, rejeita sequências repetidas conhecidas
e confere os dois dígitos verificadores pelo algoritmo do Módulo 11.
Também informa a região fiscal indicada pelo nono dígito.

[![Status](https://img.shields.io/badge/Status-Cloudflare%20Edge%20API-success.svg)](#)
[![CI/CD Tests](https://github.com/clepta2/cpfvalidator-pro/actions/workflows/test.yml/badge.svg)](https://github.com/clepta2/cpfvalidator-pro/actions)
[![Algoritmo](https://img.shields.io/badge/Algoritmo-M%C3%B3dulo%2011-blue.svg)](#)
[![License: Proprietary](https://img.shields.io/badge/License-Propriet%C3%A1ria-red.svg)](LICENSE)

## O que ele faz — e o que não faz

Faz:

- sanitização (só dígitos) e formatação `000.000.000-00`;
- validação matemática local, em memória, sem rede;
- validação pela API no Cloudflare Workers, individual ou em lote;
- geração de CPF matematicamente válido para testes automatizados.

Não faz:

- não consulta a Receita Federal nem nenhuma base externa;
- não confirma se o CPF existe, quem é o titular ou a situação cadastral;
- não vende consulta nem dados pessoais de ninguém.

É uma conferência do que a própria pessoa digitou no seu cadastro
(checkout, onboarding, ERP, atendimento), para barrar erro de digitação
antes de gravar — não é uma fonte de dados sobre terceiros.

## Linguagem e onde roda

- **JavaScript (ESM)**, sem dependências: o SDK `cpfvalidator-pro.js`
  roda no navegador e no Node.js.
- A API roda em **Cloudflare Workers** (borda), no endpoint
  `https://cpfvalidator-pro-api.maputo2.workers.dev`.

## Instalação

```bash
npm install cpfvalidator-pro
```

Ou use o arquivo `cpfvalidator-pro.js` deste repositório diretamente no
navegador ou no Node.js.

## Uso local (recomendado: sem rede, sem enviar o CPF)

```javascript
import { CpfValidatorPro } from 'cpfvalidator-pro';

const resultado = CpfValidatorPro.validarLocal('529.982.247-25');
console.log(resultado.valido); // true
console.log(resultado.regiaoFiscal.descricao); // 'Espírito Santo e Rio de Janeiro'
console.log(resultado.cpfLimpo); // '52998224725'

// Dígitos repetidos são rejeitados
const fake = CpfValidatorPro.validarLocal('111.111.111-11');
console.log(fake.valido); // false

// CPF matematicamente válido para testes (8 = região de São Paulo)
const cpfDeTeste = CpfValidatorPro.gerarTeste(8);
console.log(cpfDeTeste); // ex.: '118.353.508-28'
```

Os CPFs dos exemplos são números de teste, não de pessoas reais.

## Uso pela API Cloudflare

Nenhuma chave é obrigatória para usar os exemplos abaixo. Informe o
endpoint explicitamente ao criar o cliente:

```javascript
import { CpfValidatorPro } from 'cpfvalidator-pro';

const api = new CpfValidatorPro({
  endpoint: 'https://cpfvalidator-pro-api.maputo2.workers.dev',
});
const res = await api.validar('52998224725');
console.log(res);
```

### HTTP direto (curl)

```bash
# Validação individual
curl "https://cpfvalidator-pro-api.maputo2.workers.dev/api/validar-cpf?cpf=529.982.247-25"

# Validação em lote
curl -X POST "https://cpfvalidator-pro-api.maputo2.workers.dev/api/cpf/lote" \
  -H "Content-Type: application/json" \
  -d '{"cpfs": ["529.982.247-25", "111.111.111-11", "118.353.508-28"]}'
```

O lote valida somente a lista enviada, em memória, e devolve o status e
a região fiscal de cada item.

## Privacidade (LGPD)

CPF é dado pessoal. Prefira a validação local, que não envia nada pela
rede. Se usar a API, envie só o necessário para a conferência do
cadastro, não registre o CPF em logs da sua aplicação e trate a base
legal e a retenção no seu sistema — isso é responsabilidade de quem
integra.

## Estado atual

- O antiabuso (rate limiting central) **ainda não foi publicado** nesta
  API: não trate limite ou cota como garantia por enquanto e evite
  rajadas de requisições.
- Nos logs do Cloudflare, o `redact_query_string` foi ligado em
  2026-12-15, para a query string (que pode conter o CPF na rota GET)
  não ficar exposta nos registros.

## Licença

Distribuído sob termos proprietários. Veja `LICENSE` para mais detalhes.

Copyright (c) 2026 clepta2
