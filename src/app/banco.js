import { createClient } from '@supabase/supabase-js'

// Ligação com o Supabase (banco das empresas, tabelas mz_). Sem as variáveis
// VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY o app fica no modo demonstração
// (dados no navegador). A chave anon é pública; a segurança está nas regras
// (RLS) e nas funções mz_ do banco (ver supabase/01-mathias.sql).
const url = import.meta.env.VITE_SUPABASE_URL
const chave = import.meta.env.VITE_SUPABASE_ANON_KEY

export const db =
  url && chave
    ? createClient(url, chave, {
        auth: { persistSession: true, storageKey: 'mz-auth' },
      })
    : null
export const online = !!db

// ---------------- tradução app <-> banco ----------------
const vazio = (v) => (v === '' || v === undefined ? null : v)

export const deServico = (r) => ({
  id: r.id,
  nome: r.nome,
  preco: r.preco === null ? '' : +r.preco,
  periodo: r.periodo,
  descricao: r.descricao,
  itens: r.itens || [],
  destaque: r.destaque,
  ativo: r.ativo,
})
const praServico = (x, i) => ({
  id: x.id,
  nome: x.nome || 'Serviço',
  preco: x.preco === '' ? null : +x.preco || 0,
  periodo: x.periodo || 'mês',
  descricao: x.descricao || '',
  itens: (x.itens || []).filter((t) => String(t).trim()),
  destaque: !!x.destaque,
  ativo: !!x.ativo,
  ordem: i,
})

export const deContrato = (r) => ({
  id: r.id,
  alunoId: r.aluno_id,
  servico: r.servico,
  valor: +r.valor,
  inicio: r.inicio,
  fim: r.fim,
  diaVenc: r.dia_venc,
  status: r.status,
  obs: r.obs,
})
const praContrato = (x) => ({
  id: x.id,
  aluno_id: x.alunoId,
  servico: x.servico,
  valor: +x.valor || 0,
  inicio: x.inicio,
  fim: x.fim,
  dia_venc: +x.diaVenc || 10,
  status: x.status,
  obs: x.obs || '',
})

export const deCaixa = (r) => ({
  id: r.id,
  data: r.data,
  tipo: r.tipo,
  valor: +r.valor,
  categoria: r.categoria,
  forma: r.forma,
  descricao: r.descricao,
  alunoId: r.aluno_id || '',
})
const praCaixa = (x) => ({
  id: x.id,
  data: x.data,
  tipo: x.tipo,
  valor: Math.abs(+x.valor || 0),
  categoria: x.categoria || 'Outros',
  forma: x.forma || 'Pix',
  descricao: x.descricao || '',
  aluno_id: vazio(x.alunoId),
})

export const dePedido = (r) => ({
  id: r.id,
  data: String(r.criado_em).slice(0, 10),
  nome: r.nome,
  fone: r.fone,
  objetivo: r.objetivo,
  modalidade: r.modalidade,
  horario: r.horario,
  obs: r.obs,
  status: r.status,
})
const praPedido = (x) => ({
  id: x.id,
  nome: x.nome,
  fone: x.fone,
  objetivo: x.objetivo || '',
  modalidade: x.modalidade || '',
  horario: x.horario || '',
  obs: x.obs || '',
  status: x.status || 'novo',
})

const DIETA = {
  kcal: 0,
  prot: 0,
  carb: 0,
  gord: 0,
  agua: 2,
  obs: '',
  refeicoes: [],
  mostrar: false, // aba Dieta na área do aluno (o personal liga por aluno)
}

// aluno do banco (linha + medidas, registros e fotos) pro formato do app
export function deAluno(r, medidas = [], registros = [], fotos = []) {
  return {
    id: r.id,
    nome: r.nome,
    codigo: r.codigo || '',
    fone: r.fone,
    objetivo: r.objetivo,
    modalidade: r.modalidade,
    plano: r.plano,
    vence: r.vence || '',
    ativo: r.ativo,
    altura: r.altura === null || r.altura === undefined ? 0 : +r.altura,
    obs: r.obs,
    treinos: r.treinos || [],
    dieta: { ...DIETA, ...(r.dieta || {}) },
    estrategias: r.estrategias || [],
    autorizaFotos: !!r.autoriza_fotos,
    ad: r.ad || {},
    nascimento: r.nascimento || '',
    medidas: medidas
      .map(({ aluno_id: _a, id: _i, ...m }) => m) // eslint-disable-line no-unused-vars
      .sort((a, b) => a.data.localeCompare(b.data)),
    registros: registros
      .map((x) => ({
        id: x.id,
        data: x.data,
        treino: x.treino,
        duracao: x.duracao ?? undefined,
        series: x.series ?? undefined,
        guiado: !!x.guiado,
      }))
      .sort((a, b) => a.data.localeCompare(b.data)),
    fotos: fotos
      .map((f) => ({ id: f.id, data: f.data, chave: f.chave, de: f.de }))
      .sort((a, b) => a.data.localeCompare(b.data)),
  }
}
const praAluno = (a) => ({
  id: a.id,
  nome: a.nome || 'Aluno',
  codigo: a.codigo,
  fone: a.fone || '',
  objetivo: a.objetivo || '',
  modalidade: a.modalidade || '',
  plano: a.plano || '',
  vence: vazio(a.vence),
  ativo: a.ativo !== false,
  altura: +a.altura || null,
  obs: a.obs || '',
  treinos: a.treinos || [],
  dieta: a.dieta || {},
  estrategias: a.estrategias || [],
  autoriza_fotos: !!a.autorizaFotos,
  ad: a.ad || {},
  // só manda quando tem: antes do SQL 05 rodar, a coluna não existe
  ...(a.nascimento ? { nascimento: a.nascimento } : {}),
})
// medida do app ({data, peso, cintura...}) -> valores do banco
const valoresMedida = ({ data: _d, ...v }) => v // eslint-disable-line no-unused-vars

const falha = (error) => {
  if (error) throw error
}

export const dePortfolio = (r) => ({
  id: r.id,
  antes: { chave: r.antes_chave, data: r.antes_data || '' },
  depois: { chave: r.depois_chave, data: r.depois_data || '' },
  objetivo: r.objetivo,
  legenda: r.legenda,
  semRosto: r.sem_rosto,
  corteAntes: r.corte_antes ?? 100,
  corteDepois: r.corte_depois ?? 100,
  autorizado: r.autorizado,
  publicar: r.publicar,
})
const praPortfolio = (x, i) => ({
  id: x.id,
  antes_chave: x.antes.chave,
  antes_data: vazio(x.antes.data),
  depois_chave: x.depois.chave,
  depois_data: vazio(x.depois.data),
  objetivo: x.objetivo || '',
  legenda: x.legenda || '',
  sem_rosto: !!x.semRosto,
  // só manda o corte quando foi mexido (funciona antes do SQL 04 rodar)
  ...(x.corteAntes != null && x.corteAntes !== 100
    ? { corte_antes: x.corteAntes }
    : {}),
  ...(x.corteDepois != null && x.corteDepois !== 100
    ? { corte_depois: x.corteDepois }
    : {}),
  autorizado: !!x.autorizado,
  publicar: !!(x.publicar && x.autorizado),
  ordem: i,
})

// ---------------- carregar ----------------
// site (qualquer visitante): serviços ativos, configurações e resultados
export async function carregaSite() {
  const [sv, cf, rs] = await Promise.all([
    db.from('mz_servicos').select('*').eq('ativo', true).order('ordem'),
    db.from('mz_config').select('dados').eq('id', 1).maybeSingle(),
    db.rpc('mz_resultados'),
  ])
  falha(sv.error)
  return {
    servicos: (sv.data || []).map(deServico),
    config: cf.data?.dados || {},
    resultados: rs.error ? [] : rs.data || [],
  }
}

// painel: tudo do Mathias (o banco só entrega se for da equipe)
export async function carregaEquipe() {
  const q = (t, ordem) => {
    const c = db.from(t).select('*')
    return ordem ? c.order(ordem) : c
  }
  const [al, me, re, fo, sv, ct, cx, pe, cf, eq, pf] = await Promise.all([
    q('mz_alunos', 'criado_em'),
    q('mz_medidas'),
    q('mz_registros'),
    db.from('mz_fotos').select('id, aluno_id, data, chave, de'),
    q('mz_servicos', 'ordem'),
    q('mz_contratos'),
    q('mz_caixa', 'data'),
    db.from('mz_pedidos').select('*').order('criado_em', { ascending: false }),
    db.from('mz_config').select('dados').eq('id', 1).maybeSingle(),
    db.from('mz_equipe').select('user_id, nome, email').order('criado_em'),
    db.from('mz_portfolio').select('*').order('ordem'),
  ])
  for (const r of [al, me, re, fo, sv, ct, cx, pe, eq]) falha(r.error)
  const doAluno = (lista, id) => lista.filter((x) => x.aluno_id === id)
  return {
    alunos: al.data
      .map((a) =>
        deAluno(
          a,
          doAluno(me.data, a.id).map((m) => ({ data: m.data, ...m.valores })),
          doAluno(re.data, a.id),
          doAluno(fo.data, a.id),
        ),
      )
      .reverse(),
    servicos: sv.data.map(deServico),
    contratos: ct.data.map(deContrato),
    caixa: cx.data.map(deCaixa),
    pedidos: pe.data.map(dePedido),
    config: cf.data?.dados || {},
    equipe: eq.data,
    // sem a tabela (SQL 03 ainda não rodado) o portfólio próprio fica vazio
    portfolio: pf.error ? [] : pf.data.map(dePortfolio),
  }
}

// área do aluno pelo código
export async function carregaAluno(codigo) {
  const { data, error } = await db.rpc('mz_aluno', { p_codigo: codigo })
  falha(error)
  if (!data) return null
  return {
    aluno: deAluno(
      { ...data.aluno, codigo },
      data.medidas,
      data.registros,
      data.fotos,
    ),
    config: data.config || {},
  }
}

// ---------------- salvar (só o que mudou) ----------------
const igual = (a, b) => JSON.stringify(a) === JSON.stringify(b)

// compara duas listas pelo id: grava as novas/alteradas e apaga as que sumiram
export async function sincTabela(tabela, antes, depois) {
  const mapa = new Map(antes.map((x) => [x.id, x]))
  const muda = depois.filter((x) => !igual(mapa.get(x.id), x))
  const ficam = new Set(depois.map((x) => x.id))
  const saem = antes.filter((x) => !ficam.has(x.id)).map((x) => x.id)
  if (muda.length) falha((await db.from(tabela).upsert(muda)).error)
  if (saem.length) falha((await db.from(tabela).delete().in('id', saem)).error)
}

const semExtras = ({ medidas: _m, registros: _r, fotos: _f, ...a }) => a // eslint-disable-line no-unused-vars

// painel: compara o estado antes/depois e manda as diferenças pro banco
export async function salvaEquipe(antes, depois) {
  if (!igual(antes.config, depois.config))
    falha(
      (await db.from('mz_config').upsert({ id: 1, dados: depois.config }))
        .error,
    )
  await sincTabela(
    'mz_servicos',
    antes.servicos.map(praServico),
    depois.servicos.map(praServico),
  )
  // alunos antes de contratos e caixa (que apontam pra eles)
  await sincTabela(
    'mz_alunos',
    antes.alunos.map((a) => praAluno(semExtras(a))),
    depois.alunos.map((a) => praAluno(semExtras(a))),
  )
  for (const a of depois.alunos) {
    const velho = antes.alunos.find((x) => x.id === a.id)
    await sincMedidas(a.id, velho?.medidas || [], a.medidas || [])
    await sincRegistros(a.id, velho?.registros || [], a.registros || [])
  }
  await sincTabela(
    'mz_contratos',
    antes.contratos.map(praContrato),
    depois.contratos.map(praContrato),
  )
  await sincTabela(
    'mz_caixa',
    antes.caixa.map(praCaixa),
    depois.caixa.map(praCaixa),
  )
  if (!igual(antes.portfolio, depois.portfolio))
    await sincTabela(
      'mz_portfolio',
      (antes.portfolio || []).map(praPortfolio),
      (depois.portfolio || []).map(praPortfolio),
    )
  await sincTabela(
    'mz_pedidos',
    antes.pedidos.map(praPedido),
    depois.pedidos.map(praPedido),
  )
}

async function sincMedidas(alunoId, antes, depois) {
  const mapa = new Map(antes.map((m) => [m.data, m]))
  const muda = depois
    .filter((m) => !igual(mapa.get(m.data), m))
    .map((m) => ({
      aluno_id: alunoId,
      data: m.data,
      valores: valoresMedida(m),
    }))
  const ficam = new Set(depois.map((m) => m.data))
  const saem = antes.filter((m) => !ficam.has(m.data)).map((m) => m.data)
  if (muda.length)
    falha(
      (
        await db
          .from('mz_medidas')
          .upsert(muda, { onConflict: 'aluno_id,data' })
      ).error,
    )
  if (saem.length)
    falha(
      (
        await db
          .from('mz_medidas')
          .delete()
          .eq('aluno_id', alunoId)
          .in('data', saem)
      ).error,
    )
}

async function sincRegistros(alunoId, antes, depois) {
  const ids = new Set(antes.map((r) => r.id))
  const novos = depois
    .filter((r) => !ids.has(r.id))
    .map((r) => ({
      id: r.id,
      aluno_id: alunoId,
      data: r.data,
      treino: String(r.treino).slice(0, 20),
      duracao: r.duracao ?? null,
      series: r.series ?? null,
      guiado: !!r.guiado,
    }))
  if (novos.length) falha((await db.from('mz_registros').insert(novos)).error)
}

// aluno: só o que ele pode mudar, pelas funções do banco (com o código)
export async function salvaAluno(codigo, antes, depois) {
  const rpc = async (f, args) =>
    falha((await db.rpc(f, { p_codigo: codigo, ...args })).error)
  const porData = new Map(antes.medidas.map((m) => [m.data, m]))
  let alturaFeita = (+depois.altura || 0) === (+antes.altura || 0)
  for (const m of depois.medidas) {
    const velho = porData.get(m.data)
    if (igual(velho, m)) continue
    // manda só os valores novos ou alterados daquele dia
    const v = valoresMedida(m)
    const novos = Object.fromEntries(
      Object.entries(v).filter(([k, x]) => !velho || velho[k] !== x),
    )
    await rpc('mz_aluno_medida', {
      p_data: m.data,
      p_valores: novos,
      p_altura: alturaFeita ? null : +depois.altura || null,
    })
    alturaFeita = true
  }
  if (!alturaFeita)
    await rpc('mz_aluno_medida', {
      p_data: new Date().toISOString().slice(0, 10),
      p_valores: {},
      p_altura: +depois.altura || null,
    })
  const ids = new Set(antes.registros.map((r) => r.id))
  for (const r of depois.registros.filter((x) => !ids.has(x.id)))
    await rpc('mz_aluno_treino', {
      p_treino: r.treino,
      p_duracao: r.duracao ?? null,
      p_series: r.series ?? null,
      p_guiado: !!r.guiado,
    })
  if (!igual(antes.estrategias, depois.estrategias))
    await rpc('mz_aluno_metas', { p_estrategias: depois.estrategias })
  if (antes.autorizaFotos !== depois.autorizaFotos)
    await rpc('mz_aluno_autoriza', { p_sim: !!depois.autorizaFotos })
  if (depois.nascimento && antes.nascimento !== depois.nascimento)
    await rpc('mz_aluno_nascimento', { p_data: depois.nascimento })
}

// site: pedido "Quero ser aluno" (o visitante só cria, não lê)
export async function mandaPedido(p) {
  falha((await db.from('mz_pedidos').insert(praPedido(p))).error)
}

// ---------------- fotos (Cloudflare R2, pelo worker do site) ----------------
async function cabecalhoEquipe() {
  const { data } = await db.auth.getSession()
  const t = data.session?.access_token
  return t ? { Authorization: 'Bearer ' + t } : {}
}

// explica por que o envio falhou (com o código do servidor, pro suporte)
async function motivo(r) {
  const t = (await r.text().catch(() => '')).trim()
  // resposta em HTML = o worker das fotos não está no ar
  const texto =
    !t || t.startsWith('<')
      ? 'O envio de fotos ainda não está ativo no servidor.'
      : t
  return `Não deu pra enviar a foto: ${texto} (erro ${r.status})`
}

// sobe a foto (jpeg) e devolve {id, data, chave, de}
export async function enviaFoto({ codigo, alunoId, data, blob }) {
  const q = new URLSearchParams({ data })
  if (codigo) q.set('codigo', codigo)
  else q.set('aluno', alunoId)
  const r = await fetch('/api/foto?' + q, {
    method: 'POST',
    headers: {
      'Content-Type': 'image/jpeg',
      ...(codigo ? {} : await cabecalhoEquipe()),
    },
    body: blob,
  })
  if (!r.ok) throw new Error(await motivo(r))
  return r.json()
}

// portfólio: só o arquivo (o registro vai pelo mz_portfolio)
export async function enviaArquivo(blob, data) {
  const r = await fetch('/api/foto?portfolio=1&data=' + data, {
    method: 'POST',
    headers: { 'Content-Type': 'image/jpeg', ...(await cabecalhoEquipe()) },
    body: blob,
  })
  if (!r.ok) throw new Error(await motivo(r))
  return r.json()
}
export async function apagaArquivo(chave) {
  await fetch('/api/foto/arquivo/' + chave, {
    method: 'DELETE',
    headers: await cabecalhoEquipe(),
  })
}

export async function apagaFoto({ codigo, foto }) {
  const q = codigo ? '?codigo=' + encodeURIComponent(codigo) : ''
  const r = await fetch('/api/foto/' + foto.id + q, {
    method: 'DELETE',
    headers: codigo ? {} : await cabecalhoEquipe(),
  })
  if (!r.ok) throw new Error('Não deu pra apagar a foto.')
}

// endereço da imagem: o aluno e o público usam direto; a equipe precisa
// mandar o login, então baixa e cria um endereço local (cache)
const cache = new Map()
export async function srcFoto(f, codigo) {
  if (f.img) return f.img
  if (codigo !== undefined && codigo !== null)
    return `/api/foto/${f.chave}${codigo ? '?c=' + encodeURIComponent(codigo) : ''}`
  if (cache.has(f.chave)) return cache.get(f.chave)
  const r = await fetch('/api/foto/' + f.chave, {
    headers: await cabecalhoEquipe(),
  })
  if (!r.ok) return ''
  const u = URL.createObjectURL(await r.blob())
  cache.set(f.chave, u)
  return u
}

// ---------------- login do painel ----------------
export async function entraEquipe(email, senha) {
  const { error } = await db.auth.signInWithPassword({
    email: email.trim().toLowerCase(),
    password: senha,
  })
  if (error) return 'E-mail ou senha errados.'
  const eq = await db.rpc('mz_eh_equipe')
  if (!eq.data) {
    await db.auth.signOut()
    return 'Esse login não tem acesso ao painel do Mathias.'
  }
  return ''
}
export async function sessaoEquipe() {
  const { data } = await db.auth.getSession()
  if (!data.session) return null
  const eq = await db.rpc('mz_eh_equipe')
  return eq.data ? data.session : null
}
export const saiEquipe = () => db.auth.signOut()
export async function trocaSenha(nova) {
  const { error } = await db.auth.updateUser({ password: nova })
  return error ? 'Não deu pra trocar a senha: ' + error.message : ''
}
export async function removeEquipe(userId) {
  falha((await db.from('mz_equipe').delete().eq('user_id', userId)).error)
}
