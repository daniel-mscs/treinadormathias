import { useEffect, useRef, useState } from 'react'
import { SlidersHorizontal, X } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

gsap.registerPlugin(ScrollTrigger)

// Rolagem do site do personal: sem a barra do navegador (escondida no CSS)
// e com uma barra própria, fininha, que dá pra arrastar. O visitante escolhe
// a cor e a velocidade da rolagem (fica salvo no navegador dele).
const CORES = {
  ouro: '#d8b65e',
  volt: '#c6ff3d',
  fogo: '#ff6a2b',
  gelo: '#7dd3fc',
  branco: '#f4f4f0',
}
const VELOCIDADES = {
  suave: { lerp: 0.06, wheelMultiplier: 0.8 },
  normal: { lerp: 0.1, wheelMultiplier: 1 },
  rapida: { lerp: 0.16, wheelMultiplier: 1.35 },
}
const CHAVE = 'mz-rolagem' // trocou com a cor dourada da marca

function lePrefs() {
  try {
    return {
      cor: 'ouro',
      vel: 'normal',
      ...JSON.parse(localStorage.getItem(CHAVE)),
    }
  } catch {
    return { cor: 'ouro', vel: 'normal' }
  }
}

export let lenisAtual = null
export const rolaPara = (alvo, opc) =>
  lenisAtual
    ? lenisAtual.scrollTo(alvo, { offset: 0, duration: 1.4, ...opc })
    : typeof alvo === 'number'
      ? scrollTo({ top: alvo, behavior: 'smooth' })
      : document.querySelector(alvo)?.scrollIntoView({ behavior: 'smooth' })

export default function Rolagem() {
  const [prefs, setPrefs] = useState(lePrefs)
  const [aberto, setAberto] = useState(false)
  const trilho = useRef(null)
  const pegador = useRef(null)

  // Lenis (rolagem suave) com a velocidade escolhida
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ ...VELOCIDADES[prefs.vel] })
    lenisAtual = lenis
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (t) => lenis.raf(t * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
      lenisAtual = null
    }
  }, [prefs.vel])

  // cor da barra (e dos destaques do site) + salvar
  useEffect(() => {
    document.documentElement.style.setProperty('--rl-cor', CORES[prefs.cor])
    try {
      localStorage.setItem(CHAVE, JSON.stringify(prefs))
    } catch {
      /* sem armazenamento */
    }
  }, [prefs])

  // barra: posição e tamanho do pegador acompanham a página
  useEffect(() => {
    let raf = 0
    const atualiza = () => {
      raf = 0
      const t = trilho.current
      const p = pegador.current
      if (!t || !p) return
      const max = document.documentElement.scrollHeight - innerHeight
      const h = Math.max(
        36,
        (innerHeight / document.documentElement.scrollHeight) * t.clientHeight,
      )
      const y = max > 0 ? (scrollY / max) * (t.clientHeight - h) : 0
      p.style.height = h + 'px'
      p.style.transform = `translateY(${y}px)`
      t.classList.toggle('rl-trilho--some', max <= 4)
      t.classList.add('rl-trilho--ativo')
      clearTimeout(atualiza.t)
      atualiza.t = setTimeout(
        () => t.classList.remove('rl-trilho--ativo'),
        1200,
      )
    }
    const pede = () => raf || (raf = requestAnimationFrame(atualiza))
    addEventListener('scroll', pede, { passive: true })
    addEventListener('resize', pede)
    const ro = new ResizeObserver(pede)
    ro.observe(document.body)
    pede()
    return () => {
      removeEventListener('scroll', pede)
      removeEventListener('resize', pede)
      ro.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [])

  // arrastar o pegador ou clicar no trilho
  function arrasta(e) {
    e.preventDefault()
    const t = trilho.current
    const r = t.getBoundingClientRect()
    const h = pegador.current.offsetHeight
    const noPegador = e.target === pegador.current
    const ini = e.clientY
    const iniScroll = scrollY
    const max = document.documentElement.scrollHeight - innerHeight
    const vai = (y) =>
      lenisAtual ? lenisAtual.scrollTo(y, { immediate: true }) : scrollTo(0, y)
    if (!noPegador) {
      const frac = (e.clientY - r.top - h / 2) / (r.height - h)
      rolaPara(Math.max(0, Math.min(1, frac)) * max, { duration: 0.8 })
      return
    }
    t.classList.add('rl-trilho--arrasta')
    const move = (ev) => {
      const dy = ev.clientY - ini
      vai(Math.max(0, Math.min(max, iniScroll + (dy / (r.height - h)) * max)))
    }
    const solta = () => {
      t.classList.remove('rl-trilho--arrasta')
      removeEventListener('pointermove', move)
      removeEventListener('pointerup', solta)
    }
    addEventListener('pointermove', move)
    addEventListener('pointerup', solta)
  }

  return (
    <>
      <div
        className="rl-trilho"
        ref={trilho}
        onPointerDown={arrasta}
        aria-hidden="true"
      >
        <i ref={pegador} />
      </div>
      <button
        className="rl-ajuste"
        onClick={() => setAberto((v) => !v)}
        aria-label="Personalizar a rolagem"
        aria-expanded={aberto}
      >
        {aberto ? <X size={16} /> : <SlidersHorizontal size={16} />}
      </button>
      {aberto && (
        <div
          className="rl-painel"
          role="dialog"
          aria-label="Personalizar a rolagem"
        >
          <b>Sua rolagem</b>
          <span>Cor</span>
          <div className="rl-cores">
            {Object.entries(CORES).map(([k, c]) => (
              <button
                key={k}
                style={{ '--c': c }}
                className={prefs.cor === k ? 'on' : ''}
                onClick={() => setPrefs((p) => ({ ...p, cor: k }))}
                aria-label={'Cor ' + k}
              />
            ))}
          </div>
          <span>Velocidade</span>
          <div className="rl-vel">
            {[
              ['suave', 'Suave'],
              ['normal', 'Normal'],
              ['rapida', 'Rápida'],
            ].map(([k, t]) => (
              <button
                key={k}
                className={prefs.vel === k ? 'on' : ''}
                onClick={() => setPrefs((p) => ({ ...p, vel: k }))}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  )
}
