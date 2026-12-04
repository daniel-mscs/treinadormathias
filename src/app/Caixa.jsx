import { useState } from 'react'
import {
  ArrowDownCircle,
  ArrowUpCircle,
  ChevronLeft,
  ChevronRight,
  Plus,
  Trash2,
  Wallet,
} from 'lucide-react'
import { dataBR, hoje, mesAtual, muda, reais, uid } from './dados'
import { pergunta } from './Confirma'
import Escolhe from './Escolhe'
import { pagoNoMes, recebe } from './Contratos'

// Controle de caixa: entradas e saídas, saldo do mês, mensalidades em
// aberto (dos contratos ativos) e gráfico dos últimos 6 meses.
export const CATEGORIAS = {
  entrada: [
    'Mensalidade',
    'Avaliação',
    'Consultoria avulsa',
    'Aula avulsa',
    'Outros',
  ],
  saida: [
    'Academia',
    'Equipamento',
    'Marketing',
    'Ferramentas',
    'Transporte',
    'Impostos',
    'Outros',
  ],
}
export const FORMAS = [
  'Pix',
  'Dinheiro',
  'Cartão de crédito',
  'Cartão de débito',
  'Transferência',
  'Boleto',
]
const MESES = [
  'jan',
  'fev',
  'mar',
  'abr',
  'mai',
  'jun',
  'jul',
  'ago',
  'set',
  'out',
  'nov',
  'dez',
]
// categorias padrão + as que o Mathias criou
export const categoriasDe = (config, tipo) => [
  ...CATEGORIAS[tipo],
  ...((config?.categorias || {})[tipo] || []).filter(
    (c) => !CATEGORIAS[tipo].includes(c),
  ),
]
export const nomeMes = (m) => `${MESES[+m.slice(5, 7) - 1]}/${m.slice(2, 4)}`
const anda = (m, d) => {
  const x = new Date(m + '-15T12:00')
  x.setMonth(x.getMonth() + d)
  return x.toISOString().slice(0, 7)
}
export const totais = (caixa, mes) => {
  const doMes = caixa.filter((c) => c.data.startsWith(mes))
  const ent = doMes
    .filter((c) => c.tipo === 'entrada')
    .reduce((s, c) => s + +c.valor, 0)
  const sai = doMes
    .filter((c) => c.tipo === 'saida')
    .reduce((s, c) => s + +c.valor, 0)
  return { ent, sai, saldo: ent - sai, doMes }
}

export function GraficoMeses({ caixa, fim = mesAtual(), n = 6 }) {
  const meses = Array.from({ length: n }, (_, i) => anda(fim, i - n + 1))
  const t = meses.map((m) => totais(caixa, m))
  const max = Math.max(1, ...t.flatMap((x) => [x.ent, x.sai]))
  const W = 560
  const H = 170
  const b = 22
  const col = (W - 20) / n
  return (
    <figure className="pn-grafico">
      <figcaption>
        Entradas <i className="cx-leg cx-leg--ent" /> e saídas{' '}
        <i className="cx-leg cx-leg--sai" /> dos últimos {n} meses
      </figcaption>
      <svg
        className="pn-grafico__svg"
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label="Entradas e saídas por mês"
      >
        {t.map((x, i) => {
          const cx = 10 + col * i + col / 2
          const he = ((H - b - 10) * x.ent) / max
          const hs = ((H - b - 10) * x.sai) / max
          return (
            <g key={meses[i]}>
              <rect
                x={cx - 15}
                y={H - b - he}
                width="13"
                height={he}
                rx="3"
                className="cx-barra cx-barra--ent"
              >
                <title>
                  Entradas {nomeMes(meses[i])}: {reais(x.ent)}
                </title>
              </rect>
              <rect
                x={cx + 2}
                y={H - b - hs}
                width="13"
                height={hs}
                rx="3"
                className="cx-barra cx-barra--sai"
              >
                <title>
                  Saídas {nomeMes(meses[i])}: {reais(x.sai)}
                </title>
              </rect>
              <text x={cx} y={H - 6} textAnchor="middle">
                {nomeMes(meses[i])}
              </text>
            </g>
          )
        })}
      </svg>
    </figure>
  )
}

export default function Caixa({ loja }) {
  const [mes, setMes] = useState(mesAtual())
  const [tipo, setTipo] = useState('entrada')
  const vazio = {
    data: hoje(),
    valor: '',
    categoria: CATEGORIAS.entrada[0],
    forma: 'Pix',
    descricao: '',
    alunoId: '',
  }
  const [f, setF] = useState(vazio)
  const set = (k) => (e) => setF((x) => ({ ...x, [k]: e.target.value }))
  const { ent, sai, saldo, doMes } = totais(loja.caixa, mes)
  const nome = (id) => loja.alunos.find((a) => a.id === id)?.nome
  const abertos =
    mes === mesAtual()
      ? loja.contratos.filter(
          (c) => c.status === 'ativo' && !pagoNoMes(loja, c.alunoId, mes),
        )
      : []

  return (
    <>
      <div className="pn-cab">
        <h1 className="pn-tit">Caixa</h1>
        <div className="cx-mes">
          <button
            className="pn-icone"
            aria-label="Mês anterior"
            onClick={() => setMes(anda(mes, -1))}
          >
            <ChevronLeft size={18} />
          </button>
          <b>{nomeMes(mes)}</b>
          <button
            className="pn-icone"
            aria-label="Próximo mês"
            disabled={mes >= mesAtual()}
            onClick={() => setMes(anda(mes, 1))}
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
      <div className="pn-kpis">
        <div>
          <small>Entradas</small>
          <b className="bom">{reais(ent)}</b>
        </div>
        <div>
          <small>Saídas</small>
          <b className="ruim">{reais(sai)}</b>
        </div>
        <div>
          <small>Saldo do mês</small>
          <b className={saldo >= 0 ? 'bom' : 'ruim'}>{reais(saldo)}</b>
        </div>
        <div>
          <small>Mensalidades em aberto</small>
          <b>{abertos.length}</b>
        </div>
      </div>

      {abertos.length > 0 && (
        <section className="pn-caixa">
          <h2>Mensalidades em aberto</h2>
          {abertos.map((c) => (
            <div key={c.id} className="pn-linha">
              <span className="pn-link">{nome(c.alunoId)}</span>
              <span>
                {c.servico} · vence dia {c.diaVenc}
              </span>
              <button
                className="pn-bt pn-bt--linha"
                onClick={() => recebe(c, nome(c.alunoId))}
              >
                <Wallet size={15} /> Recebi {reais(c.valor)}
              </button>
            </div>
          ))}
        </section>
      )}

      <section className="pn-caixa">
        <h2>Novo lançamento</h2>
        <div className="pn-chips">
          <button
            className={`pn-chip ${tipo === 'entrada' ? 'on' : ''}`}
            onClick={() => {
              setTipo('entrada')
              setF((x) => ({ ...x, categoria: CATEGORIAS.entrada[0] }))
            }}
          >
            <ArrowUpCircle size={15} /> Entrada
          </button>
          <button
            className={`pn-chip ${tipo === 'saida' ? 'on' : ''}`}
            onClick={() => {
              setTipo('saida')
              setF((x) => ({
                ...x,
                categoria: CATEGORIAS.saida[0],
                alunoId: '',
              }))
            }}
          >
            <ArrowDownCircle size={15} /> Saída
          </button>
        </div>
        <form
          className="pn-form pn-form--linha"
          onSubmit={(e) => {
            e.preventDefault()
            const valor = +String(f.valor).replace(',', '.')
            if (!valor) return
            muda((s) => s.caixa.push({ id: uid(), tipo, ...f, valor }))
            setF({ ...vazio, categoria: f.categoria, data: f.data })
          }}
        >
          <label>
            Valor (R$)
            <input
              inputMode="decimal"
              value={f.valor}
              onChange={set('valor')}
              placeholder="0,00"
              required
            />
          </label>
          <label>
            Data
            <input type="date" value={f.data} onChange={set('data')} required />
          </label>
          <Escolhe
            rotulo="Categoria"
            valor={f.categoria}
            opcoes={categoriasDe(loja.config, tipo)}
            muda={(v) => setF((x) => ({ ...x, categoria: v }))}
            salvaNova={(t) =>
              muda((s) => {
                const c = s.config.categorias || { entrada: [], saida: [] }
                c[tipo] = [...(c[tipo] || []), t]
                s.config.categorias = c
              })
            }
            placeholder={
              tipo === 'entrada'
                ? 'Ex.: Venda de suplemento'
                : 'Ex.: Aluguel da sala'
            }
          />
          <label>
            Forma
            <select value={f.forma} onChange={set('forma')}>
              {FORMAS.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
          {tipo === 'entrada' && (
            <label>
              Aluno (opcional)
              <select value={f.alunoId} onChange={set('alunoId')}>
                <option value="">-</option>
                {loja.alunos.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.nome}
                  </option>
                ))}
              </select>
            </label>
          )}
          <label className="pn-cresce">
            Descrição
            <input
              value={f.descricao}
              onChange={set('descricao')}
              placeholder="Ex.: avaliação física"
            />
          </label>
          <button className="pn-bt" type="submit">
            <Plus size={16} /> Lançar
          </button>
        </form>
      </section>

      <section className="pn-caixa">
        <h2>Lançamentos de {nomeMes(mes)}</h2>
        {doMes.length ? (
          <div className="pn-tabela-rola">
            <table className="pn-tabela">
              <thead>
                <tr>
                  <th>Data</th>
                  <th>Descrição</th>
                  <th>Categoria</th>
                  <th>Forma</th>
                  <th>Valor</th>
                  <th aria-label="Ações" />
                </tr>
              </thead>
              <tbody>
                {[...doMes]
                  .sort((a, b) => b.data.localeCompare(a.data))
                  .map((c) => (
                    <tr key={c.id}>
                      <td>{dataBR(c.data).slice(0, 5)}</td>
                      <td>{c.descricao || nome(c.alunoId) || '-'}</td>
                      <td>{c.categoria}</td>
                      <td>{c.forma}</td>
                      <td className={c.tipo === 'entrada' ? 'bom' : 'ruim'}>
                        {c.tipo === 'entrada' ? '+' : '−'} {reais(c.valor)}
                      </td>
                      <td>
                        <button
                          className="pn-icone"
                          aria-label="Apagar lançamento"
                          onClick={async () =>
                            (await pergunta({
                              titulo: 'Apagar este lançamento?',
                              texto: `${c.descricao || c.categoria} · ${reais(c.valor)}`,
                              sim: 'Apagar',
                            })) &&
                            muda(
                              (s) =>
                                (s.caixa = s.caixa.filter(
                                  (x) => x.id !== c.id,
                                )),
                            )
                          }
                        >
                          <Trash2 size={15} />
                        </button>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="pn-vazio">Nada lançado neste mês.</p>
        )}
      </section>

      <section className="pn-caixa">
        <GraficoMeses caixa={loja.caixa} fim={mes} />
      </section>
    </>
  )
}
