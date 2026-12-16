/**
 * worker.js
 * Cloudflare Worker Anycast para CpfValidator Pro API (maputo2.workers.dev)
 * Validação do Módulo 11 da Receita Federal, dedução de Região Fiscal e LGPD.
 *
 * Antiabuso sem chave obrigatória: binding RATE_LIMITER 60/min por IP
 * (aproximado por colo) + bucket local para headers/fallback.
 *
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
  'Access-Control-Expose-Headers': 'X-RateLimit-Limit, X-RateLimit-Remaining, X-RateLimit-Reset, X-RateLimit-Scope, Retry-After',
  'X-Content-Type-Options': 'nosniff'
};

const ipBuckets = new Map();

function checkRateLimit(ipOrKey, limit = 60, windowMs = 60000, custo = 1) {
  const now = Date.now();
  let entry = ipBuckets.get(ipOrKey);
  if (!entry || now > entry.resetAt) {
    entry = { count: custo, resetAt: now + windowMs };
    ipBuckets.set(ipOrKey, entry);
    if (ipBuckets.size > 10000) {
      for (const [k, v] of ipBuckets) {
        if (now > v.resetAt) ipBuckets.delete(k);
      }
    }
    return { ok: custo <= limit, remaining: Math.max(0, limit - custo), resetAt: entry.resetAt };
  }
  entry.count += custo;
  if (entry.count > limit) {
    return { ok: false, remaining: 0, resetAt: entry.resetAt };
  }
  return { ok: true, remaining: Math.max(0, limit - entry.count), resetAt: entry.resetAt };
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


// Antiabuso 2026-12-15: Rate Limiting binding 60/min por IP (namespace
// 1002, aproximado por colo, compartilhado entre isolates) como bloqueio
// autoritativo, key cpf:+IP (health/demo em cpf-health:+IP). Bucket local
// segue só para Remaining/Reset e fallback se o binding estiver ausente
// ou falhar (nunca ilimitado). Secret exato (limite 300) não chama o
// binding de 60. Sem chave obrigatória, sem escrita em KV.
async function consumirBindingCpf(env, ctx, ip, exempt, custo) {
  if (!env || !env.RATE_LIMITER || typeof env.RATE_LIMITER.limit !== 'function') {
    if (ctx) ctx.__scope = 'isolate-fallback';
    return true;
  }
  try {
    for (let i = 0; i < custo; i++) {
      const { success } = await env.RATE_LIMITER.limit({ key: (exempt ? 'cpf-health:' : 'cpf:') + ip });
      if (!success) { if (ctx) ctx.__scope = 'colo'; return false; }
    }
    if (ctx) ctx.__scope = 'colo';
    return true;
  } catch (_) {
    if (ctx) ctx.__scope = 'isolate-fallback';
    return true;
  }
}

const workerInner = {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/$/, '') || '/';
    const wantsJson = url.searchParams.get('format') === 'json' ||
      (request.headers.get('Accept') && request.headers.get('Accept').includes('application/json'));

    // 1. CORS Preflight (não consome cota)
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }

    // 2. Autenticação opcional & rate limiting (antes do 405: método
    // indevido também consome cota, como no vivo).
    const apiKey = request.headers.get('x-api-key') ||
                   request.headers.get('Authorization')?.replace(/^Bearer\s+/i, '') || '';
    const cleanKey = String(apiKey).trim();
    // Sem chave obrigatória. Chave falsa (inclusive com prefixo conhecido) não eleva:
    // só eleva se houver secret API_KEY/PRO_KEY configurado e a chave for exatamente igual.
    const isPro = Boolean(env && cleanKey && ((env.API_KEY && cleanKey === env.API_KEY) || (env.PRO_KEY && cleanKey === env.PRO_KEY)));
    const clientIp = request.headers.get('CF-Connecting-IP') || request.headers.get('x-real-ip') || '127.0.0.1';
    const maxReqs = isPro ? 300 : 60;
    const isExemptPath = ['/health', '/status', '/', '/demo', '/index.html', '/styles.css', '/ponte-suite.css', '/brand/ozpro-mark.svg'].includes(path);
    if (ctx) ctx.__scope = 'isolate-fallback';
    if (!isPro) {
      const bindingOk = await consumirBindingCpf(env, ctx, clientIp, isExemptPath, 1);
      if (!bindingOk) {
        if (ctx) ctx.__rl = { limit: 60, remaining: 0, resetAt: Date.now() + 60000 };
        return new Response(JSON.stringify({
          ok: false,
          error: 'Limite temporário de requisições excedido. Aguarde o período indicado em Retry-After.',
          retryAfterSeconds: 60
        }, null, 2), {
          status: 429,
          headers: {
            'Content-Type': 'application/json; charset=utf-8',
            'Cache-Control': 'no-store',
            ...CORS_HEADERS,
            'Retry-After': '60',
            'X-RateLimit-Limit': '60',
            'X-RateLimit-Remaining': '0',
            'X-RateLimit-Reset': String(Math.ceil((Date.now() + 60000) / 1000))
          }
        });
      }
    }
    const rl = isExemptPath
      ? checkRateLimit(clientIp + ':health', 60, 60000)
      : checkRateLimit(clientIp, maxReqs, 60000);
    if (ctx) ctx.__rl = { limit: isExemptPath ? 60 : maxReqs, remaining: rl.remaining, resetAt: rl.resetAt };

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
          'X-RateLimit-Remaining': String(rl.remaining),
          'X-RateLimit-Reset': String(Math.ceil(rl.resetAt / 1000))
        }
      });
    }

    // 3. Blindagem HTTP (apenas GET e POST)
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

      if (lista.length > 1) {
        const rlLote = checkRateLimit(clientIp, maxReqs, 60000, lista.length - 1);
        if (ctx) ctx.__rl = { limit: maxReqs, remaining: rlLote.remaining, resetAt: rlLote.resetAt };
        if (!rlLote.ok) return jsonError(429, 'Limite temporário de requisições excedido. Aguarde o período indicado em Retry-After.', { retryAfterSeconds: Math.max(1, Math.ceil((rlLote.resetAt - Date.now()) / 1000)) });
        if (!isPro && !(await consumirBindingCpf(env, ctx, clientIp, false, lista.length - 1))) {
          if (ctx) ctx.__rl = { limit: 60, remaining: 0, resetAt: Date.now() + 60000 };
          return jsonError(429, 'Limite temporário de requisições excedido. Aguarde o período indicado em Retry-After.', { retryAfterSeconds: 60 });
        }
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
      if (itens.length > 1) {
        const rlLoteIe = checkRateLimit(clientIp, maxReqs, 60000, itens.length - 1);
        if (ctx) ctx.__rl = { limit: maxReqs, remaining: rlLoteIe.remaining, resetAt: rlLoteIe.resetAt };
        if (!rlLoteIe.ok) return jsonError(429, 'Limite temporário de requisições excedido. Aguarde o período indicado em Retry-After.', { retryAfterSeconds: Math.max(1, Math.ceil((rlLoteIe.resetAt - Date.now()) / 1000)) });
        if (!isPro && !(await consumirBindingCpf(env, ctx, clientIp, false, itens.length - 1))) {
          if (ctx) ctx.__rl = { limit: 60, remaining: 0, resetAt: Date.now() + 60000 };
          return jsonError(429, 'Limite temporário de requisições excedido. Aguarde o período indicado em Retry-After.', { retryAfterSeconds: 60 });
        }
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

// X-RateLimit em toda resposta + erro estruturado (como no vivo v23).
// Erro mantém ok/error/valido (compat) e ganha code estável por status.
// OPTIONS (preflight) não consome cota: header mostra o limite público.
const CODIGOS_ERRO = { 400: 'INVALID_INPUT', 404: 'NOT_FOUND', 405: 'METHOD_NOT_ALLOWED', 413: 'PAYLOAD_TOO_LARGE', 414: 'URI_TOO_LONG', 415: 'UNSUPPORTED_MEDIA_TYPE', 422: 'VALIDATION_FAILED', 429: 'RATE_LIMITED', 500: 'INTERNAL_ERROR' };

async function finalizarResposta(request, ctx, res) {
  const headers = new Headers(res.headers);
  const rl = ctx && ctx.__rl;
  if (rl) {
    headers.set('X-RateLimit-Limit', String(rl.limit));
    headers.set('X-RateLimit-Remaining', String(Math.max(0, rl.remaining)));
    headers.set('X-RateLimit-Reset', String(Math.ceil(rl.resetAt / 1000)));
  } else if (!headers.has('X-RateLimit-Limit')) {
    headers.set('X-RateLimit-Limit', '60');
    headers.set('X-RateLimit-Remaining', '60');
    headers.set('X-RateLimit-Reset', String(Math.ceil((Date.now() + 60000) / 1000)));
  }
  headers.set('X-RateLimit-Scope', (ctx && ctx.__scope) || 'isolate-fallback');
  if (!headers.has('Access-Control-Expose-Headers')) {
    headers.set('Access-Control-Expose-Headers', 'X-RateLimit-Limit, X-RateLimit-Remaining, X-RateLimit-Reset, X-RateLimit-Scope, Retry-After');
  }
  if (res.status === 405 && !headers.has('Allow')) {
    headers.set('Allow', new URL(request.url).pathname.includes('/lote') ? 'POST, OPTIONS' : 'GET, POST, OPTIONS');
  }
  if (res.status >= 400 && !headers.has('Cache-Control')) headers.set('Cache-Control', 'no-store');
  if (res.status >= 400 && (headers.get('Content-Type') || '').includes('application/json')) {
    try {
      const obj = JSON.parse(await res.clone().text());
      if (obj && obj.ok === false && !obj.code) {
        obj.code = CODIGOS_ERRO[res.status] || 'ERROR';
        if (!obj.error && obj.motivo) obj.error = obj.motivo;
        return new Response(JSON.stringify(obj), { status: res.status, statusText: res.statusText, headers });
      }
    } catch (_) {}
  }
  return new Response(res.body, { status: res.status, statusText: res.statusText, headers });
}

export default {
  async fetch(request, env, ctx) {
    const ctx2 = ctx || {};
    ctx2.__scope = (env && env.RATE_LIMITER) ? 'colo' : 'isolate-fallback';
    let res;
    try {
      res = await workerInner.fetch(request, env, ctx2);
    } catch (_) {
      res = new Response(JSON.stringify({ ok: false, error: 'Erro interno temporário.' }),
        { status: 500, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
    }
    return finalizarResposta(request, ctx2, res);
  }
};
