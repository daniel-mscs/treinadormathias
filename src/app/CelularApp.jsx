import { useEffect, useState } from 'react'
import { Check, Pause, TrendingDown } from 'lucide-react'

// Celular da seção "Área do aluno" no site. Quando existir o vídeo gravado
// do app (public/app-video.mp4), ele toca aqui dentro. Até lá, as telas do
// app passam sozinhas: treino do dia, treino guiado e evolução.
const TELAS = ['treino', 'guiado', 'evolucao']

export default function CelularApp() {
  const [video, setVideo] = useState(null) // null = testando, true/false
  const [i, setI] = useState(0)
  useEffect(() => {
    if (video !== false) return
    const t = setInterval(() => setI((x) => (x + 1) % TELAS.length), 3600)
    return () => clearInterval(t)
  }, [video])
  return (
    <div className="cel" data-sobe>
      <div className="cel__corpo">
        <span className="cel__ilha" aria-hidden="true" />
        <div className="cel__tela">
          {video !== false && (
            <video
              className={`cel__video ${video ? 'on' : ''}`}
              src="/app-video.mp4"
              autoPlay
              muted
              loop
              playsInline
              onCanPlay={() => setVideo(true)}
              onError={() => setVideo(false)}
            />
          )}
          {video === false && (
            <div className="cel__telas">
              <Tela k="treino" on={TELAS[i] === 'treino'}>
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
              <Tela k="guiado" on={TELAS[i] === 'guiado'}>
                <small>Treino guiado · 2 de 6</small>
                <b>Supino reto</b>
                <div className="cel__anel">
                  <svg viewBox="0 0 100 100" aria-hidden="true">
                    <circle cx="50" cy="50" r="42" />
                    <circle cx="50" cy="50" r="42" className="cel__anel-v" />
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
              <Tela k="evolucao" on={TELAS[i] === 'evolucao'}>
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
                <div className="cel__chips">
                  <span>Peso</span>
                  <span className="on">Cintura</span>
                  <span>Braço</span>
                </div>
              </Tela>
            </div>
          )}
        </div>
      </div>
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
