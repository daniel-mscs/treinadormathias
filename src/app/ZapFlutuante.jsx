import { useEffect, useState } from 'react'
import { X } from 'lucide-react'

// Botão flutuante do WhatsApp do Mathias (canto de baixo, à direita). O número vem das Configurações do painel. A cada 20 s aparece um balão
// curto do lado do botão por 6 s. Fechar o balão para os avisos.
const MENSAGENS = [
  'Dúvida sobre os planos? Me chama aqui.',
  'A primeira avaliação é por minha conta.',
  'Treino online ou presencial: vamos conversar?',
  'Me conta teu objetivo que eu te respondo.',
]
const MSG_PADRAO = 'Oi Mathias! Vi teu site e quero saber mais sobre o treino.'

export default function ZapFlutuante({ fone }) {
  const [i, setI] = useState(-1) // -1 = sem balão
  const [parou, setParou] = useState(false)

  useEffect(() => {
    if (parou) return
    let n = 0
    let some
    const mostra = () => {
      setI(n++ % MENSAGENS.length)
      some = setTimeout(() => setI(-1), 6000)
    }
    const primeiro = setTimeout(mostra, 8000)
    const ciclo = setInterval(mostra, 20000)
    return () => {
      clearTimeout(primeiro)
      clearTimeout(some)
      clearInterval(ciclo)
    }
  }, [parou])

  const link = `https://wa.me/55${String(fone || '').replace(/\D/g, '')}?text=${encodeURIComponent(MSG_PADRAO)}`
  return (
    <div className="pt-zap">
      <a
        className="pt-zap__bt"
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Conversar no WhatsApp"
      >
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <path d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3Zm0 23.7a10.7 10.7 0 0 1-5.5-1.5l-.4-.2-3.9 1 1-3.8-.3-.4A10.7 10.7 0 1 1 16 26.7Zm5.9-8c-.3-.2-1.9-1-2.2-1.1-.3-.1-.5-.2-.7.2l-1 1.2c-.2.2-.4.2-.7.1a8.8 8.8 0 0 1-4.4-3.8c-.3-.6.3-.5 1-1.7.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.2 1.4 3.4c.2.2 2.4 3.6 5.7 5 2.1.9 2.9 1 4 .8.6-.1 1.9-.8 2.2-1.5.3-.8.3-1.4.2-1.5-.1-.2-.3-.2-.6-.4Z" />
        </svg>
      </a>
      {i >= 0 && !parou && (
        <div className="pt-zap__balao" role="status">
          <a href={link} target="_blank" rel="noopener noreferrer">
            {MENSAGENS[i]}
          </a>
          <button aria-label="Fechar avisos" onClick={() => setParou(true)}>
            <X size={13} />
          </button>
        </div>
      )}
    </div>
  )
}
