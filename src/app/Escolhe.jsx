import { useState } from 'react'
import { Check, X } from 'lucide-react'

// Lista de opções + "Outro": abre uma caixinha pra escrever uma nova, que é
// guardada (salvaNova) e passa a aparecer nas próximas vezes.
export default function Escolhe({
  rotulo,
  valor,
  opcoes,
  muda,
  salvaNova,
  placeholder = 'Escreva aqui',
}) {
  const [nova, setNova] = useState(null) // null = fechado
  const lista = valor && !opcoes.includes(valor) ? [...opcoes, valor] : opcoes
  const adiciona = () => {
    const t = (nova || '').trim()
    if (!t) return setNova(null)
    if (!opcoes.some((o) => o.toLowerCase() === t.toLowerCase())) salvaNova(t)
    muda(opcoes.find((o) => o.toLowerCase() === t.toLowerCase()) || t)
    setNova(null)
  }
  return (
    <label>
      {rotulo}
      {nova === null ? (
        <select
          value={valor}
          onChange={(e) =>
            e.target.value === '__outro' ? setNova('') : muda(e.target.value)
          }
        >
          {lista.map((o) => (
            <option key={o}>{o}</option>
          ))}
          <option value="__outro">+ Outro (adicionar)</option>
        </select>
      ) : (
        <span className="es-nova">
          <input
            autoFocus
            value={nova}
            placeholder={placeholder}
            onChange={(e) => setNova(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault()
                adiciona()
              }
              if (e.key === 'Escape') setNova(null)
            }}
          />
          <button
            type="button"
            className="pn-icone"
            aria-label="Adicionar"
            onClick={adiciona}
          >
            <Check size={16} />
          </button>
          <button
            type="button"
            className="pn-icone"
            aria-label="Cancelar"
            onClick={() => setNova(null)}
          >
            <X size={16} />
          </button>
        </span>
      )}
    </label>
  )
}
