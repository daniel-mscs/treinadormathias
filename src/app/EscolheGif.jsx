import { useEffect, useState } from 'react'
import { Check, Link2, Search, Sparkles, Upload, X } from 'lucide-react'
import VERSAO from 'virtual:ex-versoes'
import { CATALOGO } from './catalogo'
import Gif from './Gif'
import {
  MOVIMENTOS,
  VIDEOS,
  achaMovimento,
  ehVideo,
  nomeFonte,
} from './movimentos'

// Escolher o exercício e o GIF de referência (painel do personal):
// automático pelo nome, um dos principais, um do catálogo (menos usados,
// por grupo muscular e com busca), um link de GIF ou um arquivo enviado.
// Escolher da biblioteca preenche o nome do exercício se ele estiver vazio.
const LIMITE = 1.5 * 1024 * 1024

const sem = (s) =>
  String(s || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()

export default function EscolheGif({ ex, escolhe, fecha }) {
  const [link, setLink] = useState(/^https?:/.test(ex.gif || '') ? ex.gif : '')
  const [erro, setErro] = useState('')
  const [busca, setBusca] = useState('')
  const atual = ex.gif || ''
  const auto = achaMovimento(ex.nome)

  useEffect(() => {
    const esc = (e) => e.key === 'Escape' && fecha()
    addEventListener('keydown', esc)
    return () => removeEventListener('keydown', esc)
  }, [fecha])

  const usa = (g, nome) => {
    escolhe(g, nome)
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

  // principais: os vídeos de VIDEOS e o cardio (boneco desenhado)
  const principais = [
    ...VIDEOS.map((k) => ['video:' + k, nomeFonte('video:' + k)]),
    ['cardio', MOVIMENTOS.cardio.nome],
  ]
  const q = sem(busca)
  const achados = CATALOGO.filter((e) => !q || sem(e.nome).includes(q))
  const grupos = [...new Set(achados.map((e) => e.grupo))]

  return (
    <div
      className="pn-modal"
      role="dialog"
      aria-modal="true"
      aria-label="Escolher exercício"
      onMouseDown={(e) => e.target === e.currentTarget && fecha()}
    >
      <div className="pn-modal__caixa" data-lenis-prevent>
        <div className="pn-modal__cab">
          <div>
            <h2>Escolher exercício</h2>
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

        <h3>Exercícios principais</h3>
        <div className="pn-gifs">
          {principais.map(([k, nome]) => (
            <button
              key={k}
              className={atual === k ? 'on' : ''}
              onClick={() => usa(k, nome)}
            >
              <Gif fonte={k} rotulo={nome} />
              <small>{nome}</small>
            </button>
          ))}
        </div>

        <h3>Mais exercícios ({CATALOGO.length})</h3>
        <label className="pn-busca">
          <Search size={16} />
          <input
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Buscar: rosca martelo, crucifixo, hack..."
            aria-label="Buscar exercício"
          />
        </label>
        {grupos.map((g) => (
          <div key={g} className="pn-catgrupo">
            <h4>{g}</h4>
            <div className="pn-gifs">
              {achados
                .filter((e) => e.grupo === g)
                .map((e) => (
                  <button
                    key={e.k}
                    className={atual === 'video:' + e.k ? 'on' : ''}
                    onClick={() => usa('video:' + e.k, e.nome)}
                  >
                    <span className="gif">
                      <img
                        src={`/ex/${e.k}.webp?v=${VERSAO[e.k] || 1}`}
                        alt=""
                        loading="lazy"
                      />
                    </span>
                    <small>{e.nome}</small>
                  </button>
                ))}
            </div>
          </div>
        ))}
        {!achados.length && (
          <p className="pn-vazio">Nenhum exercício com esse nome.</p>
        )}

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
