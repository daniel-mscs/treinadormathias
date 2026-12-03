import { useEffect, useState } from 'react'
import { Download, Share, SquarePlus, X } from 'lucide-react'

// Botão "Instalar app" da área do aluno (PWA).
// Android/PC: usa o aviso do navegador (beforeinstallprompt).
// iPhone: o Safari não tem esse aviso, então mostra o passo a passo
// (Compartilhar > Adicionar à Tela de Início).
// Já aberto como app: o botão some.
export const ehApp = () =>
  matchMedia('(display-mode: standalone)').matches ||
  navigator.standalone === true

const ehIphone = () =>
  /iphone|ipad|ipod/i.test(navigator.userAgent) ||
  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)

// o aviso pode chegar antes da área do aluno abrir: guarda aqui
let avisoGuardado = null
try {
  addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault()
    avisoGuardado = e
  })
} catch {
  /* fora do navegador */
}

export default function InstalaApp() {
  const [aviso, setAviso] = useState(avisoGuardado)
  const [passo, setPasso] = useState(false)
  const [instalado, setInstalado] = useState(ehApp)

  useEffect(() => {
    const pega = (e) => {
      e.preventDefault()
      setAviso(e)
    }
    const ok = () => setInstalado(true)
    addEventListener('beforeinstallprompt', pega)
    addEventListener('appinstalled', ok)
    return () => {
      removeEventListener('beforeinstallprompt', pega)
      removeEventListener('appinstalled', ok)
    }
  }, [])

  if (instalado || (!aviso && !ehIphone())) return null

  async function instala() {
    if (aviso) {
      aviso.prompt()
      const r = await aviso.userChoice
      if (r.outcome === 'accepted') setInstalado(true)
      setAviso(null)
      avisoGuardado = null
    } else setPasso(true)
  }

  return (
    <>
      <button className="pa-instala" onClick={instala}>
        <Download size={16} /> Instalar app
      </button>
      {passo && (
        <div
          className="pa-passo"
          role="dialog"
          aria-modal="true"
          aria-label="Instalar no iPhone"
          onClick={(e) => e.target === e.currentTarget && setPasso(false)}
        >
          <div className="pa-passo__caixa">
            <button
              className="pa-passo__fecha"
              aria-label="Fechar"
              onClick={() => setPasso(false)}
            >
              <X size={18} />
            </button>
            <h2>Instalar no iPhone</h2>
            <ol>
              <li>
                Abra este link no <b>Safari</b>.
              </li>
              <li>
                Toque em <Share size={16} /> <b>Compartilhar</b>, na barra de
                baixo.
              </li>
              <li>
                Escolha <SquarePlus size={16} />{' '}
                <b>Adicionar à Tela de Início</b>.
              </li>
            </ol>
            <p>
              Pronto: o ícone do Mathias fica junto dos seus apps e abre direto
              no seu treino.
            </p>
          </div>
        </div>
      )}
    </>
  )
}
