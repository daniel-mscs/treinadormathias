// Worker do site do Mathias (Cloudflare). O site em si são arquivos estáticos
// (pasta dist, binding ASSETS); este código só atende /api/foto, que guarda as
// fotos de evolução dos alunos no R2 (bucket privado "mathias-fotos", binding
// FOTOS). Quem pode o quê é decidido pelo banco (Supabase, funções mz_):
//   POST   /api/foto?codigo=X&data=AAAA-MM-DD   aluno envia (pelo código)
//   POST   /api/foto?aluno=<id>&data=...        equipe envia (com o login)
//   GET    /api/foto/<chave>?c=X                aluno vê as próprias
//   GET    /api/foto/<chave>                    público (publicadas) ou equipe
//   DELETE /api/foto/<id>?codigo=X | com login  apaga do banco e do R2
//   POST   /api/foto?portfolio=1&data=...       equipe envia foto do portfólio
//   DELETE /api/foto/arquivo/<chave>            equipe apaga arquivo do portfólio
// Supabase: vem do build (worker/config.js, gerado pelo npm run build com
// VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY) ou do runtime da Cloudflare.

import * as CONFIG from './config.js'

const LIMITE = 1.5 * 1024 * 1024
const CHAVE = /^[a-f0-9-]{36}\.jpg$/
const ID = /^[a-f0-9-]{36}$/
const DATA = /^\d{4}-\d{2}-\d{2}$/

const resposta = (corpo, status = 200, extra = {}) =>
  new Response(typeof corpo === 'string' ? corpo : JSON.stringify(corpo), {
    status,
    headers: {
      'Content-Type':
        typeof corpo === 'string'
          ? 'text/plain; charset=utf-8'
          : 'application/json',
      'Cache-Control': 'no-store',
      ...extra,
    },
  })

// chamada ao Supabase com a chave pública + o login de quem pediu (se tiver)
async function supabase(
  env,
  caminho,
  { corpo, metodo = 'POST', auth, prefer } = {},
) {
  const r = await fetch(env.SUPABASE_URL + caminho, {
    method: metodo,
    headers: {
      apikey: env.SUPABASE_ANON_KEY,
      Authorization: auth || 'Bearer ' + env.SUPABASE_ANON_KEY,
      'Content-Type': 'application/json',
      ...(prefer ? { Prefer: prefer } : {}),
    },
    body: corpo === undefined ? undefined : JSON.stringify(corpo),
  })
  const texto = await r.text()
  let dados = null
  try {
    dados = texto ? JSON.parse(texto) : null
  } catch {
    dados = texto
  }
  return { ok: r.ok, status: r.status, dados }
}

// o Authorization só passa adiante se for um Bearer (login do Supabase)
const loginDe = (req) => {
  const a = req.headers.get('Authorization') || ''
  return /^Bearer [\w-]+\.[\w-]+\.[\w-]+$/.test(a) ? a : ''
}

// a equipe do Mathias (ou o dono da Nukze) está logada?
async function ehEquipe(env, auth) {
  if (!auth) return false
  const r = await supabase(env, '/rest/v1/rpc/mz_eh_equipe', {
    corpo: {},
    auth,
  })
  return r.ok && r.dados === true
}

async function lerJpeg(req) {
  const tamanho = +req.headers.get('Content-Length') || 0
  if (tamanho > LIMITE) return { erro: resposta('Foto grande demais.', 413) }
  const bytes = new Uint8Array(await req.arrayBuffer())
  if (bytes.length > LIMITE)
    return { erro: resposta('Foto grande demais.', 413) }
  if (!(bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff))
    return { erro: resposta('Envie uma foto JPEG.', 415) }
  return { bytes }
}

// portfólio: a equipe sobe o arquivo; o registro (mz_portfolio) o app grava
async function enviaPortfolio(req, env, url) {
  const data = url.searchParams.get('data') || ''
  if (!DATA.test(data)) return resposta('Data inválida.', 400)
  if (!(await ehEquipe(env, loginDe(req))))
    return resposta('Sem permissão.', 403)
  const { bytes, erro } = await lerJpeg(req)
  if (erro) return erro
  const chave = crypto.randomUUID() + '.jpg'
  await env.FOTOS.put(chave, bytes, {
    httpMetadata: { contentType: 'image/jpeg' },
  })
  return resposta({ chave, data }, 201)
}

async function apagaArquivo(req, env, chave) {
  if (!CHAVE.test(chave)) return resposta('Não encontrada.', 404)
  if (!(await ehEquipe(env, loginDe(req))))
    return resposta('Sem permissão.', 403)
  await env.FOTOS.delete(chave)
  return resposta({ ok: true })
}

async function envia(req, env, url) {
  if (url.searchParams.get('portfolio')) return enviaPortfolio(req, env, url)
  const codigo = url.searchParams.get('codigo')
  const alunoId = url.searchParams.get('aluno')
  const data = url.searchParams.get('data') || ''
  const auth = loginDe(req)
  if (!DATA.test(data)) return resposta('Data inválida.', 400)
  if (!codigo && !(alunoId && ID.test(alunoId) && auth))
    return resposta('Sem permissão.', 403)
  const tamanho = +req.headers.get('Content-Length') || 0
  if (tamanho > LIMITE) return resposta('Foto grande demais.', 413)
  const bytes = new Uint8Array(await req.arrayBuffer())
  if (bytes.length > LIMITE) return resposta('Foto grande demais.', 413)
  // só JPEG de verdade (começa com FF D8 FF)
  if (!(bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff))
    return resposta('Envie uma foto JPEG.', 415)

  const chave = crypto.randomUUID() + '.jpg'
  await env.FOTOS.put(chave, bytes, {
    httpMetadata: { contentType: 'image/jpeg' },
  })
  // registra no banco; se o banco recusar, apaga o arquivo
  let r
  if (codigo) {
    r = await supabase(env, '/rest/v1/rpc/mz_aluno_foto', {
      corpo: { p_codigo: codigo, p_data: data, p_chave: chave },
    })
    if (r.ok) r.dados = { id: r.dados, data, chave, de: 'aluno' }
  } else {
    r = await supabase(env, '/rest/v1/mz_fotos', {
      corpo: { aluno_id: alunoId, data, chave, de: 'personal' },
      auth,
      prefer: 'return=representation',
    })
    if (r.ok) {
      const f = r.dados?.[0]
      r.dados = f ? { id: f.id, data: f.data, chave: f.chave, de: f.de } : null
      r.ok = !!f
    }
  }
  if (!r.ok || !r.dados?.id) {
    await env.FOTOS.delete(chave)
    return resposta('Não deu pra salvar a foto.', r.status === 400 ? 400 : 403)
  }
  return resposta(r.dados, 201)
}

async function entrega(req, env, chave, url) {
  if (!CHAVE.test(chave)) return resposta('Não encontrada.', 404)
  const codigo = url.searchParams.get('c')
  const auth = loginDe(req)
  const r = await supabase(env, '/rest/v1/rpc/mz_foto_pode', {
    corpo: { p_chave: chave, p_codigo: codigo || null },
    auth: auth || undefined,
  })
  if (!r.ok || r.dados !== true) return resposta('Sem permissão.', 403)
  const obj = await env.FOTOS.get(chave)
  if (!obj) return resposta('Não encontrada.', 404)
  return new Response(obj.body, {
    headers: {
      'Content-Type': 'image/jpeg',
      // cada pessoa guarda no próprio aparelho; nada em cache compartilhado
      'Cache-Control': 'private, max-age=3600',
      'X-Content-Type-Options': 'nosniff',
    },
  })
}

async function apaga(req, env, id, url) {
  if (!ID.test(id)) return resposta('Não encontrada.', 404)
  const codigo = url.searchParams.get('codigo')
  const auth = loginDe(req)
  let chave = null
  if (codigo) {
    const r = await supabase(env, '/rest/v1/rpc/mz_aluno_apaga_foto', {
      corpo: { p_codigo: codigo, p_foto: id },
    })
    chave = r.ok ? r.dados : null
  } else if (auth) {
    const r = await supabase(env, '/rest/v1/mz_fotos?id=eq.' + id, {
      metodo: 'DELETE',
      auth,
      prefer: 'return=representation',
    })
    chave = r.ok ? r.dados?.[0]?.chave : null
  }
  if (!chave || !CHAVE.test(chave)) return resposta('Sem permissão.', 403)
  await env.FOTOS.delete(chave)
  return resposta({ ok: true })
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url)
    if (!url.pathname.startsWith('/api/foto')) return env.ASSETS.fetch(req)
    // runtime da Cloudflare, ou os nomes com VITE_, ou o que veio do build
    // (worker/config.js, gerado com as variáveis do build do site)
    env = {
      ...env,
      SUPABASE_URL:
        env.SUPABASE_URL || env.VITE_SUPABASE_URL || CONFIG.SUPABASE_URL,
      SUPABASE_ANON_KEY:
        env.SUPABASE_ANON_KEY ||
        env.VITE_SUPABASE_ANON_KEY ||
        CONFIG.SUPABASE_ANON_KEY,
    }
    const falta = [
      !env.SUPABASE_URL && 'SUPABASE_URL',
      !env.SUPABASE_ANON_KEY && 'SUPABASE_ANON_KEY',
      !env.FOTOS && 'R2 (FOTOS)',
    ].filter(Boolean)
    if (falta.length)
      return resposta('Fotos não configuradas. Falta: ' + falta.join(', '), 503)
    try {
      const resto = url.pathname.slice('/api/foto'.length).replace(/^\//, '')
      if (req.method === 'POST' && !resto) return await envia(req, env, url)
      if (req.method === 'GET' && resto)
        return await entrega(req, env, resto, url)
      if (req.method === 'DELETE' && resto.startsWith('arquivo/'))
        return await apagaArquivo(req, env, resto.slice('arquivo/'.length))
      if (req.method === 'DELETE' && resto)
        return await apaga(req, env, resto, url)
      return resposta('Não encontrado.', 404)
    } catch (e) {
      console.error(e)
      return resposta('Erro no servidor.', 500)
    }
  },
}
