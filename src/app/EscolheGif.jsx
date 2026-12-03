import { useEffect, useState } from 'react'
import { Check, Link2, Sparkles, Upload, X } from 'lucide-react'
import Gif from './Gif'
import {
  MOVIMENTOS,
  VIDEOS,
  achaMovimento,
  ehVideo,
  nomeFonte,
} from './movimentos'

// Escolher o GIF de referência de um exercício (painel do personal):
// automático pelo nome, um da biblioteca, o vídeo real do terra,
// um link de GIF ou um arquivo enviado do computador/celular.
const LIMITE = 1.5 * 1024 * 1024

export default function EscolheGif({ ex, escolhe, fecha }) {
  const [link, setLink] = useState(/^https?:/.test(ex.gif || '') ? ex.gif : '')
  const [erro, setErro] = useState('')
  const atual = ex.gif || ''
  const auto = achaMovimento(ex.nome)

  useEffect(() => {
    const esc = (e) => e.key === 'Escape' && fecha()
    addEventListener('keydown', esc)
    return () => removeEventListener('keydown', esc)
  }, [fecha])

  const usa = (g) => {
    escolhe(g)
    fecha()
  }
  function arquivo(e) {
    const f = e.target.files?.[0]
    if (!f) return
    if (!f.type.startsWith('image/'))
      return setErro('Envie um GIF ou uma imagem.')
    if (f.size > LIMITE)
      return setErro('Arquivo grande demais (máx. 1,5 MB nesta demonstração).')
    const r = new FileReader()
    r.onload = () => usa(r.result)
    r.readAsDataURL(f)
  }

  const opcoes = [
    ...VIDEOS.map((k) => ['video:' + k, nomeFonte('video:' + k) + ' · vídeo']),
    ...Object.entries(MOVIMENTOS).map(([k, m]) => [k, m.nome + ' · animação']),
  ]

  return (
    <div
      className="pn-modal"
      role="dialog"
      aria-modal="true"
      aria-label="Escolher GIF"
      onMouseDown={(e) => e.target === e.currentTarget && fecha()}
    >
      <div className="pn-modal__caixa" data-lenis-prevent>
        <div className="pn-modal__cab">
          <div>
            <h2>GIF de referência</h2>
            <small>{ex.nome || 'Exercício sem nome'}</small>
          </div>
          <button className="pn-icone" onClick={fecha} aria-label="Fechar">
            <X size={18} />
          </button>
        </div>

        <button
          className={`pn-gifauto ${!atual ? 'on' : ''}`}
          onClick={() => usa('')}
        >
          <Gif fonte={auto} rotulo={ex.nome} />
          <span>
            <b>
              <Sparkles size={14} /> Automático
            </b>
            <small>
              Pelo nome do exercício: {nomeFonte(auto)}
              {ehVideo(auto) ? ' (vídeo)' : ' (animação)'}
            </small>
          </span>
          {!atual && <Check size={18} />}
        </button>

        <h3>Biblioteca</h3>
        <div className="pn-gifs">
          {opcoes.map(([k, nome]) => (
            <button
              key={k}
              className={atual === k ? 'on' : ''}
              onClick={() => usa(k)}
            >
              <Gif fonte={k} rotulo={nome} />
              <small>{nome}</small>
            </button>
          ))}
        </div>

        <h3>Seu próprio GIF</h3>
        <form
          className="pn-form pn-form--linha"
          onSubmit={(e) => {
            e.preventDefault()
            if (!/^https:\/\/\S+$/.test(link.trim()))
              return setErro('Cole um link que comece com https://')
            usa(link.trim())
          }}
        >
          <label className="pn-cresce">
            Link do GIF
            <input
              value={link}
              onChange={(e) => {
                setLink(e.target.value)
                setErro('')
              }}
              placeholder="https://..."
              inputMode="url"
            />
          </label>
          <button className="pn-bt pn-bt--linha" type="submit">
            <Link2 size={16} /> Usar link
          </button>
          <label className="pn-bt pn-enviar">
            <Upload size={16} /> Enviar arquivo
            <input
              type="file"
              accept="image/gif,image/webp,image/png,image/jpeg"
              onChange={arquivo}
              hidden
            />
          </label>
        </form>
        {erro && <p className="pt-erro">{erro}</p>}
        {/^(https?:|data:)/.test(atual) && (
          <div className="pn-gifatual">
            <Gif fonte={atual} rotulo={ex.nome} />
            <small>GIF atual (seu)</small>
          </div>
        )}
      </div>
    </div>
  )
}
