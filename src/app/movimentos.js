// Biblioteca de movimentos animados (o "GIF" de cada exercício).
// Boneco de perfil, desenhado por código: cada movimento tem duas poses (A e B)
// e a animação vai e volta entre elas, em loop, como um GIF.
//
// Ângulos em graus, absolutos, medidos a partir de "pra baixo":
//   0 = pra baixo, 90 = pra frente (direita), 180 = pra cima, -90 = pra trás.
// Segmentos: t (tronco, do quadril ao ombro), th/sh (coxa e canela da perna da
// frente), th2/sh2 (perna de trás), ua/fa (braço e antebraço), ua2/fa2 (braço de trás).
// Âncora: pé (tornozelo fixo no chão) ou quadril (posição dada na pose).
import { CATALOGO } from './catalogo'

export const MEDIDAS = { T: 50, UA: 25, FA: 24, TH: 36, SH: 36, CAB: 9 }
export const CHAO = 172

const em_pe = { anc: 'pe', p: [100, 166], t: 180, th: 0, sh: 0, ua: 0, fa: 0 }

export const MOVIMENTOS = {
  terra: {
    nome: 'Levantamento terra',
    eq: 'barra',
    A: { anc: 'pe', p: [100, 166], t: 130, th: 85, sh: -20, ua: 0, fa: 0 },
    B: { ...em_pe },
  },
  stiff: {
    nome: 'Stiff / terra romeno',
    eq: 'barra',
    A: { anc: 'pe', p: [100, 166], t: 92, th: 20, sh: -8, ua: 0, fa: 0 },
    B: { anc: 'pe', p: [100, 166], t: 180, th: 6, sh: -6, ua: 0, fa: 0 },
  },
  agachamento: {
    nome: 'Agachamento',
    eq: 'barra-costas',
    A: { anc: 'pe', p: [100, 166], t: 180, th: 0, sh: 0, ua: -40, fa: 150 },
    B: { anc: 'pe', p: [100, 166], t: 140, th: 88, sh: -32, ua: -60, fa: 130 },
  },
  goblet: {
    nome: 'Agachamento com halter',
    eq: 'halter',
    A: { anc: 'pe', p: [100, 166], t: 180, th: 0, sh: 0, ua: 20, fa: 170 },
    B: { anc: 'pe', p: [100, 166], t: 152, th: 86, sh: -30, ua: 55, fa: 175 },
  },
  afundo: {
    nome: 'Afundo / passada',
    eq: 'halter',
    A: {
      anc: 'pe',
      p: [112, 166],
      t: 180,
      th: 8,
      sh: -4,
      th2: -14,
      sh2: -14,
      ua: 0,
      fa: 0,
    },
    B: {
      anc: 'pe',
      p: [112, 166],
      t: 176,
      th: 80,
      sh: -12,
      th2: -22,
      sh2: -82,
      ua: 0,
      fa: 0,
    },
  },
  legpress: {
    nome: 'Leg press',
    eq: 'plataforma',
    banco: [
      [40, 150],
      [96, 128],
      [92, 120],
      [34, 140],
    ],
    A: {
      anc: 'quadril',
      p: [78, 128],
      t: -122,
      th: 150,
      sh: 58,
      ua: 40,
      fa: 80,
    },
    B: {
      anc: 'quadril',
      p: [78, 128],
      t: -122,
      th: 118,
      sh: 116,
      ua: 40,
      fa: 80,
    },
  },
  extensora: {
    nome: 'Cadeira extensora',
    banco: [
      [52, 132],
      [104, 132],
      [104, 140],
      [52, 140],
      [52, 132],
      [48, 78],
      [56, 78],
      [60, 132],
    ],
    A: { anc: 'quadril', p: [70, 128], t: 172, th: 90, sh: -8, ua: 20, fa: 60 },
    B: { anc: 'quadril', p: [70, 128], t: 172, th: 90, sh: 86, ua: 20, fa: 60 },
  },
  flexora: {
    nome: 'Cadeira flexora',
    banco: [
      [52, 132],
      [104, 132],
      [104, 140],
      [52, 140],
      [52, 132],
      [48, 78],
      [56, 78],
      [60, 132],
    ],
    A: { anc: 'quadril', p: [70, 128], t: 172, th: 90, sh: 84, ua: 20, fa: 60 },
    B: {
      anc: 'quadril',
      p: [70, 128],
      t: 172,
      th: 90,
      sh: -14,
      ua: 20,
      fa: 60,
    },
  },
  abducao: {
    nome: 'Abdução / adução',
    banco: [
      [52, 132],
      [104, 132],
      [104, 140],
      [52, 140],
      [52, 132],
      [48, 78],
      [56, 78],
      [60, 132],
    ],
    A: {
      anc: 'quadril',
      p: [70, 128],
      t: 172,
      th: 90,
      sh: 0,
      th2: 90,
      sh2: 0,
      ua: 20,
      fa: 60,
    },
    B: {
      anc: 'quadril',
      p: [70, 128],
      t: 172,
      th: 78,
      sh: 0,
      th2: 102,
      sh2: 0,
      ua: 20,
      fa: 60,
    },
  },
  pelvica: {
    nome: 'Elevação pélvica',
    eq: 'barra',
    banco: [
      [30, 120],
      [64, 120],
      [64, 128],
      [30, 128],
    ],
    A: { anc: 'pe', p: [140, 166], t: -112, th: 46, sh: 14, ua: 74, fa: 74 },
    B: { anc: 'pe', p: [140, 166], t: -92, th: 90, sh: 0, ua: 88, fa: 88 },
  },
  panturrilha: {
    nome: 'Panturrilha em pé',
    eq: 'halter',
    pontaPe: true,
    A: { anc: 'quadril', p: [100, 94], t: 180, th: 0, sh: 0, ua: 0, fa: 0 },
    B: { anc: 'quadril', p: [100, 82], t: 180, th: 0, sh: 0, ua: 0, fa: 0 },
  },
  supino: {
    nome: 'Supino',
    eq: 'barra',
    banco: [
      [50, 134],
      [122, 134],
      [122, 141],
      [50, 141],
    ],
    A: { anc: 'pe', p: [150, 166], t: -90, th: 90, sh: 0, ua: -10, fa: 175 },
    B: { anc: 'pe', p: [150, 166], t: -90, th: 90, sh: 0, ua: 180, fa: 180 },
  },
  flexao: {
    nome: 'Flexão de braço',
    A: { anc: 'pe', p: [160, 168], t: -114, th: 66, sh: 66, ua: 0, fa: 0 },
    B: { anc: 'pe', p: [160, 168], t: -94, th: 86, sh: 86, ua: 140, fa: 2 },
  },
  prancha: {
    nome: 'Prancha',
    dur: 3,
    A: { anc: 'pe', p: [160, 168], t: -97, th: 83, sh: 83, ua: 2, fa: -88 },
    B: { anc: 'pe', p: [160, 168], t: -99, th: 81, sh: 81, ua: 2, fa: -88 },
  },
  abdominal: {
    nome: 'Abdominal',
    A: {
      anc: 'quadril',
      p: [104, 164],
      t: -90,
      th: 132,
      sh: 12,
      ua: 60,
      fa: 150,
    },
    B: {
      anc: 'quadril',
      p: [104, 164],
      t: -126,
      th: 132,
      sh: 12,
      ua: 20,
      fa: 150,
    },
  },
  remada: {
    nome: 'Remada curvada',
    eq: 'barra',
    A: { anc: 'pe', p: [100, 166], t: 128, th: 26, sh: -14, ua: 0, fa: 0 },
    B: { anc: 'pe', p: [100, 166], t: 128, th: 26, sh: -14, ua: -72, fa: 14 },
  },
  remadaUni: {
    nome: 'Remada unilateral',
    eq: 'halter',
    banco: [
      [90, 118],
      [150, 118],
      [150, 125],
      [90, 125],
    ],
    A: {
      anc: 'pe',
      p: [78, 166],
      t: 104,
      th: 6,
      sh: 0,
      ua: 0,
      fa: 0,
      ua2: 2,
      fa2: 2,
    },
    B: {
      anc: 'pe',
      p: [78, 166],
      t: 104,
      th: 6,
      sh: 0,
      ua: -64,
      fa: 20,
      ua2: 2,
      fa2: 2,
    },
  },
  puxada: {
    nome: 'Puxada / pulldown',
    eq: 'cabo',
    polia: [104, 8],
    banco: [
      [50, 132],
      [100, 132],
      [100, 140],
      [50, 140],
    ],
    A: {
      anc: 'quadril',
      p: [72, 128],
      t: 172,
      th: 90,
      sh: 0,
      ua: 172,
      fa: 176,
    },
    B: {
      anc: 'quadril',
      p: [72, 128],
      t: 166,
      th: 90,
      sh: 0,
      ua: -14,
      fa: 168,
    },
  },
  barrafixa: {
    nome: 'Barra fixa',
    eq: 'barra-fixa',
    A: {
      anc: 'quadril',
      p: [100, 136],
      t: 180,
      th: 6,
      sh: -14,
      ua: 178,
      fa: 180,
    },
    B: {
      anc: 'quadril',
      p: [100, 100],
      t: 176,
      th: 10,
      sh: -24,
      ua: -18,
      fa: 172,
    },
  },
  rosca: {
    nome: 'Rosca bíceps',
    eq: 'halter',
    A: { ...em_pe, ua: 4, fa: 8 },
    B: { ...em_pe, ua: 8, fa: 162 },
  },
  triceps: {
    nome: 'Tríceps na polia',
    eq: 'cabo',
    polia: [132, 12],
    A: { ...em_pe, t: 172, ua: 8, fa: 150 },
    B: { ...em_pe, t: 172, ua: 4, fa: 4 },
  },
  desenvolvimento: {
    nome: 'Desenvolvimento',
    eq: 'halter',
    A: { ...em_pe, ua: 30, fa: 180 },
    B: { ...em_pe, ua: 176, fa: 180 },
  },
  elevacao: {
    nome: 'Elevação lateral / frontal',
    eq: 'halter',
    A: { ...em_pe, ua: 10, fa: 14 },
    B: { ...em_pe, ua: 90, fa: 94 },
  },
  cardio: {
    nome: 'Esteira (corrida ou caminhada)',
    dur: 0.8,
    esteira: true,
    A: {
      anc: 'quadril',
      p: [100, 96],
      t: 172,
      th: 36,
      sh: -32,
      th2: -28,
      sh2: -86,
      ua: -36,
      fa: 50,
      ua2: 36,
      fa2: 120,
    },
    B: {
      anc: 'quadril',
      p: [100, 96],
      t: 172,
      th: -28,
      sh: -86,
      th2: 36,
      sh2: -32,
      ua: 36,
      fa: 120,
      ua2: -36,
      fa2: 50,
    },
  },
  generico: {
    nome: 'Manequim (sem vídeo)',
    A: { ...em_pe, ua: 10, fa: 30 },
    B: { ...em_pe, th: 18, sh: -10, t: 170, ua: 40, fa: 120 },
  },
}

// Exercícios com vídeo real (public/ex/<chave>.mp4, feitos com
// scripts/exercicio.sh a partir dos vídeos do Flow). Quem está aqui usa o
// vídeo; o resto usa o boneco animado até ganhar vídeo.
export const VIDEOS = [
  'terra',
  'supino',
  'remada',
  'elevacao',
  'pelvica',
  'puxada',
  'desenvolvimento',
  'stiff',
  'afundo',
  'rosca',
  'goblet',
  'legpress',
  'extensora',
  'abducao',
  'remadaUni',
  'barrafixa',
  'triceps',
  'abdominal',
  'prancha',
  'flexao',
  'flexora',
  'panturrilha',
  'agachamento',
  'cardio',
  'bike',
]
export const VIDEO_TERRA = 'video:terra'
export const ehVideo = (f) => String(f || '').startsWith('video:')
// exercícios do catálogo (menos usados), por chave: x/<nome>
const DO_CATALOGO = Object.fromEntries(CATALOGO.map((e) => [e.k, e]))
export const temVideo = (k) =>
  VIDEOS.includes(k) || k === 'generico' || !!DO_CATALOGO[k]
export const nomeFonte = (f) => {
  const k = ehVideo(f) ? f.slice(6) : f
  return MOVIMENTOS[k]?.nome || VARIANTES[k]?.[1] || DO_CATALOGO[k]?.nome || ''
}

// acha o movimento pelo nome do exercício (o personal pode trocar à mão)
const REGRAS = [
  [/terra romeno|stiff|rdl/, 'stiff'],
  [/terra|deadlift/, 'terra'],
  [/goblet|sumo/, 'goblet'],
  [/agach|hack|squat/, 'agachamento'],
  [/leg ?press/, 'legpress'],
  [/extensora/, 'extensora'],
  [/flexora|mesa flexora/, 'flexora'],
  [/abducao|aducao/, 'abducao'],
  [/pelvica|hip thrust|ponte|gluteo/, 'pelvica'],
  [/panturrilha|gemeos/, 'panturrilha'],
  [/afundo|passada|bulgaro|lunge|avanco/, 'afundo'],
  [/supino|crucifixo|chest press/, 'supino'],
  [/flexao|apoio/, 'flexao'],
  [/prancha/, 'prancha'],
  [/abdominal|crunch/, 'abdominal'],
  [/remada (uni|serrote)|serrote|unilateral/, 'remadaUni'],
  [/remada/, 'remada'],
  [/barra fixa|pull ?up|chin/, 'barrafixa'],
  [/puxada|pulldown|pulley/, 'puxada'],
  [/rosca|biceps/, 'rosca'],
  [/triceps|frances|testa/, 'triceps'],
  [/desenvolvimento|militar|arnold/, 'desenvolvimento'],
  [/elevacao|lateral|frontal/, 'elevacao'],
  [
    /esteira|corrida|bike|bicicleta|eliptico|escada|caminhada|cardio|transport|corda/,
    'cardio',
  ],
]
const limpa = (s) =>
  String(s || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')

// Variações do mesmo exercício com outro equipamento (halter, barra, máquina,
// polia). Cada uma tem vídeo próprio (chave em VIDEOS, prompts em
// PROMPTS-FLOW-PERSONAL.md). Enquanto o vídeo da variação não existe, cai no
// movimento da família (REGRAS abaixo).
export const VARIANTES = {
  desenvolvimentoBarra: [
    /militar|desenvolvimento.*barra/,
    'Desenvolvimento com barra',
  ],
  desenvolvimentoMaquina: [
    /desenvolvimento.*maquina/,
    'Desenvolvimento na máquina',
  ],
  supinoInclinado: [/supino.*inclinado/, 'Supino inclinado com halteres'],
  supinoHalter: [/supino.*halter/, 'Supino reto com halteres'],
  supinoMaquina: [/supino.*maquina|chest press/, 'Supino na máquina'],
  crucifixo: [/crucifixo/, 'Crucifixo com halteres'],
  voador: [/voador|peck ?deck|fly maquina/, 'Voador (peck deck)'],
  agachamentoSmith: [/smith/, 'Agachamento no smith'],
  hack: [/hack/, 'Agachamento hack'],
  elevacaoFrontal: [/frontal/, 'Elevação frontal'],
  elevacaoPolia: [
    /(lateral|elevacao).*(polia|cabo)/,
    'Elevação lateral na polia',
  ],
  roscaMartelo: [/martelo/, 'Rosca martelo'],
  roscaPolia: [/rosca.*(polia|cabo)/, 'Rosca na polia'],
  roscaHalter: [/rosca.*(halter|alternada)/, 'Rosca com halteres'],
  tricepsCorda: [/triceps.*corda/, 'Tríceps na corda'],
  tricepsFrances: [/frances/, 'Tríceps francês'],
  tricepsTesta: [/testa/, 'Tríceps testa'],
  remadaBaixa: [/remada (baixa|sentada)|remada.*triangulo/, 'Remada baixa'],
  remadaMaquina: [/remada.*(maquina|articulada)/, 'Remada na máquina'],
  puxadaTriangulo: [
    /puxada.*(triangulo|neutra|fechada)/,
    'Puxada com triângulo',
  ],
  pelvicaMaquina: [
    /(pelvica|hip thrust).*maquina/,
    'Elevação pélvica na máquina',
  ],
  stiffHalter: [/(stiff|romeno).*halter/, 'Stiff com halteres'],
  terraSumo: [/terra sumo|sumo deadlift/, 'Levantamento terra sumô'],
  bulgaro: [/bulgaro/, 'Agachamento búlgaro'],
  panturrilhaSentado: [/panturrilha.*(sentad|banco)/, 'Panturrilha sentado'],
  aducao: [/aducao/, 'Adução na máquina'],
  mesaFlexora: [/mesa flexora|flexora deitad/, 'Mesa flexora'],
  bike: [
    /^(?!.*abdominal).*(bike|bicicleta|spinning|ergometric)/,
    'Bicicleta ergométrica',
  ],
}

// variações que são outro movimento (não podem mostrar o vídeo da família)
const MOVIMENTO_PROPRIO = [
  'elevacaoFrontal',
  'crucifixo',
  'voador',
  'remadaBaixa',
  'remadaMaquina',
  'tricepsFrances',
  'tricepsTesta',
  'mesaFlexora',
  'panturrilhaSentado',
  'aducao',
]

// nome igual ao de um exercício do catálogo: usa o vídeo dele
const POR_NOME = Object.fromEntries(CATALOGO.map((e) => [limpa(e.nome), e.k]))

export function achaMovimento(nome) {
  const n = limpa(nome)
  if (POR_NOME[n.trim()]) return 'video:' + POR_NOME[n.trim()]
  for (const [k, [re]] of Object.entries(VARIANTES))
    if (re.test(n)) {
      if (VIDEOS.includes(k)) return 'video:' + k
      // movimento diferente da família: não usa o vídeo da família
      if (MOVIMENTO_PROPRIO.includes(k)) {
        for (const [re2, fam] of REGRAS) if (re2.test(n)) return fam
      }
      break
    }
  for (const [re, k] of REGRAS)
    if (re.test(n)) return VIDEOS.includes(k) ? 'video:' + k : k
  return 'generico'
}

// o que mostrar pra um exercício: gif escolhido ou o automático pelo nome
export const fonteGif = (ex) => ex?.gif || achaMovimento(ex?.nome)
