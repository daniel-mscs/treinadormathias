import { useSyncExternalStore } from 'react'

// Dados da demonstração do site do personal (/).
// Tudo fica no navegador (localStorage): é um conceito pra mostrar o painel
// do personal e a área do aluno funcionando de ponta a ponta. Na versão de
// um cliente, isso vira tabelas no Supabase com RLS por personal/aluno.
// Abrindo o painel e a área do aluno em duas abas, uma vê a mudança da outra.
// v2: treino A da Camila com terra e supino (vídeos reais) no começo
const CHAVE = 'motriz-demo-v2'

export const uid = () => Math.random().toString(36).slice(2, 9)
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

function semente() {
  return {
    alunos: [
      {
        id: 'a1',
        nome: 'Camila Rocha',
        codigo: 'CAMILA',
        fone: '(55) 99999-0001',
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
        codigo: 'LUCAS',
        fone: '(55) 99999-0002',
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
        codigo: 'MARINA',
        fone: '(55) 99999-0003',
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
    pedidos: [
      {
        id: uid(),
        data: dia(-1),
        nome: 'Pedro Henrique',
        fone: '(55) 99999-0101',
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
let estado = carrega()
const ouvintes = new Set()

function carrega() {
  try {
    const t = localStorage.getItem(CHAVE)
    if (t) return JSON.parse(t)
  } catch {
    /* sem armazenamento: segue com a semente */
  }
  return semente()
}
function salva() {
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
    if (e.key !== CHAVE) return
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

// muda o estado com uma função que recebe uma cópia (pode mutar a cópia)
export function muda(fn) {
  const copia = structuredClone(estado)
  fn(copia)
  estado = copia
  salva()
  avisa()
}
export function mudaAluno(id, fn) {
  muda((s) => {
    const a = s.alunos.find((x) => x.id === id)
    if (a) fn(a)
  })
}
export function restaura() {
  estado = semente()
  salva()
  avisa()
}

export function novoAluno(dados) {
  const id = uid()
  muda((s) => {
    s.alunos.unshift({
      id,
      nome: dados.nome,
      codigo: (dados.codigo || dados.nome.split(' ')[0])
        .toUpperCase()
        .normalize('NFD')
        .replace(/[^A-Z0-9]/g, ''),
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

// navegação por hash: #/ site · #/alunos · #/painel · #/aluno/<id>
export const vai = (r) => (location.hash = r)

// aluno que entrou por último neste aparelho (o app instalado abre nele)
const CHAVE_ALUNO = 'motriz-aluno'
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
