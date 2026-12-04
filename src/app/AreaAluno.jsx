import { useEffect, useState } from 'react'
import {
  ArrowLeft,
  BellRing,
  Cake,
  CalendarPlus,
  Camera,
  Check,
  Dumbbell,
  Droplets,
  LogOut,
  Play,
  Plus,
  Ruler,
  Salad,
  Scale,
  Target,
  Trash2,
} from 'lucide-react'
import PoweredNukze from '../components/PoweredNukze'
import Marca from './Marca'
import {
  dataBR,
  diasDesde,
  codigoSalvo,
  esquece,
  esqueceCodigo,
  iniciaAluno,
  modoOnline,
  hoje,
  lembra,
  mudaAluno,
  saiDoVistoPainel,
  uid,
  useLoja,
  vai,
  vistoDoPainel,
} from './dados'
import { Evolucao, Grafico, MEDIDAS, NovaMedida, ResumoCorpo } from './Comum'
import Pulsa from './Pulsa'
import Rolagem from './Rolagem'
import Gif from './Gif'
import Guiado, {
  TECNICAS,
  grupos,
  nomeGrupo,
  textoCarga,
  textoDescanso,
} from './Guiado'
import { fonteGif } from './movimentos'
import { FotosAluno } from './AntesDepois'
import InstalaApp from './InstalaApp'
import { diasDoNiver, idade } from './aniversario'

// Área do aluno: treino do dia (marca cada exercício e conclui), dieta,
// evolução (registra peso, altura e medidas, vê IMC e gráfico) e estratégias.
const ABAS = [
  ['treino', Dumbbell, 'Treino'],
  ['dieta', Salad, 'Dieta'],
  ['peso', Scale, 'Peso'],
  ['medidas', Ruler, 'Medidas'],
  ['fotos', Camera, 'Fotos'],
  ['estrategias', Target, 'Metas'],
]

// dias desde a última pesagem
const ultPeso = (a) => [...a.medidas].reverse().find((m) => m.peso)?.data

// saudação pela hora, frase do dia e contagem pro fim do ano
const saudacao = () => {
  const h = new Date().getHours()
  return h < 5
    ? 'BOA NOITE'
    : h < 12
      ? 'BOM DIA'
      : h < 18
        ? 'BOA TARDE'
        : 'BOA NOITE'
}
const FRASES = [
  'Constância vence intensidade. Aparece hoje que o resultado vem.',
  'Um treino de cada vez. O corpo que você quer é feito de dias comuns.',
  'Não precisa ser perfeito, precisa ser feito.',
  'Disciplina é lembrar o que você quer quando a vontade some.',
  'Cada série conta. Faz a de hoje bem feita.',
  'O progresso é lento, mas desistir não acelera nada.',
  'Você não vai se arrepender do treino que fez.',
  'Hoje é dia de ser 1% melhor que ontem.',
  'Seu único adversário é quem você era ontem.',
  'Cansaço passa. O orgulho de ter feito fica.',
  'Força não vem do que você consegue, vem do que você supera.',
  'Começa. A motivação aparece no meio do caminho.',
  'Pequenos passos todo dia levam longe.',
  'O treino de hoje é o resultado de amanhã.',
]
const fraseDoDia = () => {
  const d = new Date()
  const dia = Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 864e5)
  return FRASES[dia % FRASES.length]
}
function fimDoAno() {
  const d = new Date()
  const hojeZero = new Date(d.getFullYear(), d.getMonth(), d.getDate())
  const ultimo = new Date(d.getFullYear(), 11, 31)
  const n = Math.round((ultimo - hojeZero) / 864e5)
  if (n === 0) return 'Hoje é o último dia do ano. Fecha com treino!'
  if (n === 1) return 'Falta 1 dia para terminar o ano.'
  return `Faltam ${n} dias para terminar o ano.`
}

export default function AreaAluno({ id }) {
  const loja = useLoja()
  const aluno = loja.alunos.find((a) => a.id === id)
  const [aba, setAba] = useState('treino')
  const [buscando, setBuscando] = useState(modoOnline && !aluno)
  // o personal abriu pelo "Ver como aluno" do painel
  const doPainel = vistoDoPainel(aluno?.id)
  // o app instalado abre direto na área do último aluno que entrou
  useEffect(() => {
    if (aluno && !doPainel) lembra(aluno.id)
  }, [aluno, doPainel])
  // online: ao abrir de novo (ou pelo app), busca pelo código salvo
  useEffect(() => {
    if (!modoOnline || aluno) return setBuscando(false)
    iniciaAluno(codigoSalvo())
      .catch(() => '')
      .finally(() => setBuscando(false))
  }, [id]) // eslint-disable-line react-hooks/exhaustive-deps

  if (buscando)
    return (
      <div className="pn pn--aluno pn-vazio-tela">
        <span className="pn-gira" aria-label="Carregando" />
      </div>
    )
  if (!aluno)
    return (
      <div className="pn pn--aluno pn-vazio-tela">
        <p>Aluno não encontrado.</p>
        <button className="pn-bt" onClick={() => vai('/alunos')}>
          Voltar
        </button>
      </div>
    )

  const primeiro = aluno.nome.split(' ')[0]
  const anos = idade(aluno.nascimento)
  const niver = diasDoNiver(aluno.nascimento) // 0 = hoje, até 5 = atrasado
  return (
    <div className="pn pn--aluno">
      <Rolagem />
      <header className="pa-topo">
        <button className="pt-marca" onClick={() => vai('/')}>
          <Marca />
        </button>
        {doPainel ? (
          <div className="pa-topo__bts">
            <button
              className="pa-sair"
              onClick={() => {
                saiDoVistoPainel()
                vai('/painel')
              }}
            >
              <ArrowLeft size={16} /> Voltar ao painel
            </button>
          </div>
        ) : (
          <div className="pa-topo__bts">
            <InstalaApp />
            <button
              className="pa-sair"
              onClick={() => {
                esquece()
                esqueceCodigo()
                vai('/alunos')
              }}
            >
              <LogOut size={16} /> Sair
            </button>
          </div>
        )}
      </header>
      <main className="pa-meio">
        {niver !== null ? (
          <div className="pa-niver">
            <span className="pa-niver__festa" aria-hidden="true">
              🎉🎂🎉
            </span>
            <h1 className="pa-ola">
              <Pulsa
                texto={`FELIZ ANIVERSÁRIO${niver ? ' ATRASADO' : ''}, ${primeiro.toUpperCase()}!`}
              />
            </h1>
            <p className="pa-frase">
              {niver === 0
                ? `Hoje você completa ${anos} anos! Muita saúde, energia e treino em dia nesse novo ciclo. Parabéns!`
                : `Seu aniversário foi ${niver === 1 ? 'ontem' : `há ${niver} dias`}, mas ainda dá tempo: parabéns pelos ${anos} anos! Muita saúde e muito treino nesse novo ciclo.`}
            </p>
            <p className="pa-fimano">Um abraço do Mathias 💪</p>
          </div>
        ) : (
          <>
            <h1 className="pa-ola">
              <Pulsa texto={`${saudacao()}, ${primeiro.toUpperCase()}`} />
            </h1>
            <p className="pa-frase">{fraseDoDia()}</p>
            <p className="pa-fimano">{fimDoAno()}</p>
          </>
        )}
        <p className="pn-sub">
          {aluno.objetivo} · {aluno.plano || aluno.modalidade}
          {anos !== null && ` · ${anos} anos`}
        </p>
        {!aluno.nascimento && !doPainel && <PerguntaNiver aluno={aluno} />}
        <ResumoCorpo aluno={aluno} />
        <AvisoPeso
          aluno={aluno}
          dias={loja.config.lembretePesoDias}
          irPeso={() => setAba('peso')}
          naAba={aba === 'peso'}
        />
        <div className="pn-abas pa-abas" role="tablist">
          {ABAS.filter(([k]) => k !== 'dieta' || aluno.dieta?.mostrar).map(
            ([k, I, t]) => (
              <button
                key={k}
                role="tab"
                aria-selected={aba === k}
                className={aba === k ? 'on' : ''}
                onClick={() => setAba(k)}
              >
                <I size={16} /> {t}
              </button>
            ),
          )}
        </div>
        {aba === 'treino' && <Treino aluno={aluno} />}
        {aba === 'dieta' && aluno.dieta?.mostrar && <Dieta aluno={aluno} />}
        {aba === 'peso' && (
          <Peso aluno={aluno} dias={loja.config.lembretePesoDias} />
        )}
        {aba === 'medidas' && (
          <>
            <section className="pn-caixa">
              <h2>Registrar medidas</h2>
              <p className="pn-sub">
                Meça sempre no mesmo horário, com a fita firme sem apertar.
              </p>
              <NovaMedida aluno={aluno} />
            </section>
            <section className="pn-caixa">
              <h2>Sua evolução</h2>
              <Evolucao aluno={aluno} />
            </section>
          </>
        )}
        {aba === 'fotos' && <FotosAluno aluno={aluno} />}
        {aba === 'estrategias' && <Metas aluno={aluno} />}
      </main>
      <PoweredNukze className="pt-pnk" />
    </div>
  )
}

// aviso no topo quando passou da hora de se pesar
// pede a data de nascimento uma vez (some quando o aluno salva)
function PerguntaNiver({ aluno }) {
  const [data, setData] = useState('')
  const hojeTxt = hoje()
  const ok = /^\d{4}-\d{2}-\d{2}$/.test(data) && data < hojeTxt && data > '1900'
  return (
    <form
      className="pa-pergunta"
      onSubmit={(e) => {
        e.preventDefault()
        if (ok) mudaAluno(aluno.id, (a) => (a.nascimento = data))
      }}
    >
      <Cake size={20} />
      <label>
        <b>Quando é o seu aniversário?</b>
        <small>Pra gente comemorar com você no dia.</small>
        <input
          type="date"
          value={data}
          max={hojeTxt}
          min="1900-01-01"
          onChange={(e) => setData(e.target.value)}
          aria-label="Data de nascimento"
        />
      </label>
      <button className="pn-bt" type="submit" disabled={!ok}>
        Salvar
      </button>
    </form>
  )
}

function AvisoPeso({ aluno, dias, irPeso, naAba }) {
  const ult = ultPeso(aluno)
  const faz = ult ? diasDesde(ult) : null
  if (naAba || (faz !== null && faz < dias)) return null
  return (
    <button className="pa-aviso" onClick={irPeso}>
      <BellRing size={18} />
      <span>
        <b>Hora de se pesar!</b>{' '}
        {faz === null
          ? 'Registre seu primeiro peso.'
          : `Faz ${faz} dias desde a última pesagem.`}
      </span>
      <em>Registrar</em>
    </button>
  )
}

// lembrete no calendário do celular: arquivo .ics que repete a cada N dias
function baixaLembrete(dias) {
  const d = new Date()
  d.setDate(d.getDate() + 1)
  const ymd = d.toISOString().slice(0, 10).replace(/-/g, '')
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Mathias Ziegler//Area do aluno//PT',
    'BEGIN:VEVENT',
    'UID:pesagem-' + Date.now() + '@mathias',
    'DTSTAMP:' +
      new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) +
      'Z',
    `DTSTART:${ymd}T070000`,
    `DTEND:${ymd}T071000`,
    `RRULE:FREQ=DAILY;INTERVAL=${dias}`,
    'SUMMARY:Hora de se pesar',
    'DESCRIPTION:Em jejum\\, depois do banheiro. Registre na área do aluno.',
    'BEGIN:VALARM',
    'TRIGGER:PT0M',
    'ACTION:DISPLAY',
    'DESCRIPTION:Hora de se pesar',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }))
  a.download = 'lembrete-pesagem.ics'
  a.click()
  URL.revokeObjectURL(a.href)
}

// aba Peso: registro rápido de peso e altura, próxima pesagem e gráfico
function Peso({ aluno, dias }) {
  const [peso, setPeso] = useState('')
  const [altura, setAltura] = useState(aluno.altura || '')
  const [ok, setOk] = useState(false)
  const ult = ultPeso(aluno)
  const prox = ult
    ? new Date(new Date(ult + 'T12:00').getTime() + dias * 864e5)
        .toISOString()
        .slice(0, 10)
    : hoje()
  const num = (v) => +String(v).replace(',', '.')
  return (
    <>
      <section className="pn-caixa pa-peso">
        <h2>Registrar peso</h2>
        <form
          className="pa-peso__form"
          onSubmit={(e) => {
            e.preventDefault()
            if (!num(peso)) return
            mudaAluno(aluno.id, (a) => {
              if (altura) a.altura = num(altura)
              const i = a.medidas.findIndex((x) => x.data === hoje())
              if (i >= 0) a.medidas[i].peso = num(peso)
              else a.medidas.push({ data: hoje(), peso: num(peso) })
              a.medidas.sort((x, y) => x.data.localeCompare(y.data))
            })
            setPeso('')
            setOk(true)
          }}
        >
          <label className="pa-peso__grande">
            Peso de hoje
            <span>
              <input
                inputMode="decimal"
                value={peso}
                onChange={(e) => {
                  setOk(false)
                  setPeso(e.target.value)
                }}
                placeholder="70,5"
                required
              />
              kg
            </span>
          </label>
          <label>
            Altura (cm)
            <input
              inputMode="numeric"
              value={altura}
              onChange={(e) => setAltura(e.target.value)}
              placeholder="170"
            />
          </label>
          <button className="pn-bt pn-bt--grande" type="submit">
            <Plus size={18} /> Salvar
          </button>
          {ok && <span className="pn-ok">Peso salvo!</span>}
        </form>
        <div className="pa-peso__lembrete">
          <BellRing size={18} />
          <span>
            Pesagem a cada <b>{dias} dias</b>. Próxima:{' '}
            <b>{diasDesde(prox) >= 0 ? 'hoje' : dataBR(prox)}</b>
          </span>
          <button
            className="pn-bt pn-bt--linha"
            onClick={() => baixaLembrete(dias)}
          >
            <CalendarPlus size={16} /> Lembrete no celular
          </button>
        </div>
        <p className="pn-nota-peq">
          Dica: pese em jejum, depois de ir ao banheiro, sempre na mesma
          balança.
        </p>
      </section>
      <section className="pn-caixa">
        <h2>Seu peso</h2>
        <Grafico medidas={aluno.medidas} m={MEDIDAS[0]} />
      </section>
    </>
  )
}

function Treino({ aluno }) {
  // sugere a próxima divisão depois da última concluída
  const ult = aluno.registros[aluno.registros.length - 1]
  const iUlt = aluno.treinos.findIndex((t) => t.nome === ult?.treino)
  const [sel, setSel] = useState(
    iUlt >= 0 ? (iUlt + 1) % aluno.treinos.length : 0,
  )
  const [feitos, setFeitos] = useState({})
  const [guiado, setGuiado] = useState(false)
  const t = aluno.treinos[Math.min(sel, aluno.treinos.length - 1)]
  if (!t)
    return (
      <p className="pn-vazio">Seu personal ainda está montando o treino.</p>
    )
  const n = t.exercicios.filter((e) => feitos[e.id]).length
  const jaHoje = aluno.registros.some(
    (r) => r.data === hoje() && r.treino === t.nome,
  )
  const semana = aluno.registros.filter((r) => diasDesde(r.data) < 7).length

  return (
    <>
      <div className="pn-divisoes">
        {aluno.treinos.map((x, i) => (
          <button
            key={x.id}
            className={x === t ? 'on' : ''}
            onClick={() => {
              setSel(i)
              setFeitos({})
            }}
          >
            Treino {x.nome}
            <small>{x.foco}</small>
          </button>
        ))}
      </div>
      {t.exercicios.length > 0 && (
        <button className="pa-guiado" onClick={() => setGuiado(true)}>
          <span className="pa-guiado__play">
            <Play size={22} />
          </span>
          <span>
            <b>Começar treino guiado</b>
            <small>
              {t.exercicios.length} exercícios · série por série, com GIF e
              descanso cronometrado
            </small>
          </span>
        </button>
      )}
      {guiado && (
        <Guiado aluno={aluno} treino={t} fecha={() => setGuiado(false)} />
      )}
      <section className="pn-caixa">
        <div className="pa-progresso">
          <span>
            {n} de {t.exercicios.length} feitos
          </span>
          <i
            style={{ '--p': t.exercicios.length ? n / t.exercicios.length : 0 }}
          />
        </div>
        <ul className="pa-exs">
          {t.exercicios.map((e, i) => {
            const gr = grupos(t.exercicios).find((g) => g.includes(i))
            const noGrupo = gr.length > 1
            return (
              <li
                key={e.id}
                className={`${feitos[e.id] ? 'feito' : ''} ${noGrupo ? 'pa-ex--grupo' : ''}`}
              >
                <button
                  className="pn-check"
                  aria-label={`Marcar ${e.nome}`}
                  onClick={() => setFeitos((f) => ({ ...f, [e.id]: !f[e.id] }))}
                >
                  {feitos[e.id] && <Check size={14} />}
                </button>
                <Gif
                  fonte={fonteGif(e)}
                  rotulo={e.nome}
                  className="pa-ex__gif"
                />
                <div>
                  {(noGrupo && gr[0] === i) ||
                  e.tecnica ||
                  +e.aquec?.series > 0 ? (
                    <span className="pa-tags">
                      {noGrupo && gr[0] === i && (
                        <em>{nomeGrupo(gr.length)}</em>
                      )}
                      {e.tecnica && <em>{TECNICAS[e.tecnica]?.[0]}</em>}
                      {+e.aquec?.series > 0 && (
                        <em className="aq">+{e.aquec.series} aquecimento</em>
                      )}
                    </span>
                  ) : null}
                  <b>{e.nome}</b>
                  <span>
                    {e.series} x {e.reps}
                    {e.carga && ` · ${textoCarga(e.carga)}`}
                    {noGrupo && gr[gr.length - 1] !== i
                      ? ' · sem descanso, já o próximo'
                      : e.descanso &&
                        ` · descanso ${textoDescanso(e.descanso)}`}
                  </span>
                  {e.tecnica && <small>{TECNICAS[e.tecnica]?.[1]}</small>}
                  {e.obs && <small>{e.obs}</small>}
                </div>
              </li>
            )
          })}
        </ul>
        <button
          className="pn-bt pn-bt--grande"
          disabled={jaHoje}
          onClick={() =>
            mudaAluno(aluno.id, (a) =>
              a.registros.push({ id: uid(), data: hoje(), treino: t.nome }),
            )
          }
        >
          {jaHoje ? (
            <>
              <Check size={18} /> Treino {t.nome} concluído hoje
            </>
          ) : (
            `Concluir treino ${t.nome}`
          )}
        </button>
      </section>
      <section className="pn-caixa">
        <h2>Seus treinos</h2>
        <p className="pn-sub">{semana} nos últimos 7 dias</p>
        <div className="pa-registros">
          {[...aluno.registros]
            .reverse()
            .slice(0, 8)
            .map((r, i) => (
              <span
                key={i}
                title={
                  r.duracao ? `Guiado: ${Math.round(r.duracao / 60)} min` : ''
                }
              >
                <b>{r.treino}</b>
                {dataBR(r.data).slice(0, 5)}
                {r.guiado && (
                  <em>{Math.max(1, Math.round(r.duracao / 60))} min</em>
                )}
              </span>
            ))}
          {!aluno.registros.length && (
            <p className="pn-vazio">Conclua o primeiro treino!</p>
          )}
        </div>
      </section>
    </>
  )
}

function Dieta({ aluno }) {
  const d = aluno.dieta
  if (!d.refeicoes.length)
    return <p className="pn-vazio">Seu personal ainda está montando a dieta.</p>
  return (
    <>
      <div className="pn-numeros pa-macros">
        <div>
          <small>Calorias</small>
          <b>{d.kcal || '-'}</b>
          <em>kcal</em>
        </div>
        <div>
          <small>Proteína</small>
          <b>{d.prot || '-'}g</b>
        </div>
        <div>
          <small>Carboidrato</small>
          <b>{d.carb || '-'}g</b>
        </div>
        <div>
          <small>Gordura</small>
          <b>{d.gord || '-'}g</b>
        </div>
        <div>
          <small>
            <Droplets size={12} /> Água
          </small>
          <b>{d.agua || '-'} L</b>
        </div>
      </div>
      <section className="pn-caixa">
        <ol className="pa-refs">
          {[...d.refeicoes]
            .sort((a, b) => a.hora.localeCompare(b.hora))
            .map((r) => (
              <li key={r.id}>
                <time>{r.hora}</time>
                <div>
                  <b>{r.nome}</b>
                  <span>{r.itens}</span>
                </div>
              </li>
            ))}
        </ol>
        {d.obs && <p className="pa-obs">{d.obs}</p>}
      </section>
    </>
  )
}

function Metas({ aluno }) {
  const [txt, setTxt] = useState('')
  const doPersonal = aluno.estrategias.filter((e) => e.de !== 'aluno')
  const minhas = aluno.estrategias.filter((e) => e.de === 'aluno')
  const marca = (eid) =>
    mudaAluno(aluno.id, (a) => {
      const x = a.estrategias.find((y) => y.id === eid)
      x.feito = !x.feito
    })
  const Item = ({ e, apaga }) => (
    <li className={e.feito ? 'feito' : ''}>
      <button
        className="pn-check"
        aria-label={e.feito ? 'Marcar como pendente' : 'Marcar como cumprida'}
        onClick={() => marca(e.id)}
      >
        {e.feito && <Check size={14} />}
      </button>
      <span>{e.texto}</span>
      {apaga && (
        <button
          className="pn-icone"
          aria-label="Apagar"
          onClick={() =>
            mudaAluno(
              aluno.id,
              (a) =>
                (a.estrategias = a.estrategias.filter((x) => x.id !== e.id)),
            )
          }
        >
          <Trash2 size={15} />
        </button>
      )}
    </li>
  )
  return (
    <>
      <section className="pn-caixa">
        <h2>Estratégias do seu personal</h2>
        <ul className="pn-estr">
          {doPersonal.map((e) => (
            <Item key={e.id} e={e} />
          ))}
          {!doPersonal.length && <p className="pn-vazio">Nenhuma ainda.</p>}
        </ul>
      </section>
      <section className="pn-caixa">
        <h2>Suas estratégias</h2>
        <p className="pn-sub">
          O que você vai fazer pra chegar lá. Seu personal vê também.
        </p>
        <ul className="pn-estr">
          {minhas.map((e) => (
            <Item key={e.id} e={e} apaga />
          ))}
        </ul>
        <form
          className="pn-form pn-form--linha"
          onSubmit={(ev) => {
            ev.preventDefault()
            if (!txt.trim()) return
            mudaAluno(aluno.id, (a) =>
              a.estrategias.push({
                id: uid(),
                de: 'aluno',
                feito: false,
                texto: txt.trim(),
              }),
            )
            setTxt('')
          }}
        >
          <label className="pn-cresce">
            Nova estratégia
            <input
              value={txt}
              onChange={(e) => setTxt(e.target.value)}
              placeholder="Ex.: deixar a roupa de treino separada na noite anterior"
            />
          </label>
          <button className="pn-bt" type="submit">
            <Plus size={16} /> Adicionar
          </button>
        </form>
      </section>
    </>
  )
}
