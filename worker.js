/**
 * worker.js
 * Cloudflare Worker Anycast para CpfValidator Pro API (maputo2.workers.dev)
 * Validação do Módulo 11 da Receita Federal, dedução de Região Fiscal e LGPD.
 *
 * Rate limiter local por isolate; não define cota diária global. Lotes reduzem chamadas.
 *
 * @license MIT
 * @see https://github.com/clepta2/cpfvalidator-pro
 */

import { CpfValidatorPro } from './cpfvalidator-pro.js';
import { validarIePorEstado, ESTADOS_IE } from './ievalidator-modulo.js';
import handleClientInspector from './clientinspector-modulo.js';
import { STYLES_CSS, HTML_INDEX, OZPRO_MARK_SVG } from './site-assets.js';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, x-api-key',
  'Access-Control-Max-Age': '86400',
  'X-Content-Type-Options': 'nosniff'
};

const ipBuckets = new Map();

function checkRateLimit(ipOrKey, limit = 60, windowMs = 60000) {
  const now = Date.now();
  let entry = ipBuckets.get(ipOrKey);
  if (!entry || now > entry.resetAt) {
    entry = { count: 1, resetAt: now + windowMs };
    ipBuckets.set(ipOrKey, entry);
    if (ipBuckets.size > 10000) {
      for (const [k, v] of ipBuckets) {
        if (now > v.resetAt) ipBuckets.delete(k);
      }
    }
    return { ok: true, remaining: limit - 1, resetAt: entry.resetAt };
  }
  entry.count++;
  if (entry.count > limit) {
    return { ok: false, remaining: 0, resetAt: entry.resetAt };
  }
  return { ok: true, remaining: limit - entry.count, resetAt: entry.resetAt };
}

async function readBodyCapped(request) {
  const MAX_BODY_BYTES = 16384;
  const declared = Number(request.headers.get('content-length') || 0);
  if (declared > MAX_BODY_BYTES) return { tooLarge: true };
  const text = await request.text();
  if (text.length > MAX_BODY_BYTES) return { tooLarge: true };
  if (!text) return { json: null };
  try {
    return { json: JSON.parse(text) };
  } catch (_) {
    return { invalid: true };
  }
}

function jsonError(status, error, extra = {}) {
  return new Response(JSON.stringify({ ok: false, error, ...extra }), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...CORS_HEADERS }
  });
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/$/, '') || '/';
    const wantsJson = url.searchParams.get('format') === 'json' ||
      (request.headers.get('Accept') && request.headers.get('Accept').includes('application/json'));

    // 1. CORS Preflight
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }

    // 2. Blindagem HTTP (Apenas GET e POST)
    if (request.method !== 'GET' && request.method !== 'POST') {
      return new Response(JSON.stringify({ ok: false, error: 'Método não permitido.' }), {
        status: 405,
        headers: { 'Content-Type': 'application/json; charset=utf-8', ...CORS_HEADERS }
      });
    }

    if (request.url.length > 4096) {
      return jsonError(414, 'URL excede o limite permitido.');
    }

    let bodyJson = null;
    const isIpInfoPath = ['/api/meu-ip', '/api/ip', '/api/whoami', '/api/user-agent', '/api/browser', '/api/detectar-cliente'].includes(path);
    if (request.method === 'POST' && !isIpInfoPath) {
      const parsedBody = await readBodyCapped(request);
      if (parsedBody.tooLarge) return jsonError(413, 'Corpo da requisição excede o limite de 16 KB.');
      if (parsedBody.invalid) return jsonError(400, 'JSON inválido no corpo da requisição.');
      bodyJson = parsedBody.json;
    }

    // 3. Autenticação & Rate Limiting
    const apiKey = request.headers.get('x-api-key') ||
                   request.headers.get('Authorization')?.replace(/^Bearer\s+/i, '') || '';
    const cleanKey = String(apiKey).trim();
    // Sem chave obrigatória. Chave falsa (inclusive com prefixo conhecido) não eleva:
    // só eleva se houver secret API_KEY/PRO_KEY configurado e a chave for exatamente igual.
    const isPro = Boolean(env && cleanKey && ((env.API_KEY && cleanKey === env.API_KEY) || (env.PRO_KEY && cleanKey === env.PRO_KEY)));
    const clientIp = request.headers.get('CF-Connecting-IP') || request.headers.get('x-real-ip') || '127.0.0.1';
    const maxReqs = isPro ? 300 : 60;
    const isExemptPath = ['/health', '/status', '/', '/demo', '/index.html', '/styles.css', '/ponte-suite.css', '/brand/ozpro-mark.svg'].includes(path);
    const rl = isExemptPath ? { ok: true, remaining: maxReqs, resetAt: Date.now() + 60000 } : checkRateLimit(clientIp, maxReqs, 60000);

    if (!rl.ok) {
      return new Response(JSON.stringify({
        ok: false,
        error: 'Limite temporário de requisições excedido. Aguarde o período indicado em Retry-After.',
        retryAfterSeconds: Math.ceil((rl.resetAt - Date.now()) / 1000)
      }, null, 2), {
        status: 429,
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
          ...CORS_HEADERS,
          'Retry-After': String(Math.max(1, Math.ceil((rl.resetAt - Date.now()) / 1000))),
          'X-RateLimit-Limit': String(maxReqs),
          'X-RateLimit-Remaining': String(rl.remaining)
        }
      });
    }

    // ── ROTA: ARQUIVOS ESTÁTICOS DO SITE PRÓPRIO (TEMPLATE PONTE API MARKETPLACE) ──
    if (path === '/styles.css' || path === '/ponte-suite.css') {
      return new Response(STYLES_CSS, {
        headers: {
          ...CORS_HEADERS,
          'Content-Type': 'text/css; charset=utf-8',
          'Cache-Control': 'public, max-age=60, s-maxage=120'
        }
      });
    }

    if (path === '/brand/ozpro-mark.svg') {
      return new Response(OZPRO_MARK_SVG, {
        headers: {
          ...CORS_HEADERS,
          'Content-Type': 'image/svg+xml; charset=utf-8',
          'Cache-Control': 'public, max-age=2592000, s-maxage=2592000'
        }
      });
    }

    // 4. Healthcheck
    if (path === '/health' || path === '/status') {
      return new Response(JSON.stringify({ ok: true, status: 'online' }), {
        status: 200,
        headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'public, max-age=60', ...CORS_HEADERS }
      });
    }

    // 5. Landing Page / Interface Web
    if (path === '' || path === '/' || path === '/demo' || path === '/index.html') {
      if (wantsJson) {
        return new Response(JSON.stringify({
          ok: true,
          service: 'CpfValidator Pro API',
          cluster: 'Cloudflare Edge Anycast',
          rotas: {
            validar: 'GET /api/validar-cpf?cpf=... ou POST /api/validar-cpf',
            lote: 'POST /api/cpf/lote (até 100 CPFs Pro ou 10 gratuitos)'
          },
          github: 'https://github.com/clepta2/cpfvalidator-pro'
        }, null, 2), {
          status: 200,
          headers: { 'Content-Type': 'application/json; charset=utf-8', ...CORS_HEADERS }
        });
      }
      return new Response(HTML_INDEX, {
        status: 200,
        headers: {
          ...CORS_HEADERS,
          'Content-Type': 'text/html; charset=utf-8',
          'Cache-Control': 'public, max-age=300, s-maxage=3600'
        }
      });
    }

    // 6. Validação em Lote de CPFs (POST /api/cpf/lote ou /api/validar-cpf/lote)
    if (path === '/api/cpf/lote' || path === '/api/validar-cpf/lote' || path === '/api/cpf/validar-lote') {
      if (request.method !== 'POST') {
        return new Response(JSON.stringify({ ok: false, error: 'Use POST com um array "cpfs".' }), {
          status: 405,
          headers: { 'Content-Type': 'application/json; charset=utf-8', ...CORS_HEADERS }
        });
      }

      const lista = bodyJson && Array.isArray(bodyJson.cpfs) ? bodyJson.cpfs : null;
      if (!lista || lista.length === 0) {
        return new Response(JSON.stringify({ ok: false, error: 'Envie um array não vazio "cpfs" no corpo JSON.' }), {
          status: 400,
          headers: { 'Content-Type': 'application/json; charset=utf-8', ...CORS_HEADERS }
        });
      }

      const maxItems = isPro ? 100 : 10;
      if (lista.length > maxItems) {
        return new Response(JSON.stringify({
          ok: false,
          error: `O lote aceita até ${maxItems} CPFs por requisição neste plano.`,
          maxItems
        }), {
          status: 413,
          headers: { 'Content-Type': 'application/json; charset=utf-8', ...CORS_HEADERS }
        });
      }

      const resultados = lista.map((item) => {
        if ((typeof item !== 'string' && typeof item !== 'number') || String(item).length > 32) {
          return { ok: false, valido: false, motivo: 'formato_invalido' };
        }
        const res = CpfValidatorPro.validarLocal(item);
        return res.valido ? { ok: true, valido: true } : { ok: false, valido: false, motivo: res.motivo || 'invalido' };
      });

      return new Response(JSON.stringify({
        ok: true,
        totalSolicitado: lista.length,
        totalValidos: resultados.filter((item) => item.valido).length,
        totalInvalidos: resultados.filter((item) => !item.valido).length,
        resultados
      }, null, 2), {
        status: 200,
        headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...CORS_HEADERS }
      });
    }

    // 7. Rota Principal de Validação de CPF (GET & POST)
    if (path === '/api/gerar-cpf' || path === '/api/cpf/gerar') {
      const regiao = parseInt(url.searchParams.get('regiao') || '8', 10);
      const comPontos = url.searchParams.get('formatado') !== 'false';
      const cpfGerado = CpfValidatorPro.gerarTeste(isNaN(regiao) ? 8 : regiao);
      const res = CpfValidatorPro.validarLocal(cpfGerado);
      return new Response(JSON.stringify({
        ok: true,
        cpf: comPontos ? res.cpf : res.cpfLimpo,
        cpfLimpo: res.cpfLimpo,
        cpfFormatado: res.cpf,
        regiaoFiscal: res.regiaoFiscal,
        tipo: 'Pessoa Física (Gerado para Homologação)'
      }, null, 2), {
        status: 200,
        headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...CORS_HEADERS }
      });
    }

    if (path === '/api/validar-cpf' || path === '/api/cpf/validar' || path === '/api/validar') {
      let cpfInput = url.searchParams.get('cpf') || url.searchParams.get('valor') || '';

      if (!cpfInput && bodyJson) {
        cpfInput = bodyJson.cpf || bodyJson.valor || '';
      }

      if (!cpfInput) {
        return new Response(JSON.stringify({
          ok: false,
          valido: false,
          error: 'Informe o CPF no corpo JSON {"cpf": "..."} (preferencial, não vai para log de URL).'
        }), {
          status: 400,
          headers: { 'Content-Type': 'application/json; charset=utf-8', ...CORS_HEADERS }
        });
      }

      if ((typeof cpfInput !== 'string' && typeof cpfInput !== 'number') || String(cpfInput).length > 32) {
        return jsonError(400, 'Formato de CPF inválido.', { valido: false });
      }

      const res = CpfValidatorPro.validarLocal(cpfInput);
      return new Response(JSON.stringify(
        res.valido ? { ok: true, valido: true } : { ok: false, valido: false, motivo: res.motivo || 'invalido' }
      ), {
        status: res.valido ? 200 : 422,
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
          ...CORS_HEADERS,
          'Cache-Control': 'no-store'
        }
      });
    }

    // 8. Rotas do Módulo ClientInspector Pro (/api/meu-ip, /api/ip, /api/whoami, /api/user-agent, /api/browser)
    if (path === '/api/meu-ip' || path === '/api/ip' || path === '/api/whoami' || path === '/api/user-agent' || path === '/api/browser' || path === '/api/detectar-cliente') {
      return handleClientInspector(request, env, ctx);
    }

    // 9. Rotas do Módulo IEValidator Pro (Inscrição Estadual 27 UFs)
    if (path === '/api/ie/estados' || path === '/estados') {
      return new Response(JSON.stringify({
        ok: true,
        totalEstados: 27,
        estados: ESTADOS_IE
      }, null, 2), {
        status: 200,
        headers: { 'Content-Type': 'application/json; charset=utf-8', ...CORS_HEADERS }
      });
    }

    if (path === '/api/ie/lote' && request.method === 'POST') {
      const itens = bodyJson ? (Array.isArray(bodyJson) ? bodyJson : bodyJson.itens) : null;
      if (!Array.isArray(itens) || itens.length === 0) {
        return jsonError(400, 'Envie um array não vazio "itens" no corpo JSON.');
      }
      const maxIeItems = isPro ? 50 : 10;
      if (itens.length > maxIeItems) {
        return jsonError(413, `O lote de IE aceita até ${maxIeItems} itens por requisição neste plano.`, { maxItems: maxIeItems });
      }
      const resultados = itens.map((i) => {
        if (!i || typeof i !== 'object' || String(i.ie || '').length > 32 || String(i.uf || '').length > 2) {
          return { valido: false, motivo: 'formato_invalido' };
        }
        return validarIePorEstado(i.uf, i.ie);
      });
      return new Response(JSON.stringify({
        ok: true,
        totalProcessado: resultados.length,
        resultados
      }, null, 2), {
        status: 200,
        headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...CORS_HEADERS }
      });
    }

    // Validação Individual de IE (suporte a /api/ie/:uf/:ie e query params)
    let ufIe = url.searchParams.get('uf');
    let valorIe = url.searchParams.get('ie') || url.searchParams.get('valor');
    const matchIe = path.match(/^\/api\/ie\/([a-zA-Z]{2})\/([a-zA-Z0-9.\-\/]+)$/i) || path.match(/^\/([a-zA-Z]{2})\/([a-zA-Z0-9.\-\/]+)$/i);
    if (matchIe) {
      ufIe = matchIe[1];
      valorIe = matchIe[2];
    }
    if ((path.startsWith('/api/ie') || path.startsWith('/api/validar-ie')) && ufIe && valorIe) {
      if (String(valorIe).length > 32 || String(ufIe).length > 2) {
        return jsonError(400, 'Formato de IE inválido.', { valido: false });
      }
      const resIe = validarIePorEstado(ufIe, valorIe);
      return new Response(JSON.stringify({
        ok: resIe.valido,
        ...resIe
      }, null, 2), {
        status: 200,
        headers: { 'Content-Type': 'application/json; charset=utf-8', ...CORS_HEADERS }
      });
    }

    return new Response(JSON.stringify({ ok: false, error: 'Endpoint não encontrado. Rotas: /api/validar-cpf, /api/ie/estados, /api/ie/:uf/:ie, /api/meu-ip' }), {
      status: 404,
      headers: { 'Content-Type': 'application/json; charset=utf-8', ...CORS_HEADERS }
    });
  }
};

