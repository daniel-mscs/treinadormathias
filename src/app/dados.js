import { useSyncExternalStore } from 'react'
import {
  carregaAluno,
  carregaEquipe,
  carregaSite,
  mandaPedido,
  online,
  salvaAluno,
  salvaEquipe,
} from './banco'

// Dados da demonstração do site do personal (/).
// Tudo fica no navegador (localStorage): é um conceito pra mostrar o painel
// do personal e a área do aluno funcionando de ponta a ponta. Na versão de
// um cliente, isso vira tabelas no Supabase com RLS por personal/aluno.
// Abrindo o painel e a área do aluno em duas abas, uma vê a mudança da outra.
// mz-dados-v1: site do Mathias (serviços, caixa, contratos, configurações e
// login do painel). Dados antigos sem esses campos ganham o padrão (completa).
const CHAVE = 'mz-dados-v1'

// ids no formato do banco (uuid)
export const uid = () =>
  crypto.randomUUID
    ? crypto.randomUUID()
    : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
        const r = (Math.random() * 16) | 0
        return (c === 'x' ? r : (r & 3) | 8).toString(16)
      })
const dia = (d) => {
  const x = new Date()
  x.setDate(x.getDate() + d)
  return x.toISOString().slice(0, 10)
}
export const hoje = () => new Date().toISOString().slice(0, 10)

const ex = (nome, series, reps, carga, descanso, obs = '') => ({
  id: uid(),
  nome,
  series,
  reps,
  carga,
  descanso,
  obs,
})
const ref = (hora, nome, itens) => ({ id: uid(), hora, nome, itens })

// serviços (planos do site), caixa, contratos e configurações de exemplo
function extras() {
  const sv = (nome, preco, descricao, itens, destaque = false) => ({
    id: uid(),
    nome,
    preco,
    periodo: 'mês',
    descricao,
    itens,
    destaque,
    ativo: true,
  })
  const servicos = [
    sv('Consultoria online', 189, 'Treino no app, de onde você estiver.', [
      'Treino no app',
      'Ajuste a cada 15 dias',
      'Correção de técnica por vídeo',
      'Suporte no WhatsApp',
    ]),
    sv(
      'Presencial 2x',
      480,
      'Dois treinos por semana comigo do lado.',
      [
        '2 treinos guiados por semana',
        'Treino extra no app',
        'Avaliação mensal',
        'Área do aluno completa',
      ],
      true,
    ),
    sv(
      'Presencial 3x',
      640,
      'Acompanhamento de perto, três vezes por semana.',
      [
        '3 treinos guiados por semana',
        'Avaliação mensal',
        'Ajuste semanal',
        'Prioridade de horário',
      ],
    ),
  ]
  const mov = (d, tipo, valor, categoria, descricao, alunoId = '') => ({
    id: uid(),
    data: dia(d),
    tipo,
    valor,
    categoria,
    forma: 'Pix',
    descricao,
    alunoId,
  })
  return {
    servicos,
    caixa: [
      mov(-62, 'entrada', 640, 'Mensalidade', 'Camila · Presencial 3x', 'a1'),
      mov(-58, 'entrada', 189, 'Mensalidade', 'Lucas · Consultoria', 'a2'),
      mov(-55, 'saida', 120, 'Academia', 'Taxa da academia (exemplo)'),
      mov(-32, 'entrada', 640, 'Mensalidade', 'Camila · Presencial 3x', 'a1'),
      mov(-28, 'entrada', 189, 'Mensalidade', 'Lucas · Consultoria', 'a2'),
      mov(-26, 'saida', 120, 'Academia', 'Taxa da academia (exemplo)'),
      mov(-15, 'entrada', 150, 'Avaliação', 'Avaliação física (exemplo)'),
      mov(-1, 'entrada', 560, 'Mensalidade', 'Marina · Híbrido', 'a3'),
      mov(-1, 'saida', 59.9, 'Ferramentas', 'Internet (exemplo)'),
      mov(0, 'saida', 120, 'Academia', 'Taxa da academia (exemplo)'),
    ],
    contratos: [
      {
        id: uid(),
        alunoId: 'a1',
        servico: 'Presencial 3x',
        valor: 640,
        inicio: dia(-78),
        fim: dia(12),
        diaVenc: 10,
        status: 'ativo',
        obs: '',
      },
      {
        id: uid(),
        alunoId: 'a2',
        servico: 'Consultoria online',
        valor: 189,
        inicio: dia(-57),
        fim: dia(3),
        diaVenc: 5,
        status: 'ativo',
        obs: '',
      },
    ],
    config: configPadrao(),
    contas: [],
  }
}

export function configPadrao() {
  const h = (dia, abre, fecha, fechado = false) => ({
    dia,
    abre,
    fecha,
    fechado,
  })
  return {
    nome: 'Mathias Ziegler',
    whatsapp: '(48) 98868-1188',
    instagram: '',
    email: '',
    cidade: '',
    cref: '',
    lembretePesoDias: 7,
    avisoVencimentoDias: 30,
    // o que o Mathias acrescenta além das opções padrão
    objetivos: [],
    categorias: { entrada: [], saida: [] },
    horarios: [
      h('Segunda', '06:00', '21:00'),
      h('Terça', '06:00', '21:00'),
      h('Quarta', '06:00', '21:00'),
      h('Quinta', '06:00', '21:00'),
      h('Sexta', '06:00', '20:00'),
      h('Sábado', '08:00', '12:00'),
      h('Domingo', '', '', true),
    ],
  }
}

// garante os campos novos em dados salvos antes deles existirem
function completa(e) {
  const x = extras()
  for (const k of ['servicos', 'caixa', 'contratos', 'config'])
    if (!e[k]) e[k] = x[k]
  if (!e.portfolio) e.portfolio = []
  // login antigo (uma conta só) vira a lista de acessos
  if (!e.contas) e.contas = e.conta ? [{ nome: '', ...e.conta }] : []
  delete e.conta
  e.config = { ...configPadrao(), ...e.config }
  e.alunos.forEach((a) => {
    a.fotos = a.fotos || []
    a.medidas = a.medidas || []
  })
  return e
}

function semente() {
  return {
    alunos: [
      {
        id: 'a1',
        nome: 'Camila Rocha',
        codigo: 'K7M2QX',
        fone: '(48) 99999-0001',
        objetivo: 'Hipertrofia',
        modalidade: 'Presencial',
        plano: 'Presencial 3x',
        vence: dia(12),
        ativo: true,
        altura: 165,
        obs: 'Lombar sensível: sempre aquecer com mobilidade de quadril.',
        treinos: [
          {
            id: uid(),
            nome: 'A',
            foco: 'Força: terra e supino',
            exercicios: [
              ex(
                'Levantamento terra',
                4,
                '6-8',
                '60 kg',
                '2 min',
                'Coluna neutra, barra colada na perna',
              ),
              ex(
                'Supino reto',
                4,
                '8-10',
                '30 kg',
                '90 s',
                'Desce a barra até o peito, cotovelos a 45 graus',
              ),
              ex('Elevação pélvica', 4, '10', '80 kg', '90 s'),
              ex('Stiff com halteres', 3, '10-12', '2x16 kg', '90 s'),
              ex('Cadeira flexora', 3, '12-15', '35 kg', '60 s'),
              ex('Abdução na máquina', 3, '15', '45 kg', '45 s'),
            ],
          },
          {
            id: uid(),
            nome: 'B',
            foco: 'Costas e bíceps',
            exercicios: [
              ex('Barra fixa assistida', 4, '8', '-20 kg', '2 min'),
              ex('Remada curvada', 4, '8-10', '40 kg', '90 s'),
              ex('Puxada frente', 3, '10-12', '45 kg', '60 s'),
              ex('Rosca direta', 3, '10-12', '20 kg', '60 s'),
            ],
          },
          {
            id: uid(),
            nome: 'C',
            foco: 'Quadríceps e ombros',
            exercicios: [
              ex(
                'Agachamento livre',
                4,
                '6-8',
                '55 kg',
                '2 min',
                'Descer até a paralela',
              ),
              ex('Leg press 45', 3, '10-12', '160 kg', '90 s'),
              ex('Desenvolvimento com halteres', 3, '10', '2x12 kg', '90 s'),
              ex('Elevação lateral', 3, '15', '2x6 kg', '45 s'),
            ],
          },
        ],
        dieta: {
          kcal: 2100,
          prot: 130,
          carb: 240,
          gord: 65,
          agua: 2.5,
          obs: 'Sem lactose. Trocas livres dentro do mesmo grupo.',
          refeicoes: [
            ref(
              '07:00',
              'Café da manhã',
              '3 ovos mexidos, 2 fatias de pão integral, 1 banana',
            ),
            ref(
              '10:00',
              'Lanche',
              'Iogurte sem lactose, 30 g de aveia, morangos',
            ),
            ref(
              '12:30',
              'Almoço',
              '150 g de frango, 150 g de arroz, feijão, salada à vontade',
            ),
            ref(
              '16:00',
              'Pré-treino',
              '2 fatias de pão, pasta de amendoim, café',
            ),
            ref(
              '19:30',
              'Pós-treino',
              '150 g de patinho, 200 g de batata, legumes',
            ),
            ref('22:00', 'Ceia', 'Omelete de 2 ovos com espinafre'),
          ],
        },
        medidas: [
          { data: dia(-84), peso: 61.2, cintura: 72, gordura: 26 },
          { data: dia(-56), peso: 61.9, cintura: 71, gordura: 25 },
          { data: dia(-28), peso: 62.6, cintura: 70.5, gordura: 24 },
          { data: dia(-7), peso: 63.1, cintura: 70, gordura: 23.5 },
        ],
        estrategias: [
          {
            id: uid(),
            de: 'personal',
            feito: true,
            texto:
              'Progredir 2,5 kg no terra a cada 2 semanas mantendo a técnica.',
          },
          {
            id: uid(),
            de: 'personal',
            feito: false,
            texto: 'Dormir 7h ou mais: recuperação é metade do resultado.',
          },
          {
            id: uid(),
            de: 'personal',
            feito: false,
            texto: 'Proteína em todas as refeições (meta 130 g/dia).',
          },
          {
            id: uid(),
            de: 'aluno',
            feito: false,
            texto: 'Levar marmita às terças e quintas.',
          },
        ],
        registros: [
          { data: dia(-6), treino: 'A' },
          { data: dia(-4), treino: 'B' },
          { data: dia(-2), treino: 'C' },
        ],
      },
      {
        id: 'a2',
        nome: 'Lucas Ferraz',
        codigo: 'P4D8RN',
        fone: '(48) 99999-0002',
        objetivo: 'Emagrecimento',
        modalidade: 'Online',
        plano: 'Consultoria online',
        vence: dia(3),
        ativo: true,
        altura: 178,
        obs: 'Treina em academia de condomínio (halteres até 24 kg).',
        treinos: [
          {
            id: uid(),
            nome: 'A',
            foco: 'Corpo inteiro',
            exercicios: [
              ex('Agachamento goblet', 4, '12', '24 kg', '60 s'),
              ex('Supino com halteres', 4, '10-12', '2x20 kg', '60 s'),
              ex('Remada unilateral', 3, '12', '24 kg', '60 s'),
              ex(
                'Esteira intervalada',
                1,
                '20 min',
                '1 min forte / 1 leve',
                '-',
              ),
            ],
          },
          {
            id: uid(),
            nome: 'B',
            foco: 'Corpo inteiro + core',
            exercicios: [
              ex('Afundo alternado', 3, '12 cada', '2x14 kg', '60 s'),
              ex('Flexão de braço', 3, 'máx', 'corpo', '60 s'),
              ex('Prancha', 3, '40 s', '-', '30 s'),
              ex('Bike', 1, '25 min', 'zona 2', '-'),
            ],
          },
        ],
        dieta: {
          kcal: 2200,
          prot: 170,
          carb: 200,
          gord: 70,
          agua: 3.5,
          obs: 'Déficit leve. Fim de semana: 1 refeição livre.',
          refeicoes: [
            ref(
              '07:30',
              'Café da manhã',
              'Omelete de 3 ovos, 1 fatia de pão, café',
            ),
            ref(
              '12:00',
              'Almoço',
              '200 g de frango, 120 g de arroz, salada grande',
            ),
            ref('16:30', 'Lanche', 'Whey com água, 1 fruta'),
            ref(
              '20:00',
              'Jantar',
              '200 g de peixe, legumes, 100 g de batata-doce',
            ),
          ],
        },
        medidas: [
          { data: dia(-60), peso: 96.4, cintura: 104, gordura: 29 },
          { data: dia(-30), peso: 93.8, cintura: 101, gordura: 27.5 },
          { data: dia(-16), peso: 92.5, cintura: 99, gordura: 27 },
        ],
        estrategias: [
          {
            id: uid(),
            de: 'personal',
            feito: false,
            texto: '8 mil passos por dia (o relógio conta).',
          },
          {
            id: uid(),
            de: 'personal',
            feito: false,
            texto: 'Pesar toda segunda, em jejum, e registrar aqui.',
          },
        ],
        registros: [{ data: dia(-5), treino: 'A' }],
      },
      {
        id: 'a3',
        nome: 'Marina Alves',
        codigo: 'H3T9WZ',
        fone: '(48) 99999-0003',
        objetivo: 'Condicionamento',
        modalidade: 'Híbrido',
        plano: 'Híbrido',
        vence: dia(20),
        ativo: true,
        altura: 160,
        obs: 'Corre 5 km aos domingos.',
        treinos: [
          {
            id: uid(),
            nome: 'A',
            foco: 'Força geral',
            exercicios: [
              ex('Levantamento terra romeno', 3, '10', '30 kg', '90 s'),
              ex('Supino reto', 3, '10', '25 kg', '90 s'),
              ex('Puxada frente', 3, '12', '30 kg', '60 s'),
            ],
          },
        ],
        dieta: {
          kcal: 1900,
          prot: 110,
          carb: 230,
          gord: 55,
          agua: 2.5,
          obs: '',
          refeicoes: [
            ref('08:00', 'Café da manhã', 'Tapioca com ovo e queijo, café'),
            ref(
              '12:30',
              'Almoço',
              'Prato colorido: proteína, arroz, feijão, salada',
            ),
            ref('19:30', 'Jantar', 'Sopa de legumes com frango'),
          ],
        },
        medidas: [{ data: dia(-40), peso: 58, cintura: 68, gordura: 24 }],
        estrategias: [
          {
            id: uid(),
            de: 'personal',
            feito: false,
            texto: 'Carboidrato extra na noite antes da corrida.',
          },
        ],
        registros: [],
      },
    ],
    ...extras(),
    pedidos: [
      {
        id: uid(),
        data: dia(-1),
        nome: 'Pedro Henrique',
        fone: '(48) 99999-0101',
        objetivo: 'Hipertrofia',
        modalidade: 'Presencial',
        horario: 'Noite',
        obs: 'Nunca treinei com personal.',
        status: 'novo',
      },
    ],
  }
}

// --- loja simples com assinatura (useSyncExternalStore) ---
// Online (Supabase configurado): começa vazio e carrega do banco conforme quem
// usa: 'site' (visitante), 'equipe' (painel) ou 'aluno' (pelo código).
// Offline: dados de demonstração no navegador (localStorage).
const vazioOnline = () => ({
  alunos: [],
  pedidos: [],
  servicos: [],
  caixa: [],
  contratos: [],
  config: configPadrao(),
  contas: [],
  equipe: [],
  resultados: [],
  portfolio: [],
  pronto: { site: false, equipe: false, aluno: false },
})
let estado = online ? vazioOnline() : carrega()
export const modoOnline = online
let modo = 'site'
let codigoAluno = ''
const ouvintes = new Set()

function carrega() {
  try {
    const t = localStorage.getItem(CHAVE)
    if (t) return completa(JSON.parse(t))
  } catch {
    /* sem armazenamento: segue com a semente */
  }
  return completa(semente())
}
function salva() {
  if (online) return
  try {
    localStorage.setItem(CHAVE, JSON.stringify(estado))
  } catch {
    /* modo privado: só não persiste */
  }
}
function avisa() {
  ouvintes.forEach((f) => f())
}
try {
  addEventListener('storage', (e) => {
    if (online || e.key !== CHAVE) return
    estado = carrega()
    avisa()
  })
} catch {
  /* fora do navegador */
}

export function useLoja() {
  return useSyncExternalStore(
    (f) => {
      ouvintes.add(f)
      return () => ouvintes.delete(f)
    },
    () => estado,
  )
}

// muda o estado com uma função que recebe uma cópia (pode mutar a cópia).
// Online: a tela muda na hora e as diferenças vão pro banco em fila.
let fila = Promise.resolve()
export function muda(fn) {
  const antes = estado
  const copia = structuredClone(estado)
  fn(copia)
  estado = copia
  salva()
  avisa()
  if (!online) return marcaSalvo('ok')
  pendentes++
  marcaSalvo('salvando')
  fila = fila
    .then(() => manda(antes, copia))
    .then((ok) => {
      pendentes--
      if (!ok) falhou = true
      if (!pendentes) {
        marcaSalvo(falhou ? 'erro' : 'ok')
        falhou = false
      }
    })
}

// situação do salvamento automático (o painel mostra "Salvando..." / "Salvo")
let pendentes = 0
let falhou = false
let salvamento = { estado: 'ok', quando: 0 }
const ouvintesSalvo = new Set()
function marcaSalvo(e) {
  salvamento = { estado: e, quando: Date.now() }
  ouvintesSalvo.forEach((f) => f())
}
export function useSalvamento() {
  return useSyncExternalStore(
    (f) => {
      ouvintesSalvo.add(f)
      return () => ouvintesSalvo.delete(f)
    },
    () => salvamento,
  )
}

async function manda(antes, depois) {
  try {
    if (modo === 'equipe') await salvaEquipe(antes, depois)
    else if (modo === 'aluno') {
      const a = antes.alunos[0]
      const d = depois.alunos[0]
      if (a && d && a.id === d.id) await salvaAluno(codigoAluno, a, d)
    } else {
      const ids = new Set(antes.pedidos.map((p) => p.id))
      for (const p of depois.pedidos.filter((x) => !ids.has(x.id)))
        await mandaPedido(p)
    }
    return true
  } catch (e) {
    console.error(e)
    erro('Não deu pra salvar agora. Confira a internet e tente de novo.')
    // volta pro que está no banco
    if (modo === 'equipe') iniciaEquipe().catch(() => {})
    else if (modo === 'aluno') iniciaAluno(codigoAluno).catch(() => {})
    return false
  }
}

// aviso de erro na tela (Personal.jsx mostra)
export function erro(msg) {
  dispatchEvent(new CustomEvent('mz-erro', { detail: msg }))
}
// aviso de que deu certo (verde)
export function avisoOk(msg) {
  dispatchEvent(new CustomEvent('mz-erro', { detail: { msg, ok: true } }))
}

function coloca(parcial, chavePronto) {
  estado = {
    ...estado,
    ...parcial,
    config: { ...configPadrao(), ...(parcial.config || estado.config) },
    pronto: { ...estado.pronto, [chavePronto]: true },
  }
  avisa()
}

// visitante do site: serviços, configurações e antes e depois publicados
export async function iniciaSite() {
  if (!online || estado.pronto.site) return
  try {
    coloca(await carregaSite(), 'site')
  } catch (e) {
    console.error(e)
    coloca({}, 'site')
  }
}
// painel (depois do login)
export async function iniciaEquipe() {
  modo = 'equipe'
  coloca(await carregaEquipe(), 'equipe')
}
// área do aluno pelo código; devolve o id do aluno ou '' se não achou
export async function iniciaAluno(codigo) {
  const c = String(codigo || '')
    .trim()
    .toUpperCase()
  if (!c) return ''
  const r = await carregaAluno(c)
  if (!r) return ''
  modo = 'aluno'
  codigoAluno = c
  try {
    localStorage.setItem('mz-codigo', c)
  } catch {
    /* sem armazenamento */
  }
  coloca({ alunos: [r.aluno], config: r.config }, 'aluno')
  return r.aluno.id
}
export const codigoSalvo = () => {
  try {
    return localStorage.getItem('mz-codigo') || ''
  } catch {
    return ''
  }
}
export const codigoAtual = () => (modo === 'aluno' ? codigoAluno : null)
export const esqueceCodigo = () => {
  codigoAluno = ''
  try {
    localStorage.removeItem('mz-codigo')
  } catch {
    /* sem armazenamento */
  }
}
export function mudaAluno(id, fn) {
  muda((s) => {
    const a = s.alunos.find((x) => x.id === id)
    if (a) fn(a)
  })
}
export function restaura() {
  const contas = estado.contas // restaurar a demo não apaga os logins
  estado = completa(semente())
  estado.contas = contas
  salva()
  avisa()
}

export function novoAluno(dados) {
  const id = uid()
  muda((s) => {
    s.alunos.unshift({
      id,
      nome: dados.nome,
      codigo: novoCodigo(),
      fone: dados.fone || '',
      objetivo: dados.objetivo || 'Hipertrofia',
      modalidade: dados.modalidade || 'Presencial',
      plano: dados.plano || '',
      vence: dia(30),
      ativo: true,
      altura: 0,
      obs: dados.obs || '',
      treinos: [{ id: uid(), nome: 'A', foco: 'Adaptação', exercicios: [] }],
      dieta: {
        kcal: 0,
        prot: 0,
        carb: 0,
        gord: 0,
        agua: 2,
        obs: '',
        refeicoes: [],
      },
      medidas: [],
      estrategias: [],
      registros: [],
    })
  })
  return id
}

// --- contas ---
export const imc = (peso, alturaCm) =>
  peso && alturaCm ? peso / (alturaCm / 100) ** 2 : 0
export function faixaImc(v) {
  if (!v) return ''
  if (v < 18.5) return 'abaixo do peso'
  if (v < 25) return 'faixa saudável'
  if (v < 30) return 'sobrepeso'
  return 'obesidade'
}
export const dataBR = (iso) =>
  iso ? iso.slice(8, 10) + '/' + iso.slice(5, 7) + '/' + iso.slice(0, 4) : ''
export const diasDesde = (iso) =>
  iso
    ? Math.floor((Date.now() - new Date(iso + 'T12:00').getTime()) / 864e5)
    : 999
export const ultimaMedida = (a) => a.medidas[a.medidas.length - 1]

export const OBJETIVOS = [
  'Hipertrofia',
  'Emagrecimento',
  'Condicionamento',
  'Força',
  'Saúde e postura',
]
export const MODALIDADES = ['Presencial', 'Online', 'Híbrido']
// objetivos: os padrão + os que o Mathias criou
export const objetivosDe = (config) => [
  ...OBJETIVOS,
  ...(config?.objetivos || []).filter((o) => !OBJETIVOS.includes(o)),
]
// serviços de exemplo pra ele começar (ocultos e sem preço até ele revisar)
export function servicosExemplo() {
  const sv = (nome, descricao, itens, destaque = false) => ({
    id: uid(),
    nome,
    preco: '',
    periodo: 'mês',
    descricao,
    itens,
    destaque,
    ativo: false,
  })
  return [
    sv('Consultoria online', 'Treino no app, de onde você estiver.', [
      'Treino no app',
      'Ajuste a cada 15 dias',
      'Correção de técnica por vídeo',
      'Suporte no WhatsApp',
    ]),
    sv(
      'Presencial 2x',
      'Dois treinos por semana comigo do lado.',
      [
        '2 treinos guiados por semana',
        'Treino extra no app',
        'Avaliação mensal',
        'Área do aluno completa',
      ],
      true,
    ),
    sv('Presencial 3x', 'Acompanhamento de perto, três vezes por semana.', [
      '3 treinos guiados por semana',
      'Avaliação mensal',
      'Ajuste semanal',
      'Prioridade de horário',
    ]),
  ]
}

// navegação por hash: #/ site · #/alunos · #/painel · #/aluno/<id>
export const vai = (r) => (location.hash = r)

// aluno que entrou por último neste aparelho (o app instalado abre nele)
const CHAVE_ALUNO = 'mz-aluno'
// "Ver como aluno" no painel: marca na aba do navegador que o personal está
// olhando a área desse aluno (mostra "Voltar ao painel" e não vira login dele)
const CHAVE_PAINEL = 'mz-visto-do-painel'
export function marcaVistoDoPainel(id) {
  try {
    sessionStorage.setItem(CHAVE_PAINEL, id)
  } catch {
    /* modo privado */
  }
}
export function vistoDoPainel(id) {
  try {
    return !!id && sessionStorage.getItem(CHAVE_PAINEL) === id
  } catch {
    return false
  }
}
export function saiDoVistoPainel() {
  try {
    sessionStorage.removeItem(CHAVE_PAINEL)
  } catch {
    /* modo privado */
  }
}

export function lembra(id) {
  try {
    localStorage.setItem(CHAVE_ALUNO, id)
  } catch {
    /* modo privado */
  }
}
export function esquece() {
  try {
    localStorage.removeItem(CHAVE_ALUNO)
  } catch {
    /* modo privado */
  }
}
export function lembrado() {
  try {
    return localStorage.getItem(CHAVE_ALUNO)
  } catch {
    return null
  }
}

// código de acesso do aluno: 6 letras/números sem os que confundem (0/O, 1/I)
const LETRAS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
export function novoCodigo() {
  const usados = new Set((estado?.alunos || []).map((a) => a.codigo))
  let c
  do {
    const r = crypto.getRandomValues(new Uint32Array(6))
    c = Array.from(r, (n) => LETRAS[n % LETRAS.length]).join('')
  } while (usados.has(c))
  return c
}

export const reais = (v) =>
  (+v || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
export const mesAtual = () => hoje().slice(0, 7)
// link do WhatsApp a partir do número salvo nas configurações
export const linkZap = (fone, txt = '') =>
  `https://wa.me/55${String(fone || '').replace(/\D/g, '')}${txt ? '?text=' + encodeURIComponent(txt) : ''}`

// ---- login do painel (neste aparelho) ----
// Senha guardada só como hash SHA-256. Na versão com servidor, isso vira o
// login do Supabase; aqui protege o painel de quem pega o celular/PC.
async function hash(t) {
  const b = await crypto.subtle.digest(
    'SHA-256',
    new TextEncoder().encode('mz:' + t),
  )
  return Array.from(new Uint8Array(b), (x) =>
    x.toString(16).padStart(2, '0'),
  ).join('')
}
const limpa = (email) => email.trim().toLowerCase()
// cria um acesso novo ou troca a senha de um que já existe
export async function criaConta(email, senha, nome = '') {
  const h = await hash(senha)
  const em = limpa(email)
  muda((s) => {
    const c = s.contas.find((x) => x.email === em)
    if (c) c.hash = h
    else s.contas.push({ nome: nome.trim(), email: em, hash: h })
  })
}
export function apagaConta(email) {
  muda((s) => (s.contas = s.contas.filter((x) => x.email !== limpa(email))))
}
export async function confere(email, senha) {
  const c = estado.contas.find((x) => x.email === limpa(email))
  return !!c && c.hash === (await hash(senha))
}
const SESSAO = 'mz-sessao'
// guarda quem entrou (e-mail) só nesta aba/sessão
export function entra(email) {
  try {
    sessionStorage.setItem(SESSAO, limpa(email))
  } catch {
    /* sem armazenamento */
  }
}
export function sai() {
  try {
    sessionStorage.removeItem(SESSAO)
  } catch {
    /* sem armazenamento */
  }
}
export function quemEntrou() {
  try {
    return sessionStorage.getItem(SESSAO) || ''
  } catch {
    return ''
  }
}
export function logado() {
  const em = quemEntrou()
  return !!em && estado.contas.some((x) => x.email === em)
}
