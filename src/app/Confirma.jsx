import { useEffect, useState, useSyncExternalStore } from 'react'
import { AlertTriangle } from 'lucide-react'

// Caixa de confirmação no visual do site (no lugar do confirm() do navegador).
// Uso: const confirma = useConfirma()
//      if (await confirma({ titulo, texto, sim: 'Apagar' })) { ... }
// <ConfirmaRaiz /> fica uma vez só na raiz do app (Personal.jsx).
let pedido = null
const ouvintes = new Set()
const avisa = () => ouvintes.forEach((f) => f())

export function pergunta(opc) {
  return new Promise((resolve) => {
    pedido = { ...opc, resolve }
    avisa()
  })
}
export const useConfirma = () => pergunta

function responde(v) {
  pedido?.resolve(v)
  pedido = null
  avisa()
}

export function ConfirmaRaiz() {
  const p = useSyncExternalStore(
    (f) => {
      ouvintes.add(f)
      return () => ouvintes.delete(f)
    },
    () => pedido,
  )
  const [sai, setSai] = useState(false)
  useEffect(() => {
    if (!p) return
    setSai(false)
    const esc = (e) => e.key === 'Escape' && responde(false)
    addEventListener('keydown', esc)
    return () => removeEventListener('keydown', esc)
  }, [p])
  if (!p) return null
  const fecha = (v) => {
    setSai(true)
    setTimeout(() => responde(v), 140)
  }
  return (
    <div
      className={`cf-fundo ${sai ? 'cf-fundo--sai' : ''}`}
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="cf-tit"
      onMouseDown={(e) => e.target === e.currentTarget && fecha(false)}
    >
      <div className="cf-caixa">
        <span
          className={`cf-icone ${p.perigo === false ? 'cf-icone--ok' : ''}`}
        >
          <AlertTriangle size={22} />
        </span>
        <h2 id="cf-tit">{p.titulo}</h2>
        {p.texto && <p>{p.texto}</p>}
        <div className="cf-bts">
          <button className="cf-nao" onClick={() => fecha(false)} autoFocus>
            {p.nao || 'Cancelar'}
          </button>
          <button
            className={`cf-sim ${p.perigo === false ? '' : 'cf-sim--perigo'}`}
            onClick={() => fecha(true)}
          >
            {p.sim || 'Confirmar'}
          </button>
        </div>
      </div>
    </div>
  )
}
