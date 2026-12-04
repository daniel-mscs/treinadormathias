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
  Zap,
} from 'lucide-react'
import { pergunta } from './Confirma'
import Gif from './Gif'
import Pulsa from './Pulsa'
import { fonteGif } from './movimentos'
import { hoje, mudaAluno, uid } from './dados'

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
  if (/min/.test(s)) return Math.round(n * 60)
  // só o número (escrito antes de ter a unidade): até 5 é minuto
  if (/^\s*[\d.]+\s*$/.test(s) && n <= 5) return Math.round(n * 60)
  return Math.round(n)
}
// descanso pra mostrar: "90 s", "2 min", "1 min 30 s"
export function textoDescanso(txt) {
  const t = segundos(txt)
  if (!t) return ''
  if (t < 60) return `${t} s`
  const m = Math.floor(t / 60)
  const r = t % 60
  return r ? `${m} min ${r} s` : `${m} min`
}
// carga só com número vira "100 kg"
export const textoCarga = (c) =>
  /^\s*\d+([.,]\d+)?\s*$/.test(String(c ?? '')) ? `${String(c).trim()} kg` : c
// Técnicas avançadas (o personal escolhe no painel) e o que o aluno faz
export const TECNICAS = {
  '': ['Normal', ''],
  drop: [
    'Drop-set',
    'Na última série, ao falhar, tire 20 a 30% da carga e continue sem descanso.',
  ],
  restpause: [
    'Rest-pause',
    'Ao falhar, descanse 10 a 15 s e faça mais repetições com a mesma carga.',
  ],
  piramideC: [
    'Pirâmide crescente',
    'Aumente a carga a cada série e diminua as repetições.',
  ],
  piramideD: [
    'Pirâmide decrescente',
    'Comece pesado e diminua a carga a cada série.',
  ],
  cluster: [
    'Cluster',
    'Divida a série em blocos curtos com 10 a 20 s de pausa entre eles.',
  ],
  fst7: [
    'FST-7',
    '7 séries com descanso curto (30 a 45 s), buscando o máximo de pump.',
  ],
  isometria: [
    'Isometria',
    'Segure parado na posição mais difícil pelo tempo indicado.',
  ],
  negativa: ['Negativa', 'Desça devagar, contando 3 a 4 segundos na volta.'],
  parcial: [
    'Parciais',
    'Ao falhar, faça repetições curtas na parte mais forte do movimento.',
  ],
}
// nome do grupo de exercícios ligados (feitos em sequência, sem descanso)
export const nomeGrupo = (n) =>
  n === 2 ? 'Bi-set' : n === 3 ? 'Tri-set' : n > 3 ? 'Circuito' : ''

// grupos de exercícios: cada um com os seguintes marcados "junto com o próximo"
export function grupos(exs) {
  const g = []
  for (let i = 0; i < exs.length; i++) {
    const atual = [i]
    while (exs[i]?.junta && i + 1 < exs.length) atual.push(++i)
    g.push(atual)
  }
  return g
}

// Passo a passo do treino: aquecimento, séries de trabalho e, nos grupos,
// uma série de cada exercício por rodada, com o descanso no fim da rodada.
export function montaPassos(exs) {
  const ps = []
  for (const g of grupos(exs)) {
    const rotulo = nomeGrupo(g.length)
    g.forEach((k) => {
      const a = exs[k].aquec
      const n = +a?.series || 0
      for (let w = 1; w <= n; w++)
        ps.push({
          ex: k,
          tipo: 'aquec',
          n: w,
          de: n,
          reps: a.reps || '15',
          carga: a.carga || 'leve',
          descanso: segundos(a.descanso || '30 s'),
          rotulo,
        })
    })
    const max = Math.max(...g.map((k) => Math.max(1, +exs[k].series || 1)))
    for (let sr = 1; sr <= max; sr++) {
      const daRodada = g.filter((k) => sr <= Math.max(1, +exs[k].series || 1))
      daRodada.forEach((k, j) =>
        ps.push({
          ex: k,
          tipo: 'serie',
          n: sr,
          de: Math.max(1, +exs[k].series || 1),
          reps: exs[k].reps,
          carga: exs[k].carga,
          // dentro do grupo, só descansa depois do último da rodada
          descanso:
            j === daRodada.length - 1
              ? segundos(exs[daRodada[daRodada.length - 1]].descanso)
              : 0,
          rotulo,
        }),
      )
    }
  }
  return ps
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
  const [passos] = useState(() => montaPassos(exs))
  const [p, setP] = useState(0)
  const [fase, setFase] = useState('serie') // serie | descanso | fim
  const [fimDescanso, setFimDescanso] = useState(0)
  const [descansoTotal, setDescansoTotal] = useState(0)
  const [pausado, setPausado] = useState(0) // segundos restantes quando pausou
  const [agora, setAgora] = useState(() => Date.now())
  const [feitas, setFeitas] = useState(0)
  const [salvo, setSalvo] = useState(false)
  const inicio = useRef(Date.now())
  const ultimoBipe = useRef(-1)

  const passo = passos[p]
  const ex = exs[passo?.ex]
  const restante =
    pausado || Math.max(0, Math.ceil((fimDescanso - agora) / 1000))
  const prepara = fase === 'descanso' && restante <= 10 && restante > 0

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

  // descanso: aviso aos 10 s (prepare-se), bipes 3-2-1, vibra e segue
  useEffect(() => {
    if (fase !== 'descanso' || pausado) return
    if (restante === 10 && ultimoBipe.current !== 10 && descansoTotal > 12) {
      ultimoBipe.current = 10
      bipe(740, 0.18)
      setTimeout(() => bipe(740, 0.18), 220)
      navigator.vibrate?.([120, 60, 120])
    }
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

  function avanca() {
    ultimoBipe.current = -1
    setPausado(0)
    if (p >= passos.length - 1) return setFase('fim')
    setP(p + 1)
    setFase('serie')
  }
  function serieFeita() {
    if (passo.tipo === 'serie') setFeitas((n) => n + 1)
    if (p >= passos.length - 1) return setFase('fim')
    const d = passo.descanso
    if (!d) {
      bipe(520, 0.08)
      return avanca()
    }
    setDescansoTotal(d)
    setFimDescanso(Date.now() + d * 1000)
    setFase('descanso')
    bipe(520, 0.08)
  }
  // pula pro primeiro passo de outro exercício
  const vaiPara = (k) => {
    const n = passos.findIndex((x) => x.ex === k)
    if (n < 0) return
    setP(n)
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

  const prox = passos[p + 1]
  const tec = TECNICAS[ex?.tecnica || '']
  // séries do exercício atual (só as de trabalho ou só as de aquecimento)
  const total = passo?.de || 1
  const serie = passo?.n || 1
  const aquec = passo?.tipo === 'aquec'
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
                  fase === 'fim' || passos.findLastIndex((x) => x.ex === k) < p
                    ? 'ok'
                    : k === passo?.ex
                      ? 'agora'
                      : ''
                }
                style={
                  k === passo?.ex && fase !== 'fim'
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
                    id: uid(),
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
        <main
          className={`gd-meio ${fase === 'serie' && p === passos.length - 1 ? 'gd-meio--ultima' : ''}`}
        >
          <div className="gd-gif">
            <Gif fonte={fonteGif(ex)} rotulo={ex.nome} />
            {fase === 'descanso' && (
              <div
                className={`gd-descanso ${prepara ? 'gd-descanso--prep' : ''}`}
              >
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
                  <small>
                    {!prepara
                      ? 'Descanso'
                      : prox && prox.ex !== passo.ex
                        ? 'Vá para'
                        : 'Prepare-se!'}
                  </small>
                  <b>{relogio(restante)}</b>
                  {prepara && prox && (
                    <em>
                      {exs[prox.ex].nome}
                      {prox.tipo === 'aquec' ? ' · aquecimento' : ''}
                    </em>
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="gd-info">
            <span className="gd-ex-n">
              Exercício {passo.ex + 1} de {exs.length}
              {passo.rotulo && <em className="gd-tag">{passo.rotulo}</em>}
              {aquec && <em className="gd-tag gd-tag--aq">Aquecimento</em>}
              {!aquec && ex.tecnica && <em className="gd-tag">{tec[0]}</em>}
            </span>
            <h2>{ex.nome || 'Exercício'}</h2>
            <div
              className={`gd-series ${aquec ? 'gd-series--aq' : ''}`}
              aria-label={`${aquec ? 'Aquecimento' : 'Série'} ${serie} de ${total}`}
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
                {aquec ? 'Aquecimento' : 'Série'} {serie} de {total}
              </span>
            </div>
            {fase === 'serie' && p === passos.length - 1 && (
              <p className="gd-ultima" aria-live="polite">
                <b>
                  Última série do treino
                  {aluno?.nome ? `, ${aluno.nome.split(' ')[0]}` : ''}! 🔥
                </b>
                Você chegou até aqui, agora é só fechar com tudo. Capriche nessa
                que o treino de hoje é seu! 💪
              </p>
            )}
            <div className="gd-numeros">
              <div>
                <small>Repetições</small>
                <b>{passo.reps || '-'}</b>
              </div>
              <div>
                <small>Carga</small>
                <b>{textoCarga(passo.carga) || '-'}</b>
              </div>
              <div>
                <small>Descanso</small>
                <b>
                  {passo.descanso
                    ? relogio(passo.descanso)
                    : passo.rotulo
                      ? 'já o próximo'
                      : '-'}
                </b>
              </div>
            </div>
            {!aquec && tec[1] && (
              <p className="gd-dica gd-dica--tec">
                <Zap size={16} /> <b>{tec[0]}:</b> {tec[1]}
              </p>
            )}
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
                    A seguir: <b>{exs[prox.ex].nome}</b> ·{' '}
                    {prox.tipo === 'aquec' ? 'aquecimento' : 'série'} {prox.n}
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
              <button
                onClick={() => vaiPara(passo.ex - 1)}
                disabled={passo.ex === 0}
              >
                <ChevronLeft size={18} /> Anterior
              </button>
              <button
                onClick={() => vaiPara(passo.ex + 1)}
                disabled={passo.ex === exs.length - 1}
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
