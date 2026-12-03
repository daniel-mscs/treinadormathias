import { useState } from 'react'
import { ChevronDown, LifeBuoy, Mail, MessageCircle } from 'lucide-react'

// Suporte: perguntas rápidas sobre o painel e contato direto com a Nukze
const NUKZE_ZAP = '5555991975065'
const NUKZE_EMAIL = 'suporte@nukze.com.br'

const AJUDA = [
  [
    'Como cadastro um aluno e mando o acesso?',
    'Em Alunos, toque em "Novo aluno". O app gera um código de 6 letras. Abra o aluno e use o botão do WhatsApp ao lado do código: a mensagem já vai com o link da área do aluno e o código.',
  ],
  [
    'O aluno perdeu o código. E agora?',
    'Abra o aluno e toque em "Gerar outro código" (setinhas girando). O antigo para de funcionar. Depois mande o novo pelo WhatsApp.',
  ],
  [
    'Como monto bi-set, drop-set ou aquecimento?',
    'No treino do aluno, toque no botão de ajustes (os controlezinhos) ao lado do exercício. Ali tem a técnica, "Junto com o próximo" (2 exercícios = bi-set, 3 = tri-set) e as séries de aquecimento. O treino guiado do aluno já segue isso.',
  ],
  [
    'Como registro que o aluno pagou?',
    'Em Contratos ou em Caixa, toque em "Recebi". O valor entra no caixa do mês e o aluno sai da lista de mensalidades em aberto.',
  ],
  [
    'Como mudo os preços do site?',
    'Na aba Serviços. O que estiver "No site" aparece na seção Planos, na ordem da lista. A estrela marca o plano em destaque.',
  ],
  [
    'Como o aluno instala o app no celular?',
    'Ele entra na área do aluno e toca em "Instalar app". No iPhone, abre no Safari, toca em Compartilhar e depois em "Adicionar à Tela de Início".',
  ],
  [
    'Como coloco um antes e depois no site?',
    'Dos alunos do app: o aluno envia as fotos e marca a autorização na área dele; em Portfólio você escolhe "Mostrar no site". De quem treinou antes do app: em Portfólio, "Novo antes e depois", com a autorização por escrito da pessoa. Na home eles aparecem num carrossel, os mais recentes primeiro.',
  ],
  [
    'Os dados ficam salvos onde?',
    'Por enquanto, neste aparelho. Baixe uma cópia em Configurações de vez em quando. Na próxima etapa tudo vai pra nuvem e aparece em qualquer celular ou computador.',
  ],
]

export default function Suporte() {
  const [aberta, setAberta] = useState(0)
  return (
    <>
      <h1 className="pn-tit">Suporte</h1>
      <section className="pn-caixa sp-contato">
        <span className="sp-icone">
          <LifeBuoy size={28} />
        </span>
        <div>
          <h2>Precisa de ajuda?</h2>
          <p className="pn-sub">
            Fale com a Nukze, que faz e cuida do seu sistema. Resposta em até
            24h úteis.
          </p>
        </div>
        <div className="sp-bts">
          <a
            className="pn-bt"
            href={`https://wa.me/${NUKZE_ZAP}?text=${encodeURIComponent('Oi! Sou o Mathias Ziegler, preciso de ajuda com o meu sistema.')}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={16} /> WhatsApp
          </a>
          <a
            className="pn-bt pn-bt--linha"
            href={`mailto:${NUKZE_EMAIL}?subject=${encodeURIComponent('Suporte · sistema do Mathias Ziegler')}`}
          >
            <Mail size={16} /> {NUKZE_EMAIL}
          </a>
        </div>
      </section>
      <section className="pn-caixa">
        <h2>Perguntas rápidas</h2>
        <div className="sp-faq">
          {AJUDA.map(([p, r], i) => (
            <div key={p} className={`sp-item ${aberta === i ? 'on' : ''}`}>
              <button
                onClick={() => setAberta(aberta === i ? -1 : i)}
                aria-expanded={aberta === i}
              >
                {p}
                <ChevronDown size={18} />
              </button>
              {aberta === i && <p>{r}</p>}
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
