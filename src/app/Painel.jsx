import { useEffect, useRef, useState } from 'react'
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Cake,
  Camera,
  Check,
  CloudOff,
  Dumbbell,
  Inbox,
  LayoutDashboard,
  MessageCircle,
  Plus,
  BarChart3,
  Briefcase,
  Copy,
  FileText,
  Images,
  LifeBuoy,
  Loader2,
  LogOut,
  RefreshCw,
  Settings,
  SlidersHorizontal,
  Wallet,
  Ruler,
  Salad,
  Search,
  Target,
  Trash2,
  UserPlus,
  UserRound,
  Users,
  X,
} from 'lucide-react'
import { pergunta } from './Confirma'
import PoweredNukze from '../components/PoweredNukze'
import Marca from './Marca'
import Rolagem from './Rolagem'
import Gif from './Gif'
import EscolheGif from './EscolheGif'
import { TECNICAS, grupos, nomeGrupo, segundos } from './Guiado'
import { MOVIMENTOS, VIDEOS, fonteGif, nomeFonte } from './movimentos'
import { CATALOGO } from './catalogo'
import { diaMes, faltaProNiver, idade } from './aniversario'

// nomes pra sugerir no campo do exercício
const NOMES_EX = [
  ...new Set([
    ...VIDEOS.map((k) => nomeFonte('video:' + k)),
    MOVIMENTOS.cardio.nome,
    ...CATALOGO.map((e) => e.nome),
  ]),
]
import {
  MODALIDADES,
  OBJETIVOS,
  objetivosDe,
  dataBR,
  diasDesde,
  iniciaEquipe,
  linkZap,
  logado,
  modoOnline,
  muda,
  novoCodigo,
  sai,
  mudaAluno,
  novoAluno,
  uid,
  useLoja,
  marcaVistoDoPainel,
  vai,
  avisoOk,
  erro,
  useSalvamento,
} from './dados'
import { Evolucao, NovaMedida, ResumoCorpo, ultimo } from './Comum'
import Servicos from './Servicos'
import Contratos from './Contratos'
import Caixa from './Caixa'
import Relatorios from './Relatorios'
import Portfolio from './Portfolio'
import Config from './Config'
import Suporte from './Suporte'
import Escolhe from './Escolhe'
import Login from './Login'
import { saiEquipe, sessaoEquipe } from './banco'
import { EditaAntesDepois } from './AntesDepois'

// Painel do personal: visão geral, alunos (treino, dieta, medidas,
// estratégias e dados de cada um) e pedidos do "Quero ser aluno".
const zap = linkZap

export default function Painel() {
  // offline: login local; online: sessão do Supabase + estar na equipe
  const [ok, setOk] = useState(modoOnline ? null : logado)
  const [falhou, setFalhou] = useState('')
  const abre = () =>
    modoOnline
      ? iniciaEquipe()
          .then(() => setOk(true))
          .catch((e) => {
            console.error(e)
            setFalhou('Não deu pra carregar o painel. Tente de novo.')
            setOk(false)
          })
      : setOk(true)
  useEffect(() => {
    if (!modoOnline) return
    sessaoEquipe()
      .then((s) => (s ? abre() : setOk(false)))
      .catch(() => setOk(false))
  }, []) // eslint-disable-line react-hooks/exhaustive-deps
  if (ok === null)
    return (
      <div className="pn pn-vazio-tela">
        <span className="pn-gira" aria-label="Carregando" />
      </div>
    )
  if (!ok)
    return (
      <>
        <Login pronto={abre} />
        {falhou && <p className="lg-falha">{falhou}</p>}
      </>
    )
  return <PainelDentro />
}

function PainelDentro() {
  const loja = useLoja()
  const [aba, setAba] = useState('resumo')
  const [alunoId, setAlunoId] = useState(null)
  const aluno = loja.alunos.find((a) => a.id === alunoId)
  const novos = loja.pedidos.filter((p) => p.status === 'novo').length

  const abre = (a) => {
    setAba('alunos')
    setAlunoId(a)
    scrollTo(0, 0)
  }
  const MENU = [
    ['resumo', LayoutDashboard, 'Visão geral'],
    ['alunos', Users, 'Alunos'],
    ['pedidos', Inbox, 'Pedidos', novos],
    ['contratos', FileText, 'Contratos'],
    ['caixa', Wallet, 'Caixa'],
    ['servicos', Briefcase, 'Serviços'],
    ['portfolio', Images, 'Portfólio'],
    ['relatorios', BarChart3, 'Relatórios'],
    ['config', Settings, 'Configurações'],
    ['suporte', LifeBuoy, 'Suporte'],
  ]

  return (
    <div className="pn">
      <Rolagem />
      <AvisoAlteracao />
      <aside className="pn-lado">
        {/* só a marca: o site abre pelo "Ver o site" (sem volta acidental) */}
        <span className="pt-marca">
          <Marca />
        </span>
        <small className="pn-lado__papel">Painel do personal</small>
        <nav>
          {MENU.map(([k, I, t, n]) => (
            <button
              key={k}
              className={aba === k ? 'on' : ''}
              onClick={() => {
                setAba(k)
                setAlunoId(null)
              }}
            >
              <I size={18} /> <span>{t}</span>
              {n > 0 && <em>{n}</em>}
            </button>
          ))}
        </nav>
        <div className="pn-lado__pe">
          <button onClick={() => vai('/')}>Ver o site</button>
          <button
            onClick={async () => {
              if (modoOnline) await saiEquipe()
              else sai()
              vai('/')
              if (modoOnline) location.reload()
            }}
          >
            <LogOut size={14} /> Sair
          </button>
        </div>
      </aside>

      <main className="pn-meio">
        {aba === 'resumo' && (
          <Resumo loja={loja} abre={abre} irPedidos={() => setAba('pedidos')} />
        )}
        {aba === 'alunos' && !aluno && <ListaAlunos loja={loja} abre={abre} />}
        {aba === 'alunos' && aluno && (
          <Aluno aluno={aluno} volta={() => setAlunoId(null)} />
        )}
        {aba === 'pedidos' && <Pedidos loja={loja} abre={abre} />}
        {aba === 'contratos' && <Contratos loja={loja} />}
        {aba === 'caixa' && <Caixa loja={loja} />}
        {aba === 'servicos' && <Servicos loja={loja} />}
        {aba === 'portfolio' && <Portfolio loja={loja} abre={abre} />}
        {aba === 'relatorios' && <Relatorios loja={loja} />}
        {aba === 'config' && <Config />}
        {aba === 'suporte' && <Suporte />}
        <PoweredNukze className="pt-pnk" />
      </main>
    </div>
  )
}

function Resumo({ loja, abre, irPedidos }) {
  const ativos = loja.alunos.filter((a) => a.ativo)
  const semana = ativos.reduce(
    (s, a) => s + a.registros.filter((r) => diasDesde(r.data) < 7).length,
    0,
  )
  const aviso = loja.config.avisoVencimentoDias
  const vencendo = ativos
    .filter((a) => diasDesde(a.vence) >= -aviso)
    .sort((a, b) => a.vence.localeCompare(b.vence))
  const pesoDias = loja.config.lembretePesoDias
  const ultPeso = (a) => [...a.medidas].reverse().find((m) => m.peso)?.data
  const semPeso = ativos.filter((a) => diasDesde(ultPeso(a)) >= pesoDias)
  const novos = loja.pedidos.filter((p) => p.status === 'novo')
  // aniversários: hoje e nos próximos 7 dias
  const niver = ativos
    .map((a) => [a, faltaProNiver(a.nascimento)])
    .filter(([, f]) => f !== null && f <= 7)
    .sort((x, y) => x[1] - y[1])
  return (
    <>
      <h1 className="pn-tit">Bom treino, Mathias</h1>
      <div className="pn-kpis">
        <div>
          <small>Alunos ativos</small>
          <b>{ativos.length}</b>
        </div>
        <div>
          <small>Treinos feitos em 7 dias</small>
          <b>{semana}</b>
        </div>
        <button onClick={irPedidos}>
          <small>Pedidos novos</small>
          <b>{novos.length}</b>
        </button>
        <div>
          <small>Planos vencendo ({aviso} dias)</small>
          <b>{vencendo.length}</b>
        </div>
      </div>
      {niver.length > 0 && (
        <section className="pn-caixa pn-niver">
          <h2>
            <Cake size={18} /> Aniversários da semana
          </h2>
          {niver.map(([a, f]) => (
            <div key={a.id} className="pn-linha">
              <button className="pn-link" onClick={() => abre(a.id)}>
                {a.nome}
              </button>
              <span>
                {diaMes(a.nascimento)} · {idade(a.nascimento) + (f ? 1 : 0)}{' '}
                anos
              </span>
              <em className={f ? 'atencao' : 'bom'}>
                {f === 0 ? 'hoje!' : f === 1 ? 'amanhã' : `em ${f} dias`}
              </em>
              <a
                className="pn-icone"
                href={zap(
                  a.fone,
                  f === 0
                    ? `Feliz aniversário, ${a.nome.split(' ')[0]}! 🎉 Muita saúde e treino em dia nesse novo ciclo!`
                    : `Oi ${a.nome.split(' ')[0]}!`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Mandar parabéns no WhatsApp"
              >
                <MessageCircle size={16} />
              </a>
            </div>
          ))}
        </section>
      )}
      <div className="pn-duas">
        <section className="pn-caixa">
          <h2>Sem se pesar há {pesoDias} dias ou mais</h2>
          {semPeso.length ? (
            semPeso.map((a) => (
              <div key={a.id} className="pn-linha">
                <button className="pn-link" onClick={() => abre(a.id)}>
                  {a.nome}
                </button>
                <span>
                  {ultPeso(a)
                    ? `último: ${dataBR(ultPeso(a))}`
                    : 'nunca registrou'}
                </span>
                <a
                  className="pn-icone"
                  href={zap(
                    a.fone,
                    `Oi ${a.nome.split(' ')[0]}! Bora registrar teu peso na área do aluno?`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Lembrar no WhatsApp"
                >
                  <MessageCircle size={16} />
                </a>
              </div>
            ))
          ) : (
            <p className="pn-vazio">Todo mundo em dia.</p>
          )}
        </section>
        <section className="pn-caixa">
          <h2>Planos vencendo</h2>
          {vencendo.length ? (
            vencendo.map((a) => (
              <div key={a.id} className="pn-linha">
                <button className="pn-link" onClick={() => abre(a.id)}>
                  {a.nome}
                </button>
                <span>
                  {a.plano || 'sem plano'} · {dataBR(a.vence)}
                </span>
                <em className={diasDesde(a.vence) > 0 ? 'ruim' : 'atencao'}>
                  {diasDesde(a.vence) > 0
                    ? `venceu há ${diasDesde(a.vence)} dias`
                    : `em ${-diasDesde(a.vence)} dias`}
                </em>
              </div>
            ))
          ) : (
            <p className="pn-vazio">
              Nenhum vencendo nos próximos {aviso} dias.
            </p>
          )}
        </section>
      </div>
      <section className="pn-caixa">
        <h2>Últimos treinos concluídos</h2>
        {ativos
          .flatMap((a) => a.registros.map((r) => ({ ...r, a })))
          .sort((x, y) => y.data.localeCompare(x.data))
          .slice(0, 6)
          .map((r, i) => (
            <div key={i} className="pn-linha">
              <button className="pn-link" onClick={() => abre(r.a.id)}>
                {r.a.nome}
              </button>
              <span>
                Treino {r.treino} · {dataBR(r.data)}
              </span>
            </div>
          ))}
      </section>
    </>
  )
}

function ListaAlunos({ loja, abre }) {
  const [busca, setBusca] = useState('')
  const [novo, setNovo] = useState(false)
  const lista = loja.alunos.filter((a) =>
    a.nome.toLowerCase().includes(busca.toLowerCase()),
  )
  return (
    <>
      <div className="pn-cab">
        <h1 className="pn-tit">Alunos</h1>
        <button className="pn-bt" onClick={() => setNovo((v) => !v)}>
          {novo ? <X size={16} /> : <UserPlus size={16} />}{' '}
          {novo ? 'Cancelar' : 'Novo aluno'}
        </button>
      </div>
      {novo && <NovoAluno pronto={(id) => abre(id)} />}
      <label className="pn-busca">
        <Search size={16} />
        <input
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          placeholder="Buscar aluno"
          aria-label="Buscar aluno"
        />
      </label>
      <div className="pn-alunos">
        {lista.map((a) => {
          const peso = ultimo(a, 'peso')
          const venc = diasDesde(a.vence) >= -loja.config.avisoVencimentoDias
          return (
            <button
              key={a.id}
              className={`pn-aluno ${a.ativo ? '' : 'pn-aluno--off'}`}
              onClick={() => abre(a.id)}
            >
              <span className="pn-avatar">{a.nome[0]}</span>
              <div>
                <b>{a.nome}</b>
                <small>
                  {a.objetivo} · {a.modalidade}
                  {!a.ativo && ' · inativo'}
                </small>
              </div>
              <span className="pn-aluno__info">
                {peso ? `${String(peso).replace('.', ',')} kg` : 'sem peso'}
                {venc && <em>vence {dataBR(a.vence).slice(0, 5)}</em>}
              </span>
            </button>
          )
        })}
        {!lista.length && <p className="pn-vazio">Ninguém com esse nome.</p>}
      </div>
    </>
  )
}

// guarda um objetivo novo nas opções (Configurações)
const salvaObjetivo = (t) =>
  muda((s) => {
    s.config.objetivos = [...(s.config.objetivos || []), t]
  })

function NovoAluno({ pronto, base = {} }) {
  const loja = useLoja()
  const [f, setF] = useState({
    nome: '',
    fone: '',
    objetivo: OBJETIVOS[0],
    modalidade: MODALIDADES[0],
    plano: '',
    ...base,
  })
  const set = (k) => (e) => setF((x) => ({ ...x, [k]: e.target.value }))
  return (
    <form
      className="pn-caixa pn-form"
      onSubmit={(e) => {
        e.preventDefault()
        pronto(novoAluno(f))
      }}
    >
      <label>
        Nome
        <input required value={f.nome} onChange={set('nome')} />
      </label>
      <label>
        WhatsApp
        <input
          value={f.fone}
          onChange={set('fone')}
          inputMode="tel"
          placeholder="(  ) 9 9999-9999"
        />
      </label>
      <Escolhe
        rotulo="Objetivo"
        valor={f.objetivo}
        opcoes={objetivosDe(loja.config)}
        muda={(v) => setF((x) => ({ ...x, objetivo: v }))}
        salvaNova={salvaObjetivo}
        placeholder="Ex.: Preparação pra corrida"
      />
      <label>
        Modalidade
        <select value={f.modalidade} onChange={set('modalidade')}>
          {MODALIDADES.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </label>
      <label>
        Plano
        <input
          value={f.plano}
          onChange={set('plano')}
          placeholder="Ex.: Presencial 2x"
        />
      </label>
      <button className="pn-bt" type="submit">
        <Plus size={16} /> Cadastrar
      </button>
    </form>
  )
}

const ABAS = [
  ['treino', Dumbbell, 'Treino'],
  ['dieta', Salad, 'Dieta'],
  ['medidas', Ruler, 'Medidas'],
  ['estrategias', Target, 'Estratégias'],
  ['fotos', Camera, 'Antes e depois'],
  ['dados', UserRound, 'Dados'],
]

function Aluno({ aluno, volta }) {
  const [aba, setAba] = useState('treino')
  return (
    <>
      <button className="pn-voltar" onClick={volta}>
        <ArrowLeft size={16} /> Alunos
      </button>
      <div className="pn-cab">
        <div className="pn-cab__nome">
          <span className="pn-avatar pn-avatar--g">{aluno.nome[0]}</span>
          <div>
            <h1 className="pn-tit">{aluno.nome}</h1>
            <small>
              {aluno.objetivo} · {aluno.modalidade}
            </small>
          </div>
        </div>
        <CodigoAluno aluno={aluno} />
        <div className="pn-cab__bts">
          <StatusSalvo />
          <button
            className="pn-bt pn-bt--linha"
            onClick={() => {
              marcaVistoDoPainel(aluno.id)
              vai('/aluno/' + aluno.id)
            }}
          >
            Ver como aluno
          </button>
          {aluno.fone && (
            <a
              className="pn-bt pn-bt--linha"
              href={zap(aluno.fone)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={16} /> WhatsApp
            </a>
          )}
        </div>
      </div>
      <ResumoCorpo aluno={aluno} />
      <div className="pn-abas pn-abas--aluno" role="tablist">
        {ABAS.map(([k, I, t]) => (
          <button
            key={k}
            role="tab"
            aria-selected={aba === k}
            className={aba === k ? 'on' : ''}
            onClick={() => setAba(k)}
          >
            <I size={16} /> {t}
          </button>
        ))}
      </div>
      {aba === 'treino' && <EditaTreino aluno={aluno} />}
      {aba === 'dieta' && <EditaDieta aluno={aluno} />}
      {aba === 'medidas' && (
        <>
          <section className="pn-caixa">
            <h2>Registrar medida</h2>
            <NovaMedida aluno={aluno} />
          </section>
          <section className="pn-caixa">
            <h2>Evolução</h2>
            <Evolucao aluno={aluno} apaga />
          </section>
        </>
      )}
      {aba === 'estrategias' && <EditaEstrategias aluno={aluno} />}
      {aba === 'fotos' && <EditaAntesDepois aluno={aluno} />}
      {aba === 'dados' && <EditaDados aluno={aluno} volta={volta} />}
    </>
  )
}

// notificação no topo depois de cada alteração salva (espera ele parar de
// digitar 1 s pra não piscar a cada letra)
function AvisoAlteracao() {
  const { estado, quando } = useSalvamento()
  const inicio = useRef(quando)
  const [vis, setVis] = useState(false)
  useEffect(() => {
    if (quando === inicio.current || estado !== 'ok') return
    const t = setTimeout(() => setVis(true), 1000)
    return () => clearTimeout(t)
  }, [estado, quando])
  useEffect(() => {
    if (!vis) return
    const t = setTimeout(() => setVis(false), 2500)
    return () => clearTimeout(t)
  }, [vis])
  return vis ? (
    <div className="pn-alterou" role="status">
      <Check size={17} /> Alteração salva
    </div>
  ) : null
}

// salvamento automático: mostra se está salvando, salvo ou se falhou
function StatusSalvo() {
  const { estado } = useSalvamento()
  if (estado === 'salvando')
    return (
      <span className="pn-salvo pn-salvo--indo" role="status">
        <Loader2 size={15} /> Salvando...
      </span>
    )
  if (estado === 'erro')
    return (
      <span className="pn-salvo pn-salvo--erro" role="status">
        <CloudOff size={15} /> Não salvou
      </span>
    )
  return (
    <span
      className="pn-salvo"
      role="status"
      title="Cada alteração salva sozinha e já aparece pro aluno"
    >
      <Check size={15} /> Tudo salvo
    </span>
  )
}

// campo que grava direto no aluno a cada tecla
function Campo({ valor, grava, rotulo, ...p }) {
  return (
    <label>
      {rotulo}
      <input
        value={valor ?? ''}
        onChange={(e) => grava(e.target.value)}
        {...p}
      />
    </label>
  )
}

function EditaTreino({ aluno }) {
  const [sel, setSel] = useState(0)
  const [gifDe, setGifDe] = useState(null)
  const [aberto, setAberto] = useState(null) // id do exercício com "avançado" aberto
  const status = useSalvamento()
  const t = aluno.treinos[Math.min(sel, aluno.treinos.length - 1)]
  const ti = aluno.treinos.indexOf(t)
  const m = (fn) => mudaAluno(aluno.id, (a) => fn(a.treinos[ti], a))
  const LETRAS = 'ABCDEFG'
  return (
    <section className="pn-caixa">
      <div className="pn-divisoes">
        {aluno.treinos.map((x, i) => (
          <button
            key={x.id}
            className={i === ti ? 'on' : ''}
            onClick={() => setSel(i)}
          >
            Treino {x.nome}
            <small>{x.foco}</small>
          </button>
        ))}
        {aluno.treinos.length < 7 && (
          <button
            className="pn-divisoes__mais"
            onClick={() => {
              mudaAluno(aluno.id, (a) =>
                a.treinos.push({
                  id: uid(),
                  nome: LETRAS[a.treinos.length],
                  foco: 'Novo treino',
                  exercicios: [],
                }),
              )
              setSel(aluno.treinos.length)
            }}
          >
            <Plus size={16} /> Divisão
          </button>
        )}
      </div>
      {t && (
        <>
          <div className="pn-form pn-form--linha">
            <Campo
              rotulo="Foco do treino"
              valor={t.foco}
              grava={(v) => m((x) => (x.foco = v))}
            />
            {aluno.treinos.length > 1 && (
              <button
                className="pn-bt pn-bt--perigo"
                onClick={async () => {
                  if (
                    !(await pergunta({
                      titulo: `Apagar o treino ${t.nome}?`,
                      sim: 'Apagar treino',
                    }))
                  )
                    return
                  mudaAluno(aluno.id, (a) => {
                    a.treinos.splice(ti, 1)
                    a.treinos.forEach((x, i) => (x.nome = LETRAS[i]))
                  })
                  setSel(0)
                }}
              >
                <Trash2 size={15} /> Apagar treino
              </button>
            )}
          </div>
          <div className="pn-exs">
            <div className="pn-ex pn-ex--cab" aria-hidden="true">
              <span>GIF</span>
              <span>Exercício</span>
              <span>Séries</span>
              <span>Reps</span>
              <span>Carga</span>
              <span>Descanso</span>
              <span>Observação</span>
              <span />
            </div>
            {t.exercicios.map((e, i) => {
              const gr = grupos(t.exercicios).find((g) => g.includes(i))
              const noGrupo = gr.length > 1
              const me = (k) => (v) =>
                m((x) => (x.exercicios[i][k] = k === 'series' ? +v || '' : v))
              const troca = (d) =>
                m((x) => {
                  const j = i + d
                  if (j < 0 || j >= x.exercicios.length) return
                  ;[x.exercicios[i], x.exercicios[j]] = [
                    x.exercicios[j],
                    x.exercicios[i],
                  ]
                })
              return (
                <div
                  key={e.id}
                  className={`pn-ex-bloco ${noGrupo ? 'pn-ex-bloco--grupo' : ''} ${noGrupo && gr[0] === i ? 'pn-ex-bloco--ini' : ''} ${noGrupo && gr[gr.length - 1] === i ? 'pn-ex-bloco--fim' : ''}`}
                >
                  {noGrupo && gr[0] === i && (
                    <span className="pn-grupo">{nomeGrupo(gr.length)}</span>
                  )}
                  <div className="pn-ex">
                    <button
                      className="pn-ex__gif"
                      onClick={() => setGifDe(i)}
                      aria-label={`Trocar o GIF de ${e.nome || 'exercício'}`}
                      title="Trocar o GIF"
                    >
                      <Gif fonte={fonteGif(e)} rotulo={e.nome} />
                    </button>
                    <label className="pn-campo pn-campo--nome">
                      <small>Exercício</small>
                      <input
                        value={e.nome}
                        onChange={(ev) => me('nome')(ev.target.value)}
                        placeholder="Nome do exercício"
                        list="pn-nomes-ex"
                      />
                    </label>
                    <label className="pn-campo pn-campo--series">
                      <small>Séries</small>
                      <input
                        value={e.series}
                        onChange={(ev) => me('series')(ev.target.value)}
                        inputMode="numeric"
                        placeholder="3"
                      />
                    </label>
                    <label className="pn-campo pn-campo--reps">
                      <small>Repetições</small>
                      <input
                        value={e.reps}
                        onChange={(ev) => me('reps')(ev.target.value)}
                        placeholder="10-12"
                      />
                    </label>
                    <label className="pn-campo pn-campo--carga">
                      <small>Carga (kg)</small>
                      <input
                        value={e.carga}
                        onChange={(ev) => me('carga')(ev.target.value)}
                        inputMode="decimal"
                        placeholder="20"
                      />
                    </label>
                    <div className="pn-campo pn-campo--desc">
                      <small>Descanso</small>
                      <CampoDescanso valor={e.descanso} muda={me('descanso')} />
                    </div>
                    <label className="pn-campo pn-campo--obs">
                      <small>Dica de execução</small>
                      <input
                        value={e.obs}
                        onChange={(ev) => me('obs')(ev.target.value)}
                        placeholder="Ex.: desça devagar, 3 s"
                      />
                    </label>
                    <span className="pn-ex__acoes">
                      <button
                        className={`pn-icone ${aberto === e.id ? 'on' : ''} ${e.tecnica || e.junta || +e.aquec?.series ? 'tem' : ''}`}
                        onClick={() => setAberto(aberto === e.id ? null : e.id)}
                        aria-label="Opções avançadas"
                        title="Técnica, bi-set e aquecimento"
                      >
                        <SlidersHorizontal size={15} />
                      </button>
                      <button
                        className="pn-icone"
                        onClick={() => troca(-1)}
                        aria-label="Subir"
                        disabled={i === 0}
                      >
                        <ArrowUp size={15} />
                      </button>
                      <button
                        className="pn-icone"
                        onClick={() => troca(1)}
                        aria-label="Descer"
                        disabled={i === t.exercicios.length - 1}
                      >
                        <ArrowDown size={15} />
                      </button>
                      <button
                        className="pn-icone"
                        onClick={() => m((x) => x.exercicios.splice(i, 1))}
                        aria-label="Apagar exercício"
                      >
                        <Trash2 size={15} />
                      </button>
                    </span>
                  </div>
                  {(e.tecnica || +e.aquec?.series > 0) && aberto !== e.id && (
                    <div className="pn-ex__tags">
                      {+e.aquec?.series > 0 && (
                        <em className="aq">
                          {e.aquec.series}x aquecimento · {e.aquec.reps || 15}{' '}
                          reps
                        </em>
                      )}
                      {e.tecnica && <em>{TECNICAS[e.tecnica]?.[0]}</em>}
                    </div>
                  )}
                  {aberto === e.id && (
                    <Avancado
                      e={e}
                      ultimo={i === t.exercicios.length - 1}
                      grava={(fn) => m((x) => fn(x.exercicios[i]))}
                    />
                  )}
                </div>
              )
            })}
          </div>
          <button
            className="pn-bt pn-bt--linha"
            onClick={() =>
              m((x) =>
                x.exercicios.push({
                  id: uid(),
                  nome: '',
                  series: 3,
                  reps: '10-12',
                  carga: '',
                  descanso: '60 s',
                  obs: '',
                }),
              )
            }
          >
            <Plus size={16} /> Exercício
          </button>
          <button
            className="pn-bt pn-pronto"
            onClick={() => {
              setAberto(null)
              if (status.estado === 'erro')
                return erro(
                  'O treino não salvou. Confira a internet e tente de novo.',
                )
              avisoOk(
                `Treino ${t.nome} salvo! ${aluno.nome.split(' ')[0]} já vê no app.`,
              )
            }}
          >
            <Check size={16} /> Treino pronto
          </button>
          {/* sugestões ao digitar: principais primeiro, depois o catálogo */}
          <datalist id="pn-nomes-ex">
            {NOMES_EX.map((n) => (
              <option key={n} value={n} />
            ))}
          </datalist>
          {gifDe !== null && t.exercicios[gifDe] && (
            <EscolheGif
              ex={t.exercicios[gifDe]}
              escolhe={(g, nome) =>
                m((x) => {
                  const ex = x.exercicios[gifDe]
                  ex.gif = g
                  // troca o nome se estava vazio ou era de outro da biblioteca
                  const atual = String(ex.nome || '').trim()
                  if (nome && (!atual || NOMES_EX.includes(atual)))
                    ex.nome = nome
                })
              }
              fecha={() => setGifDe(null)}
            />
          )}
        </>
      )}
    </section>
  )
}

// descanso com unidade: número + seg/min (grava "90 s" ou "2 min")
function partesDescanso(txt) {
  const s = String(txt || '').toLowerCase()
  if (!s.trim()) return ['', 's']
  if (/\d:\d/.test(s)) return [String(segundos(s)), 's'] // "1:30"
  const n = (s.match(/\d+/) || [''])[0]
  // "2 min", ou só o número antigo até 5 (era minuto)
  const min = /min/.test(s) || (/^\s*\d+\s*$/.test(s) && +n <= 5)
  return [n, min ? 'min' : 's']
}
function CampoDescanso({ valor, muda }) {
  const [n, u] = partesDescanso(valor)
  const grava = (nn, uu) => muda(String(nn).trim() ? `${nn} ${uu}` : '')
  return (
    <span className="pn-desc">
      <input
        aria-label="Tempo de descanso"
        value={n}
        onChange={(ev) => grava(ev.target.value.replace(/[^\d]/g, ''), u)}
        inputMode="numeric"
        placeholder="60"
      />
      <select
        aria-label="Unidade do descanso"
        value={u}
        onChange={(ev) => grava(n, ev.target.value)}
      >
        <option value="s">seg</option>
        <option value="min">min</option>
      </select>
    </span>
  )
}

// opções avançadas de um exercício: técnica, ligar com o próximo
// (bi-set, tri-set, circuito) e séries de aquecimento
function Avancado({ e, ultimo, grava }) {
  const aq = e.aquec || {
    series: 0,
    reps: '15',
    carga: 'leve',
    descanso: '30 s',
  }
  const setAq = (k) => (ev) =>
    grava((x) => (x.aquec = { ...aq, [k]: ev.target.value }))
  return (
    <div className="pn-avanc">
      <label>
        Técnica
        <select
          value={e.tecnica || ''}
          onChange={(ev) => grava((x) => (x.tecnica = ev.target.value))}
        >
          {Object.entries(TECNICAS).map(([k, [n]]) => (
            <option key={k} value={k}>
              {n}
            </option>
          ))}
        </select>
        {e.tecnica && <small>{TECNICAS[e.tecnica][1]}</small>}
      </label>
      <label className="ad-opcao pn-avanc__junta">
        <input
          type="checkbox"
          disabled={ultimo}
          checked={!!e.junta && !ultimo}
          onChange={(ev) => grava((x) => (x.junta = ev.target.checked))}
        />
        <span>
          <b>Junto com o próximo</b>
          <small>
            Sem descanso entre eles: 2 exercícios viram bi-set, 3 tri-set, 4 ou
            mais circuito. O descanso é o do último.
          </small>
        </span>
      </label>
      <fieldset className="pn-avanc__aq">
        <legend>Séries de aquecimento</legend>
        <label>
          Séries
          <select value={aq.series || 0} onChange={setAq('series')}>
            {[0, 1, 2, 3, 4].map((n) => (
              <option key={n} value={n}>
                {n === 0 ? 'Nenhuma' : n}
              </option>
            ))}
          </select>
        </label>
        <label>
          Reps
          <input value={aq.reps} onChange={setAq('reps')} placeholder="15" />
        </label>
        <label>
          Carga
          <input
            value={aq.carga}
            onChange={setAq('carga')}
            placeholder="50% ou leve"
          />
        </label>
        <label>
          Descanso
          <input
            value={aq.descanso}
            onChange={setAq('descanso')}
            placeholder="30 s"
          />
        </label>
      </fieldset>
    </div>
  )
}

// modelos de turnos da dieta: o personal escolhe um e depois ajusta
const MODELOS_DIETA = [
  [
    '3 refeições',
    [
      ['07:00', 'Café da manhã'],
      ['12:30', 'Almoço'],
      ['19:30', 'Jantar'],
    ],
  ],
  [
    '4 refeições',
    [
      ['07:00', 'Café da manhã'],
      ['12:30', 'Almoço'],
      ['16:00', 'Lanche da tarde'],
      ['19:30', 'Jantar'],
    ],
  ],
  [
    '5 refeições',
    [
      ['07:00', 'Café da manhã'],
      ['10:00', 'Lanche da manhã'],
      ['12:30', 'Almoço'],
      ['16:00', 'Lanche da tarde'],
      ['19:30', 'Jantar'],
    ],
  ],
  [
    '6 refeições',
    [
      ['07:00', 'Café da manhã'],
      ['10:00', 'Lanche da manhã'],
      ['12:30', 'Almoço'],
      ['16:00', 'Lanche da tarde'],
      ['19:30', 'Jantar'],
      ['22:00', 'Ceia'],
    ],
  ],
  [
    'Com pré e pós-treino',
    [
      ['07:00', 'Café da manhã'],
      ['12:30', 'Almoço'],
      ['17:00', 'Pré-treino'],
      ['19:30', 'Pós-treino'],
      ['22:00', 'Ceia'],
    ],
  ],
]

function EditaDieta({ aluno }) {
  const d = aluno.dieta
  const m = (fn) => mudaAluno(aluno.id, (a) => fn(a.dieta))
  const num = (k) => (v) =>
    m((x) => (x[k] = v === '' ? '' : +v.replace(',', '.') || 0))
  return (
    <>
      <label className="ad-opcao pn-caixa pn-mostra-dieta">
        <input
          type="checkbox"
          checked={!!d.mostrar}
          onChange={(ev) => m((x) => (x.mostrar = ev.target.checked))}
        />
        <span>
          <b>Mostrar a aba Dieta pro aluno</b>
          <small>
            Desligado, o aluno não vê a dieta no app. Prescrever dieta é do
            nutricionista: ligue só pra mostrar um plano feito por ele.
          </small>
        </span>
      </label>
      <section className="pn-caixa">
        <h2>Metas do dia</h2>
        <div className="pn-form pn-form--linha">
          <Campo
            rotulo="Calorias (kcal)"
            valor={d.kcal}
            grava={num('kcal')}
            inputMode="numeric"
          />
          <Campo
            rotulo="Proteína (g)"
            valor={d.prot}
            grava={num('prot')}
            inputMode="numeric"
          />
          <Campo
            rotulo="Carboidrato (g)"
            valor={d.carb}
            grava={num('carb')}
            inputMode="numeric"
          />
          <Campo
            rotulo="Gordura (g)"
            valor={d.gord}
            grava={num('gord')}
            inputMode="numeric"
          />
          <Campo
            rotulo="Água (L)"
            valor={d.agua}
            grava={num('agua')}
            inputMode="decimal"
          />
        </div>
      </section>
      <section className="pn-caixa">
        <h2>Refeições</h2>
        <p className="pn-sub">
          Comece por um modelo e ajuste: nome, horário e ordem de cada refeição
          são livres. O que já estava escrito numa refeição de mesmo nome é
          mantido.
        </p>
        <div className="pn-chips">
          {MODELOS_DIETA.map(([nome, refs]) => (
            <button
              key={nome}
              className="pn-chip"
              onClick={async () =>
                (!d.refeicoes.length ||
                  (await pergunta({
                    titulo: `Usar o modelo "${nome}"?`,
                    texto: 'As refeições atuais são trocadas pelas do modelo.',
                    sim: 'Usar modelo',
                    perigo: false,
                  }))) &&
                m((x) => {
                  const antes = x.refeicoes
                  x.refeicoes = refs.map(([hora, n]) => ({
                    id: uid(),
                    hora,
                    nome: n,
                    itens: antes.find((r) => r.nome === n)?.itens || '',
                  }))
                })
              }
            >
              {nome}
            </button>
          ))}
        </div>
        <div className="pn-refs">
          {d.refeicoes.map((r, i) => (
            <div key={r.id} className="pn-ref">
              <input
                type="time"
                aria-label="Horário"
                value={r.hora}
                onChange={(e) =>
                  m((x) => (x.refeicoes[i].hora = e.target.value))
                }
              />
              <input
                aria-label="Refeição"
                value={r.nome}
                onChange={(e) =>
                  m((x) => (x.refeicoes[i].nome = e.target.value))
                }
                placeholder="Refeição"
              />
              <textarea
                aria-label="O que comer"
                rows={2}
                value={r.itens}
                onChange={(e) =>
                  m((x) => (x.refeicoes[i].itens = e.target.value))
                }
                placeholder="Alimentos e quantidades"
              />
              <div className="pn-ref__bts">
                <button
                  className="pn-icone"
                  aria-label="Subir refeição"
                  disabled={i === 0}
                  onClick={() =>
                    m((x) => {
                      const [r] = x.refeicoes.splice(i, 1)
                      x.refeicoes.splice(i - 1, 0, r)
                    })
                  }
                >
                  <ArrowUp size={15} />
                </button>
                <button
                  className="pn-icone"
                  aria-label="Descer refeição"
                  disabled={i === d.refeicoes.length - 1}
                  onClick={() =>
                    m((x) => {
                      const [r] = x.refeicoes.splice(i, 1)
                      x.refeicoes.splice(i + 1, 0, r)
                    })
                  }
                >
                  <ArrowDown size={15} />
                </button>
                <button
                  className="pn-icone"
                  aria-label="Apagar refeição"
                  onClick={() => m((x) => x.refeicoes.splice(i, 1))}
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
        <button
          className="pn-bt pn-bt--linha"
          onClick={() =>
            m((x) => {
              x.refeicoes.push({
                id: uid(),
                hora: '12:00',
                nome: '',
                itens: '',
              })
            })
          }
        >
          <Plus size={16} /> Refeição
        </button>
        <label className="pn-form">
          Observações da dieta
          <textarea
            rows={2}
            value={d.obs}
            onChange={(e) => m((x) => (x.obs = e.target.value))}
          />
        </label>
      </section>
    </>
  )
}

function EditaEstrategias({ aluno }) {
  const [txt, setTxt] = useState('')
  return (
    <section className="pn-caixa">
      <h2>Estratégias e metas</h2>
      <p className="pn-sub">
        O aluno vê tudo na área dele, marca o que cumpriu e pode anotar as
        próprias.
      </p>
      <ul className="pn-estr">
        {aluno.estrategias.map((e, i) => (
          <li key={e.id} className={e.feito ? 'feito' : ''}>
            <button
              className="pn-check"
              aria-label={
                e.feito ? 'Marcar como pendente' : 'Marcar como cumprida'
              }
              onClick={() =>
                mudaAluno(
                  aluno.id,
                  (a) => (a.estrategias[i].feito = !a.estrategias[i].feito),
                )
              }
            >
              {e.feito && <Check size={14} />}
            </button>
            <span>{e.texto}</span>
            <em>{e.de === 'aluno' ? 'do aluno' : 'sua'}</em>
            <button
              className="pn-icone"
              aria-label="Apagar"
              onClick={() =>
                mudaAluno(aluno.id, (a) => a.estrategias.splice(i, 1))
              }
            >
              <Trash2 size={15} />
            </button>
          </li>
        ))}
      </ul>
      <form
        className="pn-form pn-form--linha"
        onSubmit={(e) => {
          e.preventDefault()
          if (!txt.trim()) return
          mudaAluno(aluno.id, (a) =>
            a.estrategias.push({
              id: uid(),
              de: 'personal',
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
            placeholder="Ex.: 3 litros de água por dia"
          />
        </label>
        <button className="pn-bt" type="submit">
          <Plus size={16} /> Adicionar
        </button>
      </form>
    </section>
  )
}

// código de acesso: aleatório, dá pra gerar outro e mandar no WhatsApp
function CodigoAluno({ aluno }) {
  const [copiou, setCopiou] = useState(false)
  const site = location.origin + location.pathname
  const msg = `Oi ${aluno.nome.split(' ')[0]}! Tua área do aluno: ${site}#/alunos\nTeu código de acesso: ${aluno.codigo}`
  return (
    <div className="pn-codigo">
      <small>Código de acesso</small>
      <b>{aluno.codigo}</b>
      <div>
        <button
          className="pn-icone"
          title="Copiar"
          aria-label="Copiar código"
          onClick={() => {
            navigator.clipboard?.writeText(aluno.codigo)
            setCopiou(true)
            setTimeout(() => setCopiou(false), 1500)
          }}
        >
          {copiou ? <Check size={15} /> : <Copy size={15} />}
        </button>
        <button
          className="pn-icone"
          title="Gerar outro código"
          aria-label="Gerar outro código"
          onClick={async () =>
            (await pergunta({
              titulo: 'Gerar um código novo?',
              texto:
                'O código antigo para de funcionar. Mande o novo pro aluno.',
              sim: 'Gerar novo',
              perigo: false,
            })) && mudaAluno(aluno.id, (a) => (a.codigo = novoCodigo()))
          }
        >
          <RefreshCw size={15} />
        </button>
        {aluno.fone && (
          <a
            className="pn-icone"
            title="Mandar no WhatsApp"
            aria-label="Mandar código no WhatsApp"
            href={zap(aluno.fone, msg)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={15} />
          </a>
        )}
      </div>
    </div>
  )
}

function EditaDados({ aluno, volta }) {
  const loja = useLoja()
  const m = (k) => (v) => mudaAluno(aluno.id, (a) => (a[k] = v))
  return (
    <section className="pn-caixa">
      <div className="pn-form pn-form--grade">
        <Campo rotulo="Nome" valor={aluno.nome} grava={m('nome')} />
        <Campo
          rotulo="WhatsApp"
          valor={aluno.fone}
          grava={m('fone')}
          inputMode="tel"
          placeholder="(  ) 9 9999-9999"
        />
        <Escolhe
          rotulo="Objetivo"
          valor={aluno.objetivo}
          opcoes={objetivosDe(loja.config)}
          muda={m('objetivo')}
          salvaNova={salvaObjetivo}
          placeholder="Ex.: Preparação pra corrida"
        />
        <label>
          Modalidade
          <select
            value={aluno.modalidade}
            onChange={(e) => m('modalidade')(e.target.value)}
          >
            {MODALIDADES.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </label>
        <Campo rotulo="Plano" valor={aluno.plano} grava={m('plano')} />
        <Campo
          rotulo="Vencimento"
          type="date"
          valor={aluno.vence}
          grava={m('vence')}
        />
        <Campo
          rotulo={
            idade(aluno.nascimento) !== null
              ? `Nascimento (${idade(aluno.nascimento)} anos)`
              : 'Nascimento'
          }
          type="date"
          valor={aluno.nascimento || ''}
          grava={m('nascimento')}
        />
        <label className="pn-troca">
          <input
            type="checkbox"
            checked={aluno.ativo}
            onChange={(e) => m('ativo')(e.target.checked)}
          />
          Aluno ativo
        </label>
        <label className="pn-troca">
          <input
            type="checkbox"
            checked={!!aluno.dieta?.mostrar}
            onChange={(e) =>
              mudaAluno(aluno.id, (a) => {
                a.dieta = { ...(a.dieta || {}), mostrar: e.target.checked }
              })
            }
          />
          Mostrar a aba Dieta pro aluno
        </label>
      </div>
      <label className="pn-form">
        Observações (só você vê)
        <textarea
          rows={3}
          value={aluno.obs}
          onChange={(e) => m('obs')(e.target.value)}
        />
      </label>
      <button
        className="pn-bt pn-bt--perigo"
        onClick={async () => {
          if (
            !(await pergunta({
              titulo: `Apagar ${aluno.nome}?`,
              texto: 'Treinos, dieta, medidas e fotos somem junto.',
              sim: 'Apagar aluno',
            }))
          )
            return
          muda((s) => (s.alunos = s.alunos.filter((a) => a.id !== aluno.id)))
          volta()
        }}
      >
        <Trash2 size={15} /> Apagar aluno
      </button>
    </section>
  )
}

function Pedidos({ loja, abre }) {
  const st = (id, status) =>
    muda((s) => (s.pedidos.find((p) => p.id === id).status = status))
  const ROTULO = {
    novo: 'Novo',
    contatado: 'Contatado',
    aluno: 'Virou aluno',
    descartado: 'Descartado',
  }
  return (
    <>
      <h1 className="pn-tit">Pedidos "Quero ser aluno"</h1>
      <p className="pn-sub">
        Chegam pelo site. Teste: preencha o formulário do site e volte aqui.
      </p>
      {!loja.pedidos.length && <p className="pn-vazio">Nenhum pedido ainda.</p>}
      <div className="pn-pedidos">
        {loja.pedidos.map((p) => (
          <article
            key={p.id}
            className={`pn-caixa pn-pedido pn-pedido--${p.status}`}
          >
            <div className="pn-pedido__topo">
              <b>{p.nome}</b>
              <em>{ROTULO[p.status]}</em>
            </div>
            <small>
              {dataBR(p.data)} · {p.objetivo} · {p.modalidade} · {p.horario}
            </small>
            {p.obs && <p>{p.obs}</p>}
            <div className="pn-pedido__bts">
              <a
                className="pn-bt pn-bt--linha"
                href={zap(
                  p.fone,
                  `Oi ${p.nome.split(' ')[0]}! Aqui é o Mathias, recebi teu pedido pelo site.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => p.status === 'novo' && st(p.id, 'contatado')}
              >
                <MessageCircle size={16} /> Chamar
              </a>
              {p.status !== 'aluno' && (
                <button
                  className="pn-bt"
                  onClick={() => {
                    const id = novoAluno({ ...p, plano: '' })
                    st(p.id, 'aluno')
                    abre(id)
                  }}
                >
                  <UserPlus size={16} /> Virar aluno
                </button>
              )}
              {p.status !== 'descartado' && p.status !== 'aluno' && (
                <button
                  className="pn-icone"
                  aria-label="Descartar"
                  onClick={() => st(p.id, 'descartado')}
                >
                  <X size={16} />
                </button>
              )}
            </div>
          </article>
        ))}
      </div>
    </>
  )
}
