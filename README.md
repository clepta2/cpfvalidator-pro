# 👤 CpfValidator Pro — SDK & Documentação de Integração

> **Cliente SDK e Documentação Oficial de Integração da API CpfValidator Pro.**  
> Leitura pública no Cloudflare Workers **sem chave obrigatória**, com proteção antiabuso (limite por IP, cache e `405` em escrita indevida). Sem rota ponte.

[![CI](https://github.com/clepta2/cpfvalidator-pro/actions/workflows/ci.yml/badge.svg)](https://github.com/clepta2/cpfvalidator-pro/actions/workflows/ci.yml)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES%20Modules-yellow.svg)](#)
[![Cloudflare Workers](https://img.shields.io/badge/Cloudflare-Workers-orange.svg)](#)
[![License: Proprietary](https://img.shields.io/badge/License-Propriet%C3%A1ria-red.svg)](LICENSE)
[![Version](https://img.shields.io/badge/Version-1.2.0-informational.svg)](package.json)

---


---

## ⚡ O que é o CpfValidator Pro?

O **CpfValidator Pro** é uma solução de infraestrutura leve desenvolvida para eliminar entradas inválidas de CPF em:
- **Sistemas de Checkout & E-commerce**
- **Plataformas de Onboarding & KYC**
- **ERPs e Faturamento Fiscal (NFC-e / NF-e)**
- **Bots de Atendimento WhatsApp**

A validação pode ser executada **100% localmente no cliente em memória RAM (0ms I/O)** ou através da **API Oficial na nuvem**.

---

## 🚀 Como Integrar em seu Projeto

### 1. Instalação

```bash
npm install cpfvalidator-pro
```

*(Ou utilize o arquivo `cpfvalidator-pro.js` diretamente no navegador ou Node.js)*.

### 2. Uso Rápido com o SDK (Local em RAM - 0ms de Rede)

```javascript
import { CpfValidatorPro } from 'cpfvalidator-pro';

// 1. Validação Instantânea em RAM
const resultado = CpfValidatorPro.validarLocal('529.982.247-25');

console.log(resultado.valido); // true
console.log(resultado.regiaoFiscal.descricao); // 'Espírito Santo e Rio de Janeiro'
console.log(resultado.cpfLimpo); // '52998224725'

// 2. Bloqueio de Dígitos Repetidos Conhecidos
const fake = CpfValidatorPro.validarLocal('111.111.111-11');
console.log(fake.valido); // false
console.log(fake.motivo); // 'Dígitos idênticos repetidos são matematicamente inválidos'

// 3. Gerador de CPF Válido para Testes Automatizados
const novoCpf = CpfValidatorPro.gerarTeste(8); // 8 = São Paulo
console.log(novoCpf); // Ex: '118.353.508-28'
```

### 3. Chamada via Edge API Oficial (sem chave)

```javascript
const api = new CpfValidatorPro();
const res = await api.validar('52998224725');
console.log(res);
```

### 4. Exemplos de Chamadas HTTP Diretas (Curl)

```bash
# Validação individual (sem chave)
curl -X GET "https://cpfvalidator-pro-api.maputo2.workers.dev/api/validar-cpf?cpf=529.982.247-25" \
  
# Validação em lote (Batch), respeite o limite antiabuso
curl -X POST "https://cpfvalidator-pro-api.maputo2.workers.dev/api/cpf/lote" \
  -H "Content-Type: application/json" \
    -d '{"cpfs": ["529.982.247-25", "111.111.111-11", "118.353.508-28"]}'
```

O endpoint em lote valida exclusivamente a lista enviada e retorna o status e a região fiscal de cada item, sem truncamento silencioso.

---

## 🛡️ Rate Limiting & Proteção de Cotas

- **Sem chave obrigatória** na leitura, com limite antiabuso por IP e cache de borda.
- Chave falsa não eleva limite; `PUT`/`DELETE` respondem `405`.
- Para alto volume, utilize a rota de lote (`/api/cpf/lote`) respeitando os limites.
- O contador em memória do Worker é local por isolate e não representa uma cota diária global centralizada.

---

## 📄 Licença

Distribuído sob termos proprietários. Veja `LICENSE` para mais detalhes.

Copyright (c) 2026 clepta2
