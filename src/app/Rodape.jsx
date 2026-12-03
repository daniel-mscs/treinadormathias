import { ArrowRight, Clock, MapPin } from 'lucide-react'
import { IconeInstagram, IconeWhatsApp } from './Icones'
import PoweredNukze from '../components/PoweredNukze'
import { rolaPara } from './Rolagem'
import { linkZap, vai } from './dados'

// Rodapé do site: chamada final, marca, navegação, horário de atendimento
// (das Configurações) e contato. O logo também conta os 5 toques do login.
const DIAS = {
  Segunda: 'Seg',
  Terça: 'Ter',
  Quarta: 'Qua',
  Quinta: 'Qui',
  Sexta: 'Sex',
  Sábado: 'Sáb',
  Domingo: 'Dom',
}

// junta dias seguidos com o mesmo horário: "Seg a Qui · 06:00 às 21:00"
function agrupa(horarios) {
  const g = []
  horarios.forEach((h) => {
    const txt = h.fechado ? 'Fechado' : `${h.abre} às ${h.fecha}`
    const u = g[g.length - 1]
    if (u && u.txt === txt) u.fim = h.dia
    else g.push({ ini: h.dia, fim: h.dia, txt })
  })
  return g.map((x) => ({
    dias: x.ini === x.fim ? DIAS[x.ini] : `${DIAS[x.ini]} a ${DIAS[x.fim]}`,
    txt: x.txt,
  }))
}

export default function Rodape({ cfg, onQuero, toque }) {
  const insta = cfg.instagram.replace(/^@/, '')
  return (
    <footer className="rd">
      <div className="rd__chamada">
        <div>
          <small className="pt-sobre">PRONTO PRA COMEÇAR?</small>
          <h2>Seu próximo treino pode ser comigo.</h2>
        </div>
        <button className="pt-bt pt-bt--grande" onClick={onQuero}>
          Quero ser aluno <ArrowRight size={20} />
        </button>
      </div>

      <div className="rd__grade">
        <div className="rd__marca">
          <button
            className="rd__logo"
            onClick={() => toque()}
            aria-label="Mathias Ziegler"
          >
            <img
              src="/logo.webp"
              alt=""
              width="150"
              height="121"
              loading="lazy"
            />
          </button>
          <b className="mz-nome">
            MATHIAS <i>ZIEGLER</i>
          </b>
          <small>CONSULTORIA · PERSONAL</small>
          <div className="rd__redes">
            {cfg.whatsapp && (
              <a
                href={linkZap(cfg.whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="rd__rede rd__rede--zap"
              >
                <IconeWhatsApp size={20} />
              </a>
            )}
            {insta && (
              <a
                href={`https://instagram.com/${insta}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="rd__rede rd__rede--insta"
              >
                <IconeInstagram size={19} />
              </a>
            )}
          </div>
        </div>

        <nav className="rd__col" aria-label="Rodapé">
          <h3>Navegue</h3>
          <button onClick={() => rolaPara('#metodo')}>Método</button>
          <button onClick={() => rolaPara('#resultados')}>Resultados</button>
          <button onClick={() => rolaPara('#area')}>App do aluno</button>
          <button onClick={() => rolaPara('#planos')}>Planos</button>
          <button onClick={() => vai('/alunos')}>
            Entrar na área do aluno
          </button>
        </nav>

        <div className="rd__col">
          <h3>
            <Clock size={15} /> Atendimento
          </h3>
          <ul className="rd__horas">
            {agrupa(cfg.horarios).map((h) => (
              <li key={h.dias} className={h.txt === 'Fechado' ? 'off' : ''}>
                <span>{h.dias}</span>
                <b>{h.txt}</b>
              </li>
            ))}
          </ul>
        </div>

        <div className="rd__col">
          <h3>Contato</h3>
          {cfg.whatsapp && (
            <a
              href={linkZap(cfg.whatsapp)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <IconeWhatsApp size={15} /> {cfg.whatsapp}
            </a>
          )}
          {insta && (
            <a
              href={`https://instagram.com/${insta}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <IconeInstagram size={15} /> @{insta}
            </a>
          )}
          {cfg.cidade && (
            <span>
              <MapPin size={15} /> {cfg.cidade} e online
            </span>
          )}
        </div>
      </div>

      <div className="rd__base">
        <small>
          © {new Date().getFullYear()} {cfg.nome}
          {cfg.cref ? ` · CREF ${cfg.cref}` : ''}
        </small>
        <PoweredNukze className="rd__pnk" />
      </div>
      <div className="rd__marcadagua" aria-hidden="true">
        MATHIAS ZIEGLER
      </div>
    </footer>
  )
}
