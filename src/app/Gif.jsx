import VERSAO from 'virtual:ex-versoes'
import { useEffect, useRef } from 'react'
import {
  CHAO,
  MEDIDAS as M,
  MOVIMENTOS,
  VIDEOS,
  ehVideo,
  nomeFonte,
  temVideo,
} from './movimentos'

// "GIF" do exercício: vídeo real em loop (public/ex), boneco animado
// (biblioteca própria) ou um GIF/imagem que o personal colocou (link ou arquivo).
export default function Gif({ fonte, className = '', rotulo = '' }) {
  const cls = `gif ${className}`
  if (!fonte) return <span className={cls} />
  // movimento sem vídeo (nome que não bate com nenhum, ou vídeo que saiu da
  // biblioteca): mostra o manequim coringa (public/ex/generico)
  if (ehVideo(fonte) && !temVideo(fonte.slice(6)))
    return VERSAO.generico ? (
      <Gif fonte="video:generico" className={className} rotulo={rotulo} />
    ) : (
      <Figura chave={fonte.slice(6)} className={cls} rotulo={rotulo} />
    )
  if (ehVideo(fonte)) {
    // vídeo real do exercício (loop quadrado, sem som)
    const k = fonte.slice(6)
    return (
      <span className={cls} role="img" aria-label={rotulo || nomeFonte(fonte)}>
        <video
          ref={tocaMudo}
          src={`/ex/${k}.mp4?v=${VERSAO[k] || 1}`}
          poster={`/ex/${k}.webp?v=${VERSAO[k] || 1}`}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
        />
      </span>
    )
  }
  if (/^(https?:|data:|\/)/.test(fonte))
    return (
      <span className={cls}>
        <img src={fonte} alt={rotulo} loading="lazy" />
      </span>
    )
  // chave antiga de movimento (ex.: "cardio" sem "video:"): usa o vídeo dele
  if (VIDEOS.includes(fonte))
    return (
      <Gif fonte={'video:' + fonte} className={className} rotulo={rotulo} />
    )
  if (VERSAO.generico)
    return <Gif fonte="video:generico" className={className} rotulo={rotulo} />
  return <Figura chave={fonte} className={cls} rotulo={rotulo} />
}

// O React não põe o atributo "muted" no <video>; sem ele o iPhone não toca
// sozinho. Aqui garante mudo e dá o play.
function tocaMudo(v) {
  if (!v) return
  v.muted = true
  v.defaultMuted = true
  v.play?.().catch(() => {})
}

// --- um único relógio pra todos os bonecos da tela ---
const vivos = new Set()
let rodando = false
function loop(t) {
  if (!vivos.size) {
    rodando = false
    return
  }
  vivos.forEach((f) => f(t))
  requestAnimationFrame(loop)
}
function liga(f) {
  vivos.add(f)
  if (!rodando) {
    rodando = true
    requestAnimationFrame(loop)
  }
}

const rad = Math.PI / 180
const dir = (a) => [Math.sin(a * rad), Math.cos(a * rad)]
const mais = (p, a, l) => {
  const d = dir(a)
  return [p[0] + d[0] * l, p[1] + d[1] * l]
}
const menos = (p, a, l) => mais(p, a, -l)
const mistura = (A, B, k) => {
  const r = {}
  for (const c in A)
    r[c] = typeof A[c] === 'number' ? A[c] + (B[c] - A[c]) * k : A[c]
  r.p = [A.p[0] + (B.p[0] - A.p[0]) * k, A.p[1] + (B.p[1] - A.p[1]) * k]
  return r
}

// pontos do corpo a partir da pose
export function corpo(q, pontaPe) {
  const th2 = q.th2 ?? q.th
  const sh2 = q.sh2 ?? q.sh
  let quad, joelho, tornoz
  if (q.anc === 'pe') {
    tornoz = q.p
    joelho = menos(tornoz, q.sh, M.SH)
    quad = menos(joelho, q.th, M.TH)
  } else {
    quad = q.p
    joelho = mais(quad, q.th, M.TH)
    tornoz = mais(joelho, q.sh, M.SH)
  }
  const joelho2 = mais(quad, th2, M.TH)
  const tornoz2 = mais(joelho2, sh2, M.SH)
  const pe = (t, s) => (pontaPe ? [t[0] + 11, CHAO - 1] : mais(t, s + 90, 11))
  const ombro = mais(quad, q.t, M.T)
  const cabeca = mais(ombro, q.t, M.CAB + 5)
  const cot = mais(ombro, q.ua, M.UA)
  const mao = mais(cot, q.fa, M.FA)
  const cot2 = mais(ombro, q.ua2 ?? q.ua, M.UA)
  const mao2 = mais(cot2, q.fa2 ?? q.fa, M.FA)
  return {
    quad,
    ombro,
    cabeca,
    mao,
    tornoz,
    perna: [quad, joelho, tornoz, pe(tornoz, q.sh)],
    perna2: [quad, joelho2, tornoz2, pe(tornoz2, sh2)],
    braco: [ombro, cot, mao],
    braco2: [ombro, cot2, mao2],
    tronco: [quad, ombro],
  }
}
// enquadramento: um quadrado que cabe o movimento inteiro (as duas poses,
// o banco, a polia e o chão), pra o boneco preencher o GIF
const quadros = new Map()
function enquadra(mov) {
  if (quadros.has(mov)) return quadros.get(mov)
  let x0 = Infinity
  let y0 = Infinity
  let x1 = -Infinity
  let y1 = CHAO + 4
  const usa = ([x, y], r = 6) => {
    x0 = Math.min(x0, x - r)
    x1 = Math.max(x1, x + r)
    y0 = Math.min(y0, y - r)
    y1 = Math.max(y1, y + r)
  }
  const temAnilha = mov.eq === 'barra' || mov.eq === 'barra-costas'
  for (const k of [0, 0.25, 0.5, 0.75, 1]) {
    const c = corpo(mistura(mov.A, mov.B, k), mov.pontaPe)
    for (const n of ['perna', 'perna2', 'braco', 'braco2', 'tronco'])
      c[n].forEach((p) => usa(p))
    usa(c.cabeca, M.CAB + 4)
    usa(c.mao, temAnilha ? 18 : 8)
  }
  ;(mov.banco || []).forEach((p) => usa(p, 3))
  if (mov.polia) usa(mov.polia, 8)
  const w = x1 - x0
  const h = y1 - y0
  const lado = Math.max(w, h, 110) * 1.12
  const r = [
    (x0 + x1) / 2 - lado / 2,
    (y0 + y1) / 2 - lado / 2 - (lado - h) * 0.05,
    lado,
    lado,
  ].map((v) => +v.toFixed(1))
  quadros.set(mov, r)
  return r
}
const pts = (l) =>
  l.map((p) => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ')

function Figura({ chave, className, rotulo }) {
  const mov = MOVIMENTOS[chave] || MOVIMENTOS.generico
  const svg = useRef(null)

  useEffect(() => {
    const el = svg.current
    const $ = (s) => el.querySelector(s)
    const partes = {
      perna2: $('.g-perna2'),
      braco2: $('.g-braco2'),
      tronco: $('.g-tronco'),
      perna: $('.g-perna'),
      braco: $('.g-braco'),
      cabeca: $('.g-cabeca'),
      eq: $('.g-eq'),
      cabo: $('.g-cabo'),
      plat: $('.g-plat'),
      esteira: $('.g-esteira'),
    }
    const dur = (mov.dur || 2.2) * 1000
    const reduzido = matchMedia('(prefers-reduced-motion: reduce)').matches
    const fase = Math.random() * dur

    function desenha(t) {
      // vai e volta suave entre A e B (como um GIF em loop)
      const k = reduzido
        ? 1
        : (1 - Math.cos(((t + fase) / dur) * 2 * Math.PI)) / 2
      const q = mistura(mov.A, mov.B, k)
      const c = corpo(q, mov.pontaPe)
      for (const n of ['perna2', 'braco2', 'tronco', 'perna', 'braco'])
        partes[n].setAttribute('points', pts(c[n]))
      partes.cabeca.setAttribute('cx', c.cabeca[0])
      partes.cabeca.setAttribute('cy', c.cabeca[1])
      const [hx, hy] = c.mao
      if (partes.eq)
        partes.eq.setAttribute(
          'transform',
          `translate(${hx.toFixed(1)} ${hy.toFixed(1)})`,
        )
      if (partes.cabo) {
        partes.cabo.setAttribute('x2', hx)
        partes.cabo.setAttribute('y2', hy)
      }
      if (partes.plat) {
        // plataforma do leg press: na sola do pé, de través com a canela
        const c0 = mais(c.tornoz, q.sh, 6)
        partes.plat.setAttribute(
          'points',
          pts([mais(c0, q.sh + 90, 20), mais(c0, q.sh - 90, 14)]),
        )
      }
      if (partes.esteira)
        partes.esteira.setAttribute(
          'stroke-dashoffset',
          ((t / 6) % 24).toFixed(1),
        )
    }
    desenha(0)
    if (reduzido) return
    // só anima quando aparece na tela
    const obs = new IntersectionObserver(([e]) =>
      e.isIntersecting ? liga(desenha) : vivos.delete(desenha),
    )
    obs.observe(el)
    return () => {
      obs.disconnect()
      vivos.delete(desenha)
    }
  }, [mov])

  // barra fixa: a barra fica na altura das mãos da pose A
  const barraFixaY = mov.eq === 'barra-fixa' ? corpo(mov.A).mao[1] : 0
  const vb = enquadra(mov)

  return (
    <span className={className} role="img" aria-label={rotulo || mov.nome}>
      <svg ref={svg} viewBox={vb.join(' ')} aria-hidden="true">
        <line
          className="g-chao"
          x1={vb[0]}
          x2={vb[0] + vb[2]}
          y1={CHAO}
          y2={CHAO}
        />
        {mov.esteira && (
          <line
            className="g-esteira"
            x1="40"
            x2="160"
            y1={CHAO + 5}
            y2={CHAO + 5}
          />
        )}
        {mov.banco && <polygon className="g-banco" points={pts(mov.banco)} />}
        {mov.eq === 'barra-fixa' && (
          <line
            className="g-fixa"
            x1="50"
            x2="150"
            y1={barraFixaY}
            y2={barraFixaY}
          />
        )}
        {mov.eq === 'cabo' && (
          <>
            <circle
              className="g-polia"
              cx={mov.polia[0]}
              cy={mov.polia[1]}
              r="5"
            />
            <line className="g-cabo" x1={mov.polia[0]} y1={mov.polia[1]} />
          </>
        )}
        <polyline className="g-osso g-tras g-perna2" />
        <polyline className="g-osso g-tras g-braco2" />
        <polyline className="g-osso g-tronco" />
        <polyline className="g-osso g-perna" />
        {mov.eq === 'plataforma' && <polyline className="g-plat" />}
        <circle className="g-cabeca" r={M.CAB} />
        {(mov.eq === 'barra' || mov.eq === 'barra-costas') && (
          <g className="g-eq">
            <circle className="g-anilha" r="15" />
            <circle className="g-ponta" r="3" />
          </g>
        )}
        {mov.eq === 'halter' && (
          <g className="g-eq">
            <rect
              className="g-halter"
              x="-9"
              y="-3.5"
              width="18"
              height="7"
              rx="3"
            />
          </g>
        )}
        <polyline className="g-osso g-braco" />
      </svg>
    </span>
  )
}
