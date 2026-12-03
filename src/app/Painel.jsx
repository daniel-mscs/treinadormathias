import { useState } from 'react'
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Camera,
  Check,
  Dumbbell,
  Inbox,
  LayoutDashboard,
  MessageCircle,
  Plus,
  RotateCcw,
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
import PoweredNukze from '../components/PoweredNukze'
import Marca from './Marca'
import Rolagem from './Rolagem'
import Gif from './Gif'
import EscolheGif from './EscolheGif'
import { fonteGif } from './movimentos'
import {
  MODALIDADES,
  OBJETIVOS,
  dataBR,
  diasDesde,
  muda,
  mudaAluno,
  novoAluno,
  restaura,
  uid,
  ultimaMedida,
  useLoja,
  vai,
} from './dados'
import { GraficoPeso, HistoricoMedidas, NovaMedida, ResumoCorpo } from './Comum'
import { EditaAntesDepois } from './AntesDepois'

// Painel do personal: visão geral, alunos (treino, dieta, medidas,
// estratégias e dados de cada um) e pedidos do "Quero ser aluno".
const zap = (fone, txt = '') =>
  `https://wa.me/55${String(fone).replace(/\D/g, '')}${txt ? '?text=' + encodeURIComponent(txt) : ''}`

export default function Painel() {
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
  ]

  return (
    <div className="pn">
      <Rolagem />
      <aside className="pn-lado">
        <button className="pt-marca" onClick={() => vai('/')}>
          <Marca />
        </button>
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
            onClick={() => {
              if (
                confirm(
                  'Voltar a demonstração ao começo? Tudo que você mudou some.',
                )
              )
                restaura()
            }}
          >
            <RotateCcw size={14} /> Restaurar demo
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
  const vencendo = ativos.filter((a) => diasDesde(a.vence) > -8)
  const semPeso = ativos.filter((a) => diasDesde(ultimaMedida(a)?.data) >= 14)
  const novos = loja.pedidos.filter((p) => p.status === 'novo')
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
          <small>Planos vencendo (7 dias)</small>
          <b>{vencendo.length}</b>
        </div>
      </div>
      <div className="pn-duas">
        <section className="pn-caixa">
          <h2>Sem registrar peso há 14 dias ou mais</h2>
          {semPeso.length ? (
            semPeso.map((a) => (
              <div key={a.id} className="pn-linha">
                <button className="pn-link" onClick={() => abre(a.id)}>
                  {a.nome}
                </button>
                <span>
                  {ultimaMedida(a)
                    ? `último: ${dataBR(ultimaMedida(a).data)}`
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
              </div>
            ))
          ) : (
            <p className="pn-vazio">Nenhum vencendo nesta semana.</p>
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
          const u = ultimaMedida(a)
          const venc = diasDesde(a.vence) > -8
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
                {u?.peso ? `${u.peso} kg` : 'sem peso'}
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

function NovoAluno({ pronto, base = {} }) {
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
        <input value={f.fone} onChange={set('fone')} inputMode="tel" />
      </label>
      <label>
        Objetivo
        <select value={f.objetivo} onChange={set('objetivo')}>
          {OBJETIVOS.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </label>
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
              {aluno.objetivo} · {aluno.modalidade} · código{' '}
              <b>{aluno.codigo}</b>
            </small>
          </div>
        </div>
        <div className="pn-cab__bts">
          <button
            className="pn-bt pn-bt--linha"
            onClick={() => vai('/aluno/' + aluno.id)}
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
      <div className="pn-abas" role="tablist">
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
            <GraficoPeso medidas={aluno.medidas} />
            <HistoricoMedidas aluno={aluno} apaga />
          </section>
        </>
      )}
      {aba === 'estrategias' && <EditaEstrategias aluno={aluno} />}
      {aba === 'fotos' && <EditaAntesDepois aluno={aluno} />}
      {aba === 'dados' && <EditaDados aluno={aluno} volta={volta} />}
    </>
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
                onClick={() => {
                  if (!confirm(`Apagar o treino ${t.nome}?`)) return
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
                <div key={e.id} className="pn-ex">
                  <button
                    className="pn-ex__gif"
                    onClick={() => setGifDe(i)}
                    aria-label={`Trocar o GIF de ${e.nome || 'exercício'}`}
                    title="Trocar o GIF"
                  >
                    <Gif fonte={fonteGif(e)} rotulo={e.nome} />
                  </button>
                  <input
                    aria-label="Exercício"
                    value={e.nome}
                    onChange={(ev) => me('nome')(ev.target.value)}
                    placeholder="Exercício"
                  />
                  <input
                    aria-label="Séries"
                    value={e.series}
                    onChange={(ev) => me('series')(ev.target.value)}
                    inputMode="numeric"
                  />
                  <input
                    aria-label="Repetições"
                    value={e.reps}
                    onChange={(ev) => me('reps')(ev.target.value)}
                  />
                  <input
                    aria-label="Carga"
                    value={e.carga}
                    onChange={(ev) => me('carga')(ev.target.value)}
                  />
                  <input
                    aria-label="Descanso"
                    value={e.descanso}
                    onChange={(ev) => me('descanso')(ev.target.value)}
                  />
                  <input
                    aria-label="Observação"
                    value={e.obs}
                    onChange={(ev) => me('obs')(ev.target.value)}
                    placeholder="Dica de execução"
                  />
                  <span className="pn-ex__acoes">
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
          {gifDe !== null && t.exercicios[gifDe] && (
            <EscolheGif
              ex={t.exercicios[gifDe]}
              escolhe={(g) => m((x) => (x.exercicios[gifDe].gif = g))}
              fecha={() => setGifDe(null)}
            />
          )}
        </>
      )}
    </section>
  )
}

function EditaDieta({ aluno }) {
  const d = aluno.dieta
  const m = (fn) => mudaAluno(aluno.id, (a) => fn(a.dieta))
  const num = (k) => (v) =>
    m((x) => (x[k] = v === '' ? '' : +v.replace(',', '.') || 0))
  return (
    <>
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
              <button
                className="pn-icone"
                aria-label="Apagar refeição"
                onClick={() => m((x) => x.refeicoes.splice(i, 1))}
              >
                <Trash2 size={15} />
              </button>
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

function EditaDados({ aluno, volta }) {
  const m = (k) => (v) => mudaAluno(aluno.id, (a) => (a[k] = v))
  return (
    <section className="pn-caixa">
      <div className="pn-form pn-form--grade">
        <Campo rotulo="Nome" valor={aluno.nome} grava={m('nome')} />
        <Campo
          rotulo="Código de acesso do aluno"
          valor={aluno.codigo}
          grava={(v) => m('codigo')(v.toUpperCase().replace(/[^A-Z0-9]/g, ''))}
        />
        <Campo
          rotulo="WhatsApp"
          valor={aluno.fone}
          grava={m('fone')}
          inputMode="tel"
        />
        <label>
          Objetivo
          <select
            value={aluno.objetivo}
            onChange={(e) => m('objetivo')(e.target.value)}
          >
            {OBJETIVOS.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </label>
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
        <label className="pn-troca">
          <input
            type="checkbox"
            checked={aluno.ativo}
            onChange={(e) => m('ativo')(e.target.checked)}
          />
          Aluno ativo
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
        onClick={() => {
          if (!confirm(`Apagar ${aluno.nome} e todo o histórico?`)) return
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
