import {
  ArrowDown,
  ArrowUp,
  Eye,
  EyeOff,
  Plus,
  Star,
  Trash2,
} from 'lucide-react'
import { muda, reais, servicosExemplo, uid } from './dados'
import { pergunta } from './Confirma'

// Serviços (planos) do personal: o que estiver ativo aparece na seção
// Planos do site, na ordem daqui. Um só pode ser o destaque.
export const PERIODOS = [
  'mês',
  'trimestre',
  'semestre',
  'ano',
  'sessão',
  'avulso',
]

export default function Servicos({ loja }) {
  const lista = loja.servicos
  const m = (i, fn) => muda((s) => fn(s.servicos[i], s))
  const move = (i, d) =>
    muda((s) => {
      const [x] = s.servicos.splice(i, 1)
      s.servicos.splice(i + d, 0, x)
    })
  return (
    <>
      <div className="pn-cab">
        <div>
          <h1 className="pn-tit">Serviços</h1>
          <p className="pn-sub">
            Os ativos aparecem na seção Planos do site, nesta ordem.
          </p>
        </div>
        <button
          className="pn-bt"
          onClick={() => {
            const id = uid()
            muda((s) =>
              s.servicos.unshift({
                id,
                nome: 'Novo serviço',
                preco: '',
                periodo: 'mês',
                descricao: '',
                itens: [],
                destaque: false,
                ativo: false,
              }),
            )
            // já abre pra editar: rola até o novo e seleciona o nome
            setTimeout(() => {
              const el = document.getElementById('sv-' + id)
              el?.scrollIntoView({ behavior: 'smooth', block: 'center' })
              el?.focus({ preventScroll: true })
              el?.select()
            }, 60)
          }}
        >
          <Plus size={16} /> Novo serviço
        </button>
      </div>
      <div className="sv-lista">
        {lista.map((x, i) => (
          <section
            key={x.id}
            className={`pn-caixa sv ${x.destaque ? 'sv--dest' : ''} ${x.ativo ? '' : 'sv--off'}`}
          >
            <div className="sv__topo">
              <input
                id={'sv-' + x.id}
                className="sv__nome"
                aria-label="Nome do serviço"
                value={x.nome}
                onChange={(e) => m(i, (v) => (v.nome = e.target.value))}
              />
              <div className="sv__bts">
                <button
                  className={`pn-chip ${x.destaque ? 'on' : ''}`}
                  title="Destaque no site"
                  onClick={() =>
                    muda((s) =>
                      s.servicos.forEach(
                        (v, j) => (v.destaque = j === i ? !v.destaque : false),
                      ),
                    )
                  }
                >
                  <Star size={14} /> Destaque
                </button>
                <button
                  className={`pn-chip ${x.ativo ? 'on' : ''}`}
                  onClick={() => m(i, (v) => (v.ativo = !v.ativo))}
                >
                  {x.ativo ? <Eye size={14} /> : <EyeOff size={14} />}
                  {x.ativo ? 'No site' : 'Oculto'}
                </button>
                <button
                  className="pn-icone"
                  aria-label="Subir"
                  disabled={i === 0}
                  onClick={() => move(i, -1)}
                >
                  <ArrowUp size={15} />
                </button>
                <button
                  className="pn-icone"
                  aria-label="Descer"
                  disabled={i === lista.length - 1}
                  onClick={() => move(i, 1)}
                >
                  <ArrowDown size={15} />
                </button>
                <button
                  className="pn-icone"
                  aria-label="Apagar serviço"
                  onClick={async () =>
                    (await pergunta({
                      titulo: `Apagar "${x.nome}"?`,
                      texto: 'Ele sai do site. Contratos já feitos continuam.',
                      sim: 'Apagar',
                    })) && muda((s) => s.servicos.splice(i, 1))
                  }
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
            <div className="pn-form pn-form--linha">
              <label>
                Preço (R$)
                <input
                  inputMode="decimal"
                  value={x.preco}
                  placeholder="0,00"
                  onChange={(e) =>
                    m(i, (v) => {
                      const t = e.target.value.replace(',', '.')
                      v.preco = t === '' ? '' : +t || 0
                    })
                  }
                />
              </label>
              <label>
                Por
                <select
                  value={x.periodo}
                  onChange={(e) => m(i, (v) => (v.periodo = e.target.value))}
                >
                  {PERIODOS.map((p) => (
                    <option key={p}>{p}</option>
                  ))}
                </select>
              </label>
              <label className="pn-cresce">
                Descrição curta
                <input
                  value={x.descricao}
                  placeholder="Uma frase sobre o serviço"
                  onChange={(e) => m(i, (v) => (v.descricao = e.target.value))}
                />
              </label>
            </div>
            <label className="pn-form">
              O que inclui (um por linha)
              <textarea
                rows={4}
                value={x.itens.join('\n')}
                onChange={(e) =>
                  m(i, (v) => (v.itens = e.target.value.split('\n')))
                }
              />
            </label>
            <small className="sv__previa">
              No site: <b>{x.nome}</b> ·{' '}
              {x.preco !== '' ? reais(x.preco) : 'sob consulta'}
              {x.preco !== '' && ` por ${x.periodo}`}
            </small>
          </section>
        ))}
        {!lista.length && (
          <section className="pn-caixa sv-modelos">
            <h2>Comece pelos modelos</h2>
            <p className="pn-sub">
              Três planos de exemplo (consultoria online, presencial 2x e 3x)
              com descrição e o que inclui. Eles entram ocultos e sem preço:
              ajuste, coloque o valor e toque em "No site" pra publicar.
            </p>
            <button
              className="pn-bt"
              onClick={() => muda((s) => s.servicos.push(...servicosExemplo()))}
            >
              <Plus size={16} /> Usar modelos de exemplo
            </button>
          </section>
        )}
      </div>
    </>
  )
}
