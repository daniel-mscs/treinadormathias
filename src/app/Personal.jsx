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
  Salad,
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
import {
  MODALIDADES,
  OBJETIVOS,
  hoje,
  lembrado,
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
const ZAP_MATHIAS = '5548988681188' // mesmo número do ZapFlutuante.jsx
let jaAbriu = false // só na abertura do app; depois o site abre normal
export default function Personal() {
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
    'Treino e dieta montados juntos, com metas claras pra cada mês.',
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
const PLANOS = [
  [
    'Consultoria online',
    '189',
    [
      'Treino e dieta no app',
      'Ajuste a cada 15 dias',
      'Correção de técnica por vídeo',
      'Suporte no WhatsApp',
    ],
  ],
  [
    'Presencial 2x',
    '480',
    [
      '2 treinos guiados por semana',
      'Treino extra no app',
      'Dieta e avaliação mensal',
      'Área do aluno completa',
    ],
    true,
  ],
  [
    'Presencial 3x',
    '640',
    [
      '3 treinos guiados por semana',
      'Dieta e avaliação mensal',
      'Ajuste semanal',
      'Prioridade de horário',
    ],
  ],
]

function Site() {
  const raiz = useRef(null)
  const [quero, setQuero] = useState(false)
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
        <button className="pt-marca" onClick={() => rolaPara(0)}>
          <Marca />
        </button>
        <nav className="pt-menu">
          <button onClick={() => rolaPara('#metodo')}>Método</button>
          <button onClick={() => rolaPara('#resultados')}>Resultados</button>
          <button onClick={() => rolaPara('#area')}>Área do aluno</button>
          <button onClick={() => rolaPara('#planos')}>Planos</button>
        </nav>
        <div className="pt-topo__bts">
          <button className="pt-aba" onClick={() => vai('/alunos')}>
            <UserRound size={16} /> Alunos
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
        <div className="pt-sobrepersonal__img" data-sobe>
          <img
            src="/capa.webp"
            alt="Levantamento terra na academia"
            loading="lazy"
          />
        </div>
        <div>
          <small className="pt-sobre" data-sobe>
            QUEM TREINA VOCÊ
          </small>
          <h2 className="pt-tit" data-sobe>
            <Pulsa texto="MATHIAS ZIEGLER" />
          </h2>
          <p className="pt-txt" data-sobe>
            Personal trainer focado em força e composição corporal. Treino
            baseado em ciência, explicado sem complicar, e acompanhado de perto
            até virar hábito.
          </p>
          <ul className="pt-lista" data-sobe>
            <li>
              <Check size={16} /> Bacharel em Educação Física · CREF (exemplo)
            </li>
            <li>
              <Check size={16} /> Presencial em Santa Maria e consultoria online
            </li>
            <li>
              <Check size={16} /> Treino e dieta no mesmo plano
            </li>
          </ul>
          <p className="pt-nota" data-sobe>
            Prévia do site: valores e alunos de exemplo.
          </p>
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
                Salad,
                'Sua dieta',
                'Refeições, horários e metas de proteína, carboidrato e água.',
              ],
              [
                Ruler,
                'Peso e medidas',
                'Você registra peso, altura, cintura e gordura. O gráfico mostra a evolução.',
              ],
              [
                Target,
                'Estratégias',
                'As metas que o personal define e as suas, num lugar só.',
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
        <div className="pt-cel" data-sobe>
          <div className="pt-cel__tela">
            <small>Hoje · Treino A</small>
            <b>Posterior e glúteos</b>
            {[
              'Levantamento terra · 4x6-8',
              'Elevação pélvica · 4x10',
              'Stiff com halteres · 3x10-12',
              'Cadeira flexora · 3x12-15',
            ].map((x, i) => (
              <span key={x} className={i < 2 ? 'ok' : ''}>
                <i>{i < 2 && <Check size={12} />}</i>
                {x}
              </span>
            ))}
            <div className="pt-cel__grafico">
              <svg viewBox="0 0 120 40" aria-hidden="true">
                <polyline points="0,32 30,26 60,20 90,16 120,8" />
              </svg>
              <small>Peso · últimos 3 meses</small>
            </div>
          </div>
        </div>
      </section>

      <section className="pt-bloco" id="planos">
        <small className="pt-sobre" data-sobe>
          PLANOS
        </small>
        <h2 className="pt-tit" data-sobe>
          <Pulsa texto="ESCOLHA COMO" />{' '}
          <Pulsa texto="TREINAR" className="pt-cor" />
        </h2>
        <div className="pt-planos">
          {PLANOS.map(([nome, preco, itens, destaque], i) => (
            <article
              key={nome}
              className={`pt-plano ${destaque ? 'pt-plano--dest' : ''}`}
              data-sobe={i}
            >
              {destaque && (
                <span className="pt-plano__selo">Mais escolhido</span>
              )}
              <h3>{nome}</h3>
              <p className="pt-plano__preco">
                <small>R$</small>
                {preco}
                <small>/mês</small>
              </p>
              <ul>
                {itens.map((x) => (
                  <li key={x}>
                    <Check size={15} /> {x}
                  </li>
                ))}
              </ul>
              <button
                className={`pt-bt ${destaque ? '' : 'pt-bt--linha'}`}
                onClick={() => setQuero(true)}
              >
                Quero esse
              </button>
            </article>
          ))}
        </div>
        <p className="pt-nota">Valores de exemplo.</p>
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

      <footer className="pt-rodape">
        <div className="pt-rodape__linha">
          <div className="pt-rodape__marca">
            <img
              className="pt-rodape__logo"
              src="/logo.webp"
              alt=""
              width="160"
              height="129"
              loading="lazy"
            />
            <b>
              MATHIAS <i>ZIEGLER</i>
            </b>
            <small>CONSULTORIA · PERSONAL</small>
          </div>
          <nav>
            <button onClick={() => rolaPara('#metodo')}>Método</button>
            <button onClick={() => rolaPara('#planos')}>Planos</button>
            <button onClick={() => vai('/alunos')}>Área do aluno</button>
            <button onClick={() => setQuero(true)}>Quero ser aluno</button>
            <a
              href={`https://wa.me/${ZAP_MATHIAS}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp (48) 98868-1188
            </a>
          </nav>
        </div>
        <small>Prévia do site · valores e alunos de exemplo.</small>
        <PoweredNukze className="pt-pnk" />
      </footer>

      <ZapFlutuante />
      {quero && <QueroSer onFecha={() => setQuero(false)} />}
    </div>
  )
}

// Aba "Quero ser aluno": abre por cima do site. O pedido cai no painel do
// personal (aba Pedidos) e abre o WhatsApp com a mensagem pronta.
function QueroSer({ onFecha }) {
  const [f, setF] = useState({
    nome: '',
    fone: '',
    objetivo: OBJETIVOS[0],
    modalidade: MODALIDADES[0],
    horario: 'Manhã',
    obs: '',
  })
  const [feito, setFeito] = useState(false)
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
    muda((s) =>
      s.pedidos.unshift({ id: uid(), data: hoje(), status: 'novo', ...f }),
    )
    setFeito(true)
  }
  const msg = encodeURIComponent(
    `Oi Mathias! Quero ser aluno.\nNome: ${f.nome}\nObjetivo: ${f.objetivo}\nModalidade: ${f.modalidade}\nMelhor horário: ${f.horario}` +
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
              href={`https://wa.me/${ZAP_MATHIAS}?text=${msg}`}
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
              {OBJETIVOS.map((o) => (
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
  function entraAluno(e) {
    e?.preventDefault()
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
              Veja seu treino e sua dieta, registre peso e medidas e acompanhe
              suas metas.
            </p>
            <label>
              Código de acesso
              <input
                value={cod}
                onChange={(e) => {
                  setCod(e.target.value)
                  setErro('')
                }}
                placeholder="Ex.: CAMILA"
                autoCapitalize="characters"
              />
            </label>
            {erro && <span className="pt-erro">{erro}</span>}
            <button className="pt-bt" type="submit">
              Entrar <ArrowRight size={18} />
            </button>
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
          </form>
          <div className="pt-entrar__cartao pt-entrar__cartao--personal">
            <Lock size={28} />
            <h2>Sou o personal</h2>
            <p>
              Painel completo: alunos, treinos, dietas, medidas, estratégias e
              pedidos de novos alunos.
            </p>
            <button className="pt-bt" onClick={() => vai('/painel')}>
              Entrar no painel (demo) <ArrowRight size={18} />
            </button>
            <p className="pt-nota">Na versão de verdade, com login e senha.</p>
          </div>
        </div>
      </main>
      <PoweredNukze className="pt-pnk" />
    </div>
  )
}
