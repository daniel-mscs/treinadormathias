import { useEffect, useRef, useState } from 'react'
import {
  ArrowRight,
  Dumbbell,
  LineChart,
  Mouse,
  Pointer,
  RefreshCw,
  Target,
  ShieldCheck,
} from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Pulsa from './Pulsa'
import { lenisAtual } from './Rolagem'

gsap.registerPlugin(ScrollTrigger)
// No celular a barra de endereço some/aparece ao rolar e muda a altura da
// tela; sem isso o ScrollTrigger recalcula no meio e a página dá um tranco
ScrollTrigger.config({ ignoreMobileResize: true })

// Abertura do site: o levantamento terra avança com a rolagem (quadros .webp
// num canvas, seção presa na tela). Enquanto a barra sobe, os quadrados abrem
// um de cada vez em lugares diferentes da tela. Quando a pessoa rola tudo,
// o canvas sai e entra o vídeo normal, tocando sozinho em loop.
const TOTAL = 141
const BASE = '/terra'
const nome = (pasta, i) =>
  `${BASE}/${pasta}/f_${String(i + 1).padStart(4, '0')}.webp`

// de = canto de onde o quadrado "abre"
const QUADROS = [
  {
    pos: 'tr-q1',
    de: 'inset(0% 100% 100% 0%)',
    Icone: Dumbbell,
    tit: 'Treino sob medida',
    txt: 'Montado pra sua rotina, seu nível e seu objetivo. Nada de ficha copiada.',
  },
  {
    pos: 'tr-q2',
    de: 'inset(0% 0% 100% 100%)',
    Icone: ShieldCheck,
    tit: 'Técnica primeiro',
    txt: 'Cada repetição corrigida. A carga só sobe quando o movimento está limpo.',
  },
  {
    pos: 'tr-q3',
    de: 'inset(100% 100% 0% 0%)',
    Icone: Target,
    tit: 'Emagrecer ou ganhar massa',
    txt: 'Estratégia pro seu objetivo, com o treino certo pra cada fase.',
  },
  {
    pos: 'tr-q4',
    de: 'inset(0% 0% 100% 100%)',
    Icone: LineChart,
    tit: 'Evolução na tela',
    txt: 'Peso, medidas e treinos feitos, tudo na sua área do aluno.',
  },
  {
    pos: 'tr-q5',
    de: 'inset(100% 0% 0% 100%)',
    Icone: RefreshCw,
    tit: 'Ajuste toda semana',
    txt: 'Travou? O plano muda. Acompanhamento de verdade, não só entrega de ficha.',
  },
]

export default function TerraRolagem({ onQueroSer, onAlunos }) {
  const secao = useRef(null)
  const canvas = useRef(null)
  const video = useRef(null)
  const [visto, setVisto] = useState(false)
  const [carga, setCarga] = useState(0)
  const [reduzido] = useState(
    () => matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const [cel] = useState(() => innerWidth < 768)
  const [toque] = useState(() => matchMedia('(pointer: coarse)').matches)

  useEffect(() => {
    if (reduzido) return
    const pasta = cel || navigator.connection?.saveData ? 'p' : 'g'
    const imgs = new Array(TOTAL)
    const ok = new Array(TOTAL).fill(false)
    const ctx = canvas.current.getContext('2d')
    const estado = { quadro: 0 }
    let ultimo = -1
    let vivo = true

    function ajusta() {
      const c = canvas.current
      if (!c) return
      const dpr = Math.min(devicePixelRatio || 1, 2)
      const w = Math.round(c.clientWidth * dpr)
      const h = Math.round(c.clientHeight * dpr)
      if (c.width !== w || c.height !== h) {
        c.width = w
        c.height = h
        ultimo = -1
      }
    }
    function maisPerto(i) {
      for (let d = 0; d < TOTAL; d++) {
        if (ok[i - d]) return i - d
        if (ok[i + d]) return i + d
      }
      return -1
    }
    function desenha() {
      const c = canvas.current
      if (!c) return
      const i = maisPerto(Math.round(estado.quadro))
      if (i < 0 || i === ultimo) return
      ultimo = i
      const img = imgs[i]
      const s = Math.max(
        c.width / img.naturalWidth,
        c.height / img.naturalHeight,
      )
      const w = img.naturalWidth * s
      const h = img.naturalHeight * s
      ctx.drawImage(img, (c.width - w) / 2, (c.height - h) / 2, w, h)
    }

    // carga: 1 a cada 8 quadros, depois preenche (o vídeo já "anda" cedo)
    const ordem = []
    const vistos = new Set()
    for (const passo of [8, 4, 2, 1])
      for (let i = 0; i < TOTAL; i += passo)
        if (!vistos.has(i)) {
          vistos.add(i)
          ordem.push(i)
        }
    let feitos = 0
    let prox = 0
    function baixa() {
      if (!vivo || prox >= ordem.length) return
      const i = ordem[prox++]
      const img = new Image()
      img.decoding = 'async'
      img.src = nome(pasta, i)
      const fim = () => {
        feitos++
        if (feitos % 6 === 0 || feitos === TOTAL) setCarga(feitos / TOTAL)
        baixa()
      }
      img.onload = () => {
        imgs[i] = img
        ok[i] = true
        ultimo = -1
        desenha()
        fim()
      }
      img.onerror = fim
    }
    for (let k = 0; k < 6; k++) baixa()

    ajusta()
    const aoRedimensionar = () => {
      ajusta()
      desenha()
    }
    addEventListener('resize', aoRedimensionar)

    const g = gsap.context(() => {
      const fim = '+=420%'
      const s = secao.current
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: s,
          start: 'top top',
          end: fim,
          scrub: 0.7,
          onUpdate: (st) => st.progress > 0.995 && terminou(),
          onLeave: () => terminou(),
        },
      })
      let acabou = false
      function terminou() {
        if (acabou) return
        acabou = true
        // virou vídeo normal: a seção deixa de ficar presa (senão a pessoa
        // teria que rolar as 4 telas de novo pra sair do vídeo). Tira o
        // espaço do pin e desconta da rolagem, assim nada pula na tela.
        const y = scrollY
        const dist = pino.end - pino.start
        tl.scrollTrigger.kill()
        tl.progress(1).kill()
        pino.kill()
        const novo = Math.max(0, y - dist)
        if (lenisAtual)
          lenisAtual.scrollTo(novo, { immediate: true, force: true })
        else scrollTo(0, novo)
        ScrollTrigger.refresh()
        setVisto(true)
      }
      const pino = ScrollTrigger.create({
        trigger: s,
        start: 'top top',
        end: fim,
        pin: true,
      })

      tl.to(estado, { quadro: TOTAL - 1, duration: 1, onUpdate: desenha }, 0)
      tl.to(
        '.tr-abre',
        { opacity: 0, y: -60, filter: 'blur(8px)', duration: 0.07 },
        0.05,
      )
      tl.to('.tr-role', { opacity: 0, duration: 0.03 }, 0.02)
      tl.fromTo('.tr-barra i', { scaleY: 0 }, { scaleY: 1, duration: 1 }, 0)

      // um quadrado de cada vez, cada um abrindo do seu canto
      const qs = gsap.utils.toArray('.tr-q', s)
      const ini = 0.13
      const passo = 0.145
      qs.forEach((q, i) => {
        const a = ini + i * passo
        const corpo = q.querySelectorAll('.tr-q__in > *')
        tl.fromTo(
          q,
          { clipPath: q.dataset.de, opacity: 1 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 0.045,
            ease: 'power2.out',
          },
          a,
        )
        tl.fromTo(
          corpo,
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.03,
            stagger: 0.008,
            ease: 'power2.out',
          },
          a + 0.025,
        )
        tl.to(
          q,
          {
            opacity: 0,
            scale: 0.94,
            filter: 'blur(6px)',
            duration: 0.03,
            ease: 'power2.in',
          },
          a + passo - 0.03,
        )
      })
      tl.fromTo(
        '.tr-fim',
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.06, ease: 'power2.out' },
        ini + qs.length * passo + 0.01,
      )
    }, secao)

    return () => {
      vivo = false
      removeEventListener('resize', aoRedimensionar)
      g.revert()
    }
  }, [reduzido, cel])

  // virou vídeo normal: toca sozinho
  useEffect(() => {
    if (visto) video.current?.play().catch(() => {})
  }, [visto])

  const fonte = cel ? '/loop-p.mp4' : '/loop-g.mp4'

  return (
    <section
      ref={secao}
      className={`tr ${visto ? 'tr--video' : ''} ${reduzido ? 'tr--fixo' : ''}`}
      id="inicio"
    >
      {reduzido ? (
        <video
          className="tr__midia"
          src={fonte}
          poster="/capa.webp"
          muted
          loop
          playsInline
          controls
        />
      ) : (
        <>
          <canvas ref={canvas} className="tr__midia" aria-hidden="true" />
          <video
            ref={video}
            className="tr__midia tr__video"
            src={visto ? fonte : undefined}
            muted
            loop
            playsInline
            preload="none"
            aria-hidden="true"
          />
        </>
      )}
      <div className="tr__veu" aria-hidden="true" />

      <div className="tr__sobre">
        <div className="tr-abre">
          <small className="tr-tag">
            Personal trainer · Santa Maria e online
          </small>
          <h1>
            <Pulsa texto="FORÇA" className="tr-gigante" />
            <span className="tr-sub">se constrói repetição por repetição.</span>
          </h1>
        </div>

        {QUADROS.map(({ pos, de, Icone, tit, txt }, i) => (
          <article key={pos} className={`tr-q ${pos}`} data-de={de}>
            <div className="tr-q__in">
              <span className="tr-q__n">0{i + 1}</span>
              <Icone size={22} strokeWidth={1.6} />
              <h3>{tit}</h3>
              <p>{txt}</p>
            </div>
          </article>
        ))}

        <div className="tr-fim">
          <h2>
            <Pulsa texto="SEU PRÓXIMO" />{' '}
            <Pulsa texto="NÍVEL" className="tr-cor" />
          </h2>
          <div className="tr-fim__bts">
            <button className="pt-bt" onClick={onQueroSer}>
              Quero ser aluno <ArrowRight size={18} />
            </button>
            <button className="pt-bt pt-bt--linha" onClick={onAlunos}>
              Área do aluno
            </button>
          </div>
        </div>

        <div
          className={`tr-role ${toque ? 'tr-role--dedo' : ''}`}
          aria-hidden="true"
        >
          <span className="tr-role__icone">
            {toque ? (
              <Pointer size={44} strokeWidth={1.6} />
            ) : (
              <Mouse size={40} strokeWidth={1.6} />
            )}
            <i />
          </span>
          <b>{toque ? 'Deslize pra cima' : 'Role pra baixo'}</b>
          <small>
            {toque
              ? 'o vídeo acompanha o seu dedo'
              : 'o vídeo acompanha a rolagem'}
          </small>
        </div>
        <span className="tr-barra" aria-hidden="true">
          <i />
        </span>
      </div>

      {!reduzido && !visto && carga < 1 && (
        <div className="tr-carga" role="status" aria-live="polite">
          Carregando {Math.round(carga * 100)}%
        </div>
      )}
    </section>
  )
}
