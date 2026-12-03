import { useEffect, useRef, useState } from 'react'
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Lightbulb,
  Pause,
  Play,
  Plus,
  SkipForward,
  Trophy,
  X,
} from 'lucide-react'
import { pergunta } from './Confirma'
import Gif from './Gif'
import Pulsa from './Pulsa'
import { fonteGif } from './movimentos'
import { hoje, mudaAluno } from './dados'

// Treino guiado (área do aluno): um exercício por vez, com o GIF grande,
// série por série. Marcou a série, começa o descanso (com bipe e vibração
// no fim). No final, mostra o resumo e registra o treino.

// "2 min" → 120, "90 s" → 90, "1:30" → 90, "-" → 0
export function segundos(txt) {
  const s = String(txt || '')
    .toLowerCase()
    .replace(',', '.')
  if (!s.trim() || s.trim() === '-') return 0
  const mmss = s.match(/(\d+):(\d+)/)
  if (mmss) return +mmss[1] * 60 + +mmss[2]
  const n = parseFloat(s)
  if (isNaN(n)) return 60
  return /min/.test(s) ? Math.round(n * 60) : Math.round(n)
}
const relogio = (s) =>
  `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`

let audio
function bipe(freq = 880, dur = 0.12) {
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)()
    const o = audio.createOscillator()
    const g = audio.createGain()
    o.frequency.value = freq
    g.gain.setValueAtTime(0.18, audio.currentTime)
    g.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + dur)
    o.connect(g).connect(audio.destination)
    o.start()
    o.stop(audio.currentTime + dur)
  } catch {
    /* sem som */
  }
}

export default function Guiado({ aluno, treino, fecha }) {
  const exs = treino.exercicios
  const [i, setI] = useState(0)
  const [serie, setSerie] = useState(1)
  const [fase, setFase] = useState('serie') // serie | descanso | fim
  const [fimDescanso, setFimDescanso] = useState(0)
  const [pausado, setPausado] = useState(0) // segundos restantes quando pausou
  const [agora, setAgora] = useState(() => Date.now())
  const [feitas, setFeitas] = useState(0)
  const [salvo, setSalvo] = useState(false)
  const inicio = useRef(Date.now())
  const ultimoBipe = useRef(-1)

  const ex = exs[i]
  const total = Math.max(1, +ex?.series || 1)
  const restante =
    pausado || Math.max(0, Math.ceil((fimDescanso - agora) / 1000))
  const descansoTotal = segundos(ex?.descanso)

  // relógio, tela travada e tela acesa
  useEffect(() => {
    const t = setInterval(() => setAgora(Date.now()), 250)
    document.documentElement.classList.add('pt-trava')
    let trava
    navigator.wakeLock
      ?.request('screen')
      .then((w) => (trava = w))
      .catch(() => {})
    return () => {
      clearInterval(t)
      document.documentElement.classList.remove('pt-trava')
      trava?.release().catch(() => {})
    }
  }, [])

  // fim do descanso: bipes 3-2-1, vibra e segue
  useEffect(() => {
    if (fase !== 'descanso' || pausado) return
    if (restante <= 3 && restante > 0 && ultimoBipe.current !== restante) {
      ultimoBipe.current = restante
      bipe(660)
    }
    if (restante === 0) {
      bipe(990, 0.35)
      navigator.vibrate?.([180, 80, 180])
      avanca()
    }
  }, [restante, fase, pausado]) // eslint-disable-line react-hooks/exhaustive-deps

  // próxima série ou próximo exercício
  function avanca() {
    ultimoBipe.current = -1
    setPausado(0)
    if (serie < total) {
      setSerie(serie + 1)
    } else if (i < exs.length - 1) {
      setI(i + 1)
      setSerie(1)
    } else {
      setFase('fim')
      return
    }
    setFase('serie')
  }
  function serieFeita() {
    setFeitas((n) => n + 1)
    const ultima = serie >= total && i >= exs.length - 1
    if (ultima) return setFase('fim')
    const d = descansoTotal
    if (!d) return avanca()
    setFimDescanso(Date.now() + d * 1000)
    setFase('descanso')
    bipe(520, 0.08)
  }
  const vaiPara = (n) => {
    if (n < 0 || n >= exs.length) return
    setI(n)
    setSerie(1)
    setFase('serie')
    setPausado(0)
  }
  const sair = async () => {
    if (
      fase === 'fim' ||
      feitas === 0 ||
      (await pergunta({
        titulo: 'Sair do treino guiado?',
        texto: 'O progresso desta sessão não fica salvo.',
        sim: 'Sair',
      }))
    )
      fecha()
  }

  const prox = serie < total ? ex : exs[i + 1]
  const proxSerie = serie < total ? serie + 1 : 1
  const duracao = Math.round((agora - inicio.current) / 1000)

  if (!exs.length) return null

  return (
    <div
      className="gd"
      role="dialog"
      aria-modal="true"
      aria-label={`Treino ${treino.nome} guiado`}
    >
      <header className="gd-topo">
        <button
          className="gd-x"
          onClick={sair}
          aria-label="Sair do treino guiado"
        >
          <X size={20} />
        </button>
        <div className="gd-topo__meio">
          <small>
            Treino {treino.nome} · {treino.foco}
          </small>
          <div className="gd-trilha" aria-hidden="true">
            {exs.map((e, k) => (
              <i
                key={e.id}
                className={
                  k < i || fase === 'fim' ? 'ok' : k === i ? 'agora' : ''
                }
                style={
                  k === i && fase !== 'fim'
                    ? { '--p': (serie - 1) / total }
                    : undefined
                }
              />
            ))}
          </div>
        </div>
        <span className="gd-tempo">{relogio(duracao)}</span>
      </header>

      {fase === 'fim' ? (
        <main className="gd-fim">
          <span className="gd-trofeu">
            <Trophy size={40} />
          </span>
          <h2>
            <Pulsa texto="TREINO" />{' '}
            <Pulsa texto="CONCLUÍDO" className="pt-cor" />
          </h2>
          <div className="gd-resumo">
            <div>
              <b>{relogio(duracao)}</b>
              <small>duração</small>
            </div>
            <div>
              <b>{exs.length}</b>
              <small>exercícios</small>
            </div>
            <div>
              <b>{feitas}</b>
              <small>séries feitas</small>
            </div>
          </div>
          {salvo ? (
            <>
              <p className="gd-salvo">
                <Check size={18} /> Registrado! Seu personal já vê no painel.
              </p>
              <button className="pn-bt pn-bt--grande" onClick={fecha}>
                Fechar
              </button>
            </>
          ) : (
            <button
              className="pn-bt pn-bt--grande"
              onClick={() => {
                mudaAluno(aluno.id, (a) =>
                  a.registros.push({
                    data: hoje(),
                    treino: treino.nome,
                    duracao,
                    series: feitas,
                    guiado: true,
                  }),
                )
                setSalvo(true)
              }}
            >
              Salvar treino
            </button>
          )}
        </main>
      ) : (
        <main className="gd-meio">
          <div className="gd-gif">
            <Gif fonte={fonteGif(ex)} rotulo={ex.nome} />
            {fase === 'descanso' && (
              <div className="gd-descanso">
                <svg viewBox="0 0 120 120" aria-hidden="true">
                  <circle cx="60" cy="60" r="52" className="gd-anel__fundo" />
                  <circle
                    cx="60"
                    cy="60"
                    r="52"
                    className="gd-anel"
                    style={{
                      strokeDashoffset:
                        327 * (1 - restante / Math.max(1, descansoTotal)),
                    }}
                  />
                </svg>
                <div className="gd-descanso__txt" aria-live="polite">
                  <small>Descanso</small>
                  <b>{relogio(restante)}</b>
                </div>
              </div>
            )}
          </div>

          <div className="gd-info">
            <span className="gd-ex-n">
              Exercício {i + 1} de {exs.length}
            </span>
            <h2>{ex.nome || 'Exercício'}</h2>
            <div
              className="gd-series"
              aria-label={`Série ${serie} de ${total}`}
            >
              {Array.from({ length: total }, (_, k) => (
                <i
                  key={k}
                  className={
                    k < serie - 1 || (fase === 'descanso' && k === serie - 1)
                      ? 'ok'
                      : k === serie - 1
                        ? 'agora'
                        : ''
                  }
                />
              ))}
              <span>
                Série {serie} de {total}
              </span>
            </div>
            <div className="gd-numeros">
              <div>
                <small>Repetições</small>
                <b>{ex.reps || '-'}</b>
              </div>
              <div>
                <small>Carga</small>
                <b>{ex.carga || '-'}</b>
              </div>
              <div>
                <small>Descanso</small>
                <b>{ex.descanso || '-'}</b>
              </div>
            </div>
            {ex.obs && (
              <p className="gd-dica">
                <Lightbulb size={16} /> {ex.obs}
              </p>
            )}
          </div>

          <div className="gd-acoes">
            {fase === 'serie' ? (
              <button className="gd-feita" onClick={serieFeita}>
                <Check size={22} /> Série feita
              </button>
            ) : (
              <>
                {prox && (
                  <p className="gd-prox">
                    A seguir: <b>{prox.nome}</b> · série {proxSerie}
                  </p>
                )}
                <div className="gd-descanso__bts">
                  <button
                    onClick={() => {
                      if (pausado) {
                        setFimDescanso(Date.now() + pausado * 1000)
                        setPausado(0)
                      } else setPausado(restante)
                    }}
                  >
                    {pausado ? <Play size={18} /> : <Pause size={18} />}{' '}
                    {pausado ? 'Continuar' : 'Pausar'}
                  </button>
                  <button
                    onClick={() =>
                      pausado
                        ? setPausado(pausado + 15)
                        : setFimDescanso((f) => f + 15000)
                    }
                  >
                    <Plus size={18} /> 15s
                  </button>
                  <button onClick={avanca}>
                    <SkipForward size={18} /> Pular
                  </button>
                </div>
              </>
            )}
            <div className="gd-nav">
              <button onClick={() => vaiPara(i - 1)} disabled={i === 0}>
                <ChevronLeft size={18} /> Anterior
              </button>
              <button
                onClick={() => vaiPara(i + 1)}
                disabled={i === exs.length - 1}
              >
                Próximo <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </main>
      )}
    </div>
  )
}
