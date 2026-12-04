import { useEffect, useRef, useState } from 'react'
import { Check, Pause, TrendingDown } from 'lucide-react'

// Celular da seção "Área do aluno" no site: o vídeo gravado do app
// (public/app-video.mp4) toca dentro dele. Se o vídeo não carregar, as telas
// do app passam sozinhas. No computador o aparelho inclina com o mouse.
const TELAS = ['treino', 'guiado', 'evolucao']

function Hora() {
  return <span className="cel__hora">9:41</span>
}

export default function CelularApp() {
  const [video, setVideo] = useState(null) // null = testando, true/false
  const [i, setI] = useState(0)
  const caixa = useRef(null)
  const vid = useRef(null)

  // telas de reserva passando sozinhas
  useEffect(() => {
    if (video !== false) return
    const t = setInterval(() => setI((x) => (x + 1) % TELAS.length), 3600)
    return () => clearInterval(t)
  }, [video])

  // vídeo só toca quando o celular aparece na tela (economiza bateria)
  useEffect(() => {
    const v = vid.current
    if (!v || !('IntersectionObserver' in window)) return
    const o = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {})
      else v.pause()
    })
    o.observe(v)
    return () => o.disconnect()
  }, [video])

  // inclinação 3D seguindo o mouse (só com mouse de verdade)
  useEffect(() => {
    const el = caixa.current
    if (!el || !matchMedia('(hover: hover) and (pointer: fine)').matches) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const move = (e) => {
      const r = el.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width - 0.5
      const y = (e.clientY - r.top) / r.height - 0.5
      el.style.setProperty('--rx', `${(-y * 10).toFixed(2)}deg`)
      el.style.setProperty('--ry', `${(x * 14).toFixed(2)}deg`)
      el.style.setProperty('--brilho', `${(50 + x * 60).toFixed(1)}%`)
    }
    const sai = () => {
      el.style.setProperty('--rx', '0deg')
      el.style.setProperty('--ry', '-8deg')
      el.style.setProperty('--brilho', '35%')
    }
    sai()
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', sai)
    return () => {
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', sai)
    }
  }, [])

  return (
    <div className="cel" data-sobe ref={caixa}>
      <div className="cel__luz" aria-hidden="true" />
      <div className="cel__aparelho">
        <span className="cel__bt-lado cel__bt-lado--acao" aria-hidden="true" />
        <span className="cel__bt-lado cel__bt-lado--vol1" aria-hidden="true" />
        <span className="cel__bt-lado cel__bt-lado--vol2" aria-hidden="true" />
        <span className="cel__bt-lado cel__bt-lado--power" aria-hidden="true" />
        <div className="cel__corpo">
          <div className="cel__tela">
            <div className="cel__status" aria-hidden="true">
              <Hora />
              <span className="cel__ilha">
                <i />
              </span>
              <span className="cel__icones">
                <svg viewBox="0 0 18 12">
                  <rect x="0" y="8" width="3" height="4" rx="1" />
                  <rect x="5" y="5" width="3" height="7" rx="1" />
                  <rect x="10" y="2.5" width="3" height="9.5" rx="1" />
                  <rect x="15" y="0" width="3" height="12" rx="1" />
                </svg>
                <svg viewBox="0 0 16 12">
                  <path d="M8 11.5 5.6 9a3.4 3.4 0 0 1 4.8 0L8 11.5Zm-4.2-4.3L2.2 5.6a8.2 8.2 0 0 1 11.6 0l-1.6 1.6a5.9 5.9 0 0 0-8.4 0ZM.5 3.9-1 2.3a12.8 12.8 0 0 1 18 0l-1.5 1.6a10.6 10.6 0 0 0-15 0Z" />
                </svg>
                <span className="cel__bateria">
                  <i />
                </span>
              </span>
            </div>
            <div className="cel__conteudo">
              {video !== false && (
                <video
                  ref={vid}
                  className={`cel__video ${video ? 'on' : ''}`}
                  src="/app-video.mp4?v=2"
                  poster="/app-video.webp?v=2"
                  muted
                  loop
                  playsInline
                  autoPlay
                  preload="metadata"
                  aria-label="Vídeo da área do aluno: treino guiado, peso e medidas"
                  onCanPlay={() => setVideo(true)}
                  onError={() => setVideo(false)}
                />
              )}
              {video === false && (
                <div className="cel__telas">
                  <Tela on={TELAS[i] === 'treino'}>
                    <small>Hoje · Treino A</small>
                    <b>Força: terra e supino</b>
                    {[
                      'Levantamento terra · 4x6-8',
                      'Supino reto · 4x8-10',
                      'Elevação pélvica · 4x10',
                      'Stiff com halteres · 3x10',
                    ].map((x, j) => (
                      <span key={x} className={`cel__ex ${j < 2 ? 'ok' : ''}`}>
                        <i>{j < 2 && <Check size={11} />}</i>
                        {x}
                      </span>
                    ))}
                    <span className="cel__bt">Começar treino guiado</span>
                  </Tela>
                  <Tela on={TELAS[i] === 'guiado'}>
                    <small>Treino guiado · 2 de 6</small>
                    <b>Supino reto</b>
                    <div className="cel__anel">
                      <svg viewBox="0 0 100 100" aria-hidden="true">
                        <circle cx="50" cy="50" r="42" />
                        <circle
                          cx="50"
                          cy="50"
                          r="42"
                          className="cel__anel-v"
                        />
                      </svg>
                      <span>
                        1:12
                        <small>descanso</small>
                      </span>
                    </div>
                    <span className="cel__serie">Série 3 de 4 · 30 kg</span>
                    <span className="cel__bt cel__bt--linha">
                      <Pause size={12} /> Pausar
                    </span>
                  </Tela>
                  <Tela on={TELAS[i] === 'evolucao'}>
                    <small>Sua evolução</small>
                    <b>Cintura</b>
                    <div className="cel__num">
                      70 cm
                      <em>
                        <TrendingDown size={12} /> −2 cm
                      </em>
                    </div>
                    <svg
                      className="cel__graf"
                      viewBox="0 0 120 50"
                      aria-hidden="true"
                    >
                      <polyline points="0,10 30,18 60,24 90,30 120,38" />
                    </svg>
                  </Tela>
                </div>
              )}
            </div>
            <span className="cel__home" aria-hidden="true" />
            <span className="cel__vidro" aria-hidden="true" />
          </div>
        </div>
      </div>
      <div className="cel__chao" aria-hidden="true" />
      {video === false && (
        <div className="cel__pontos" aria-hidden="true">
          {TELAS.map((t, j) => (
            <i key={t} className={j === i ? 'on' : ''} />
          ))}
        </div>
      )}
    </div>
  )
}

function Tela({ on, children }) {
  return <div className={`cel__t ${on ? 'on' : ''}`}>{children}</div>
}
