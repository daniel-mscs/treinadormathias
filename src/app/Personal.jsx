import { useEffect, useRef, useState } from 'react'
import {
  ArrowRight,
  CalendarCheck,
  Check,
  ClipboardCheck,
  Dumbbell,
  LineChart,
  Lock,
  MessageCircle,
  Ruler,
  Smartphone,
  Target,
  UserRound,
  X,
} from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import PoweredNukze from '../components/PoweredNukze'
import Marca from './Marca'
import TerraRolagem from './TerraRolagem'
import Rolagem, { rolaPara } from './Rolagem'
import Pulsa from './Pulsa'
import Painel from './Painel'
import AreaAluno from './AreaAluno'
import { Resultados } from './AntesDepois'
import ZapFlutuante from './ZapFlutuante'
import Login from './Login'
import CelularApp from './CelularApp'
import Rodape from './Rodape'
import { ConfirmaRaiz } from './Confirma'
import {
  MODALIDADES,
  OBJETIVOS,
  hoje,
  iniciaAluno,
  iniciaSite,
  lembrado,
  linkZap,
  logado,
  modoOnline,
  muda,
  uid,
  useLoja,
  vai,
} from './dados'
import { ehApp } from './InstalaApp'
import './Personal.css'
import './Painel.css'

gsap.registerPlugin(ScrollTrigger)

// Conceito de site premium pra personal trainer (vitrine da Nukze).
// Personal: Mathias Ziegler (cliente real). Alunos, valores e números ainda são de exemplo.
// Rotas por hash: #/ site · #/alunos entrar · #/painel personal · #/aluno/<id>
function useRota() {
  const [r, setR] = useState(() => location.hash.slice(1) || '/')
  useEffect(() => {
    const f = () => {
      setR(location.hash.slice(1) || '/')
      scrollTo(0, 0)
    }
    addEventListener('hashchange', f)
    return () => removeEventListener('hashchange', f)
  }, [])
  return r
}

// WhatsApp do Mathias (pedidos do "Quero ser aluno" caem direto nele)
let jaAbriu = false // só na abertura do app; depois o site abre normal
export default function Personal() {
  // online: serviços, configurações e resultados do site vêm do banco
  useEffect(() => {
    iniciaSite()
  }, [])
  return (
    <>
      <Rotas />
      <ConfirmaRaiz />
      <AvisoErro />
    </>
  )
}

// aviso rápido quando algo não salvou no banco
function AvisoErro() {
  const [msg, setMsg] = useState('')
  useEffect(() => {
    let t
    const f = (e) => {
      setMsg(e.detail)
      clearTimeout(t)
      t = setTimeout(() => setMsg(''), e.detail?.ok ? 3500 : 6000)
    }
    addEventListener('mz-erro', f)
    return () => removeEventListener('mz-erro', f)
  }, [])
  const ok = typeof msg === 'object'
  return msg ? (
    <div
      className={`mz-aviso ${ok ? 'mz-aviso--ok' : ''}`}
      role={ok ? 'status' : 'alert'}
    >
      {ok ? msg.msg : msg}
    </div>
  ) : null
}

function Rotas() {
  const rota = useRota()
  // aberto como app (tela de início): pula o site e vai pra área do aluno
  if (rota === '/' && ehApp() && !jaAbriu) {
    jaAbriu = true
    const id = lembrado()
    const destino = id ? '/aluno/' + id : '/alunos'
    queueMicrotask(() => vai(destino))
    return null
  }
  if (rota.startsWith('/painel')) return <Painel />
  if (rota.startsWith('/aluno/')) return <AreaAluno id={rota.split('/')[2]} />
  if (rota.startsWith('/alunos')) return <Entrar />
  return <Site />
}

const METODO = [
  [
    ClipboardCheck,
    'Avaliação',
    'Histórico, rotina, medidas e testes de movimento. O ponto de partida real.',
  ],
  [
    Target,
    'Plano',
    'Treino montado pro seu objetivo, com metas claras pra cada mês.',
  ],
  [
    Dumbbell,
    'Execução',
    'Treino guiado, técnica corrigida e carga que sobe no tempo certo.',
  ],
  [
    LineChart,
    'Ajuste',
    'Você registra, eu acompanho. O plano muda quando o corpo pede.',
  ],
]
// 5 toques seguidos no logo abrem o login do painel
function useToques(acao) {
  const n = useRef(0)
  const t = useRef(0)
  return () => {
    clearTimeout(t.current)
    n.current += 1
    if (n.current >= 5) {
      n.current = 0
      acao()
      return true
    }
    t.current = setTimeout(() => (n.current = 0), 2500)
    return false
  }
}

function Site() {
  const raiz = useRef(null)
  const loja = useLoja()
  const cfg = loja.config
  const [quero, setQuero] = useState(false)
  const [login, setLogin] = useState(false)
  // online o próprio painel pede o login (Supabase)
  const toque = useToques(() =>
    modoOnline || logado() ? vai('/painel') : setLogin(true),
  )
  const planos = loja.servicos.filter((x) => x.ativo)
  const [solido, setSolido] = useState(false)

  useEffect(() => {
    const f = () => setSolido(scrollY > innerHeight * 0.6)
    addEventListener('scroll', f, { passive: true })
    return () => removeEventListener('scroll', f)
  }, [])

  // entradas suaves dos blocos
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const g = gsap.context(() => {
      gsap.utils.toArray('[data-sobe]').forEach((el) => {
        gsap.from(el, {
          y: 60,
          opacity: 0,
          filter: 'blur(6px)',
          duration: 1.1,
          ease: 'power3.out',
          delay: (+el.dataset.sobe || 0) * 0.1,
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        })
      })
      gsap.fromTo(
        '.pt-faixa__trilho',
        { xPercent: 0 },
        {
          xPercent: -30,
          ease: 'none',
          scrollTrigger: {
            trigger: '.pt-faixa',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      )
    }, raiz)
    return () => g.revert()
  }, [])

  return (
    <div className="pt" ref={raiz}>
      <Rolagem />
      <header className={`pt-topo ${solido ? 'pt-topo--solido' : ''}`}>
        <button
          className="pt-marca"
          onClick={() => !toque() && rolaPara(0)}
          aria-label="Mathias Ziegler, voltar ao topo"
        >
          <Marca />
        </button>
        <nav className="pt-menu">
          <button onClick={() => rolaPara('#metodo')}>Método</button>
          <button onClick={() => rolaPara('#resultados')}>Resultados</button>
          <button onClick={() => rolaPara('#area')}>Área do aluno</button>
          <button onClick={() => rolaPara('#planos')}>Planos</button>
        </nav>
        <div className="pt-topo__bts">
          <button
            className="pt-aba"
            onClick={() => vai('/alunos')}
            aria-label="Área do aluno"
          >
            <UserRound size={16} /> <span>Alunos</span>
          </button>
          <button
            className="pt-aba pt-aba--cheia"
            onClick={() => setQuero(true)}
          >
            Quero ser aluno
          </button>
        </div>
      </header>

      <TerraRolagem
        onQueroSer={() => setQuero(true)}
        onAlunos={() => vai('/alunos')}
      />

      <section className="pt-bloco" id="metodo">
        <small className="pt-sobre" data-sobe>
          O MÉTODO
        </small>
        <h2 className="pt-tit" data-sobe>
          <Pulsa texto="QUATRO PASSOS." />{' '}
          <span className="pt-tit__fino">Nenhum atalho.</span>
        </h2>
        <div className="pt-metodo">
          {METODO.map(([Icone, t, d], i) => (
            <article key={t} className="pt-cartao" data-sobe={i}>
              <span className="pt-cartao__n">0{i + 1}</span>
              <Icone size={26} strokeWidth={1.5} />
              <h3>{t}</h3>
              <p>{d}</p>
            </article>
          ))}
        </div>
      </section>

      <div className="pt-faixa" aria-hidden="true">
        <div className="pt-faixa__trilho">
          {Array.from({ length: 3 }, (_, i) => (
            <span key={i}>
              FORÇA <i>✦</i> TÉCNICA <i>✦</i> CONSTÂNCIA <i>✦</i> RESULTADO{' '}
              <i>✦</i>
            </span>
          ))}
        </div>
      </div>

      <Resultados onQuero={() => setQuero(true)} />

      <section className="pt-bloco pt-sobrepersonal">
        <div className="pt-foto" data-sobe>
          <div className="pt-foto__anel">
            {/* logo no lugar da foto até o Mathias mandar a dele */}
            <img
              className="pt-foto__logo"
              src="/logo.webp"
              alt="Mathias Ziegler · Consultoria e Personal"
              loading="lazy"
            />
          </div>
        </div>
        <div>
          <small className="pt-sobre" data-sobe>
            QUEM TREINA VOCÊ
          </small>
          <h2 className="pt-tit pt-tit--nome" data-sobe>
            <Pulsa texto="MATHIAS" />
            <Pulsa texto="ZIEGLER" className="pt-cor" />
          </h2>
          <p className="pt-txt" data-sobe>
            Mais de 10 anos como personal trainer e multicampeão no levantamento
            de peso (powerlifting). Já são mais de 200 alunos com resultados
            reais, com estratégias de emagrecimento e hipertrofia pensadas pra
            cada pessoa. Treino baseado em ciência, explicado sem complicar, e
            acompanhado de perto até virar hábito.
          </p>
          <div className="pt-numeros" data-sobe>
            <div>
              <b>+10</b>
              <span>anos de experiência</span>
            </div>
            <div>
              <b>+200</b>
              <span>alunos com resultados reais</span>
            </div>
            <div>
              <b>Multi</b>
              <span>campeão de powerlifting</span>
            </div>
          </div>
          <ul className="pt-lista" data-sobe>
            <li>
              <Check size={16} /> Bacharel em Educação Física
              {cfg.cref ? ` · CREF ${cfg.cref}` : ''}
            </li>
            <li>
              <Check size={16} /> Presencial
              {cfg.cidade ? ` em ${cfg.cidade}` : ''} e consultoria online
            </li>
            <li>
              <Check size={16} /> Estratégias para emagrecimento e hipertrofia
            </li>
          </ul>
        </div>
      </section>

      <section className="pt-bloco pt-area" id="area">
        <div className="pt-area__txt">
          <small className="pt-sobre" data-sobe>
            ÁREA DO ALUNO
          </small>
          <h2 className="pt-tit" data-sobe>
            <Pulsa texto="TUDO NO" />{' '}
            <Pulsa texto="SEU BOLSO" className="pt-cor" />
          </h2>
          <ul className="pt-recursos">
            {[
              [
                Dumbbell,
                'Treino do dia',
                'Séries, repetições, carga e descanso. Marca cada exercício feito.',
              ],
              [
                Ruler,
                'Peso e medidas',
                'Peso com lembrete de pesagem e medidas completas, com gráfico de quanto subiu ou desceu.',
              ],
              [
                Target,
                'Estratégias',
                'As metas que o personal define e as suas, num lugar só.',
              ],
              [
                Smartphone,
                'App no seu celular',
                'Instale na tela de início e abra direto no treino, como um app.',
              ],
            ].map(([I, t, d], i) => (
              <li key={t} data-sobe={i}>
                <I size={20} />
                <div>
                  <b>{t}</b>
                  <span>{d}</span>
                </div>
              </li>
            ))}
          </ul>
          <button className="pt-bt" data-sobe onClick={() => vai('/alunos')}>
            Ver a área do aluno <ArrowRight size={18} />
          </button>
        </div>
        <CelularApp />
      </section>

      <section className="pt-bloco" id="planos">
        <small className="pt-sobre" data-sobe>
          PLANOS
        </small>
        <h2 className="pt-tit" data-sobe>
          <Pulsa texto="ESCOLHA COMO" />{' '}
          <Pulsa texto="TREINAR" className="pt-cor" />
        </h2>
        {planos.length === 0 && (
          <div className="pt-planos-vazio" data-sobe>
            <p>
              Planos sob medida pro seu objetivo: presencial, online ou os dois.
              Me conta o que você procura que eu te passo os valores.
            </p>
            <button className="pt-bt" onClick={() => setQuero(true)}>
              Quero saber os valores <ArrowRight size={18} />
            </button>
          </div>
        )}
        <div className="pt-planos">
          {planos.map((x, i) => (
            <article
              key={x.id}
              className={`pt-plano ${x.destaque ? 'pt-plano--dest' : ''}`}
              data-sobe={i}
            >
              {x.destaque && (
                <span className="pt-plano__selo">Mais escolhido</span>
              )}
              <h3>{x.nome}</h3>
              {x.descricao && <p className="pt-plano__desc">{x.descricao}</p>}
              <p className="pt-plano__preco">
                {x.preco !== '' ? (
                  <>
                    <small>R$</small>
                    {Number(x.preco).toLocaleString('pt-BR', {
                      maximumFractionDigits: 2,
                    })}
                    <small>/{x.periodo}</small>
                  </>
                ) : (
                  <span className="pt-plano__consulta">Sob consulta</span>
                )}
              </p>
              <ul>
                {x.itens
                  .filter((t) => t.trim())
                  .map((t) => (
                    <li key={t}>
                      <Check size={15} /> {t}
                    </li>
                  ))}
              </ul>
              <button
                className={`pt-bt ${x.destaque ? '' : 'pt-bt--linha'}`}
                onClick={() => setQuero(true)}
              >
                Quero esse
              </button>
            </article>
          ))}
        </div>
      </section>

      <section className="pt-chamada">
        <h2 data-sobe>
          <Pulsa texto="BORA" /> <Pulsa texto="COMEÇAR?" className="pt-cor" />
        </h2>
        <p data-sobe>
          Conte seu objetivo. A primeira avaliação é por minha conta.
        </p>
        <button
          className="pt-bt pt-bt--grande"
          data-sobe
          onClick={() => setQuero(true)}
        >
          Quero ser aluno <ArrowRight size={20} />
        </button>
      </section>

      <Rodape cfg={cfg} onQuero={() => setQuero(true)} toque={toque} />

      <ZapFlutuante fone={cfg.whatsapp} />
      {quero && <QueroSer onFecha={() => setQuero(false)} />}
      {login && (
        <Login
          pronto={() => {
            setLogin(false)
            vai('/painel')
          }}
          fecha={() => setLogin(false)}
        />
      )}
    </div>
  )
}

// Aba "Quero ser aluno": abre por cima do site. O pedido cai no painel do
// personal (aba Pedidos) e abre o WhatsApp com a mensagem pronta.
function QueroSer({ onFecha }) {
  const loja = useLoja()
  const [f, setF] = useState({
    nome: '',
    fone: '',
    objetivo: OBJETIVOS[0],
    modalidade: MODALIDADES[0],
    horario: 'Manhã',
    obs: '',
    outro: '', // objetivo escrito pela pessoa quando escolhe "Outro"
  })
  const [feito, setFeito] = useState(false)
  const objetivo = f.objetivo === 'Outro' ? f.outro.trim() : f.objetivo
  const set = (k) => (e) => setF((x) => ({ ...x, [k]: e.target.value }))

  useEffect(() => {
    const esc = (e) => e.key === 'Escape' && onFecha()
    addEventListener('keydown', esc)
    document.documentElement.classList.add('pt-trava')
    return () => {
      removeEventListener('keydown', esc)
      document.documentElement.classList.remove('pt-trava')
    }
  }, [onFecha])

  function envia(e) {
    e.preventDefault()
    const { outro, ...pedido } = f
    muda((s) =>
      s.pedidos.unshift({
        id: uid(),
        data: hoje(),
        status: 'novo',
        ...pedido,
        objetivo,
      }),
    )
    setFeito(true)
  }
  const msg = encodeURIComponent(
    `Oi Mathias! Quero ser aluno.\nNome: ${f.nome}\nObjetivo: ${objetivo}\nModalidade: ${f.modalidade}\nMelhor horário: ${f.horario}` +
      (f.obs ? `\n${f.obs}` : ''),
  )

  return (
    <div
      className="pt-gaveta"
      role="dialog"
      aria-modal="true"
      aria-label="Quero ser aluno"
      onMouseDown={(e) => e.target === e.currentTarget && onFecha()}
    >
      <div className="pt-gaveta__caixa" data-lenis-prevent>
        <button
          className="pt-gaveta__fecha"
          onClick={onFecha}
          aria-label="Fechar"
        >
          <X size={20} />
        </button>
        {feito ? (
          <div className="pt-gaveta__ok">
            <span className="pt-gaveta__check">
              <CalendarCheck size={34} />
            </span>
            <h2>
              <Pulsa texto="PEDIDO ENVIADO" />
            </h2>
            <p>
              Já chegou no painel do personal. Quer adiantar a conversa pelo
              WhatsApp?
            </p>
            <a
              className="pt-bt"
              href={`${linkZap(loja.config.whatsapp)}?text=${msg}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={18} /> Mandar no WhatsApp
            </a>
            <button
              className="pt-bt pt-bt--linha"
              onClick={() => vai('/painel')}
            >
              Ver no painel do personal (demo)
            </button>
          </div>
        ) : (
          <form onSubmit={envia}>
            <small className="pt-sobre">QUERO SER ALUNO</small>
            <h2>
              <Pulsa texto="CONTE SEU" />{' '}
              <Pulsa texto="OBJETIVO" className="pt-cor" />
            </h2>
            <label>
              Nome
              <input
                required
                value={f.nome}
                onChange={set('nome')}
                autoComplete="name"
              />
            </label>
            <label>
              WhatsApp
              <input
                required
                value={f.fone}
                onChange={set('fone')}
                inputMode="tel"
                autoComplete="tel"
                placeholder="(55) 9 0000-0000"
              />
            </label>
            <span className="pt-rotulo">Objetivo</span>
            <div className="pt-chips">
              {[...OBJETIVOS, 'Outro'].map((o) => (
                <button
                  type="button"
                  key={o}
                  className={f.objetivo === o ? 'on' : ''}
                  onClick={() => setF((x) => ({ ...x, objetivo: o }))}
                >
                  {o}
                </button>
              ))}
            </div>
            {f.objetivo === 'Outro' && (
              <label>
                Qual é o seu objetivo?
                <input
                  required
                  autoFocus
                  value={f.outro}
                  onChange={set('outro')}
                  placeholder="Ex.: voltar a treinar depois de uma lesão"
                  maxLength={80}
                  pattern=".*\S.*"
                />
              </label>
            )}
            <span className="pt-rotulo">Como quer treinar</span>
            <div className="pt-chips">
              {MODALIDADES.map((o) => (
                <button
                  type="button"
                  key={o}
                  className={f.modalidade === o ? 'on' : ''}
                  onClick={() => setF((x) => ({ ...x, modalidade: o }))}
                >
                  {o}
                </button>
              ))}
            </div>
            <span className="pt-rotulo">Melhor horário</span>
            <div className="pt-chips">
              {['Manhã', 'Tarde', 'Noite'].map((o) => (
                <button
                  type="button"
                  key={o}
                  className={f.horario === o ? 'on' : ''}
                  onClick={() => setF((x) => ({ ...x, horario: o }))}
                >
                  {o}
                </button>
              ))}
            </div>
            <label>
              Algo que eu deva saber? (opcional)
              <textarea
                rows={3}
                value={f.obs}
                onChange={set('obs')}
                placeholder="Lesão, rotina, experiência com treino..."
              />
            </label>
            <button className="pt-bt pt-bt--grande" type="submit">
              Enviar pedido <ArrowRight size={18} />
            </button>
            <p className="pt-nota">Só nome e WhatsApp, nada de documento.</p>
          </form>
        )}
      </div>
    </div>
  )
}

// Entrada da área de alunos: personal (painel) ou aluno (código de acesso)
function Entrar() {
  const loja = useLoja()
  const [cod, setCod] = useState('')
  const [erro, setErro] = useState('')
  const [indo, setIndo] = useState(false)
  async function entraAluno(e) {
    e?.preventDefault()
    if (modoOnline) {
      setIndo(true)
      const id = await iniciaAluno(cod).catch(() => '')
      setIndo(false)
      if (!id) return setErro('Código não encontrado. Peça o seu pro personal.')
      return vai('/aluno/' + id)
    }
    const a = loja.alunos.find((x) => x.codigo === cod.trim().toUpperCase())
    if (!a) return setErro('Código não encontrado. Peça o seu pro personal.')
    vai('/aluno/' + a.id)
  }
  return (
    <div className="pt pt-entrar">
      <Rolagem />
      <header className="pt-topo pt-topo--solido">
        <button className="pt-marca" onClick={() => vai('/')}>
          <Marca />
        </button>
        <div className="pt-topo__bts">
          <button className="pt-aba" onClick={() => vai('/')}>
            Voltar ao site
          </button>
        </div>
      </header>
      <main className="pt-entrar__meio">
        <h1>
          <Pulsa texto="ÁREA DE" /> <Pulsa texto="ALUNOS" className="pt-cor" />
        </h1>
        <div className="pt-entrar__cartoes">
          <form className="pt-entrar__cartao" onSubmit={entraAluno}>
            <UserRound size={28} />
            <h2>Sou aluno</h2>
            <p>
              Veja seu treino, registre peso e medidas e acompanhe suas metas.
            </p>
            <label>
              Código de acesso
              <input
                value={cod}
                onChange={(e) => {
                  setCod(e.target.value)
                  setErro('')
                }}
                placeholder="Ex.: K7M2QX"
                autoCapitalize="characters"
              />
            </label>
            {erro && <span className="pt-erro">{erro}</span>}
            <button className="pt-bt" type="submit" disabled={indo}>
              {indo ? 'Entrando...' : 'Entrar'} <ArrowRight size={18} />
            </button>
            {!modoOnline && (
              <div className="pt-entrar__demo">
                <span>Demonstração, entre como:</span>
                {loja.alunos.slice(0, 3).map((a) => (
                  <button
                    type="button"
                    key={a.id}
                    onClick={() => vai('/aluno/' + a.id)}
                  >
                    {a.nome.split(' ')[0]}
                  </button>
                ))}
              </div>
            )}
          </form>
        </div>
      </main>
      <PoweredNukze className="pt-pnk" />
    </div>
  )
}
