import { useState } from 'react'
import {
  CheckCircle2,
  FilePlus2,
  Printer,
  RefreshCw,
  Wallet,
  X,
  XCircle,
} from 'lucide-react'
import { dataBR, diasDesde, hoje, mesAtual, muda, reais, uid } from './dados'
import { pergunta } from './Confirma'

// Contratos: qual serviço cada aluno contratou, valor, vigência e dia de
// vencimento. Criar ou renovar atualiza o plano e o vencimento do aluno.
const somaMeses = (iso, n) => {
  const d = new Date(iso + 'T12:00')
  d.setMonth(d.getMonth() + n)
  return d.toISOString().slice(0, 10)
}
export const pagoNoMes = (loja, alunoId, mes = mesAtual()) =>
  loja.caixa.some(
    (c) =>
      c.tipo === 'entrada' &&
      c.alunoId === alunoId &&
      c.categoria === 'Mensalidade' &&
      c.data.startsWith(mes),
  )

function atualizaAluno(s, c) {
  const a = s.alunos.find((x) => x.id === c.alunoId)
  if (!a) return
  a.plano = c.servico
  a.vence = c.fim
  a.ativo = c.status === 'ativo' ? true : a.ativo
}

export function recebe(c, nomeAluno) {
  muda((s) =>
    s.caixa.push({
      id: uid(),
      data: hoje(),
      tipo: 'entrada',
      valor: c.valor,
      categoria: 'Mensalidade',
      forma: 'Pix',
      descricao: `${nomeAluno} · ${c.servico}`,
      alunoId: c.alunoId,
    }),
  )
}

export default function Contratos({ loja }) {
  const [filtro, setFiltro] = useState('ativo')
  const [novo, setNovo] = useState(false)
  const [imprime, setImprime] = useState(null)
  const nome = (id) =>
    loja.alunos.find((a) => a.id === id)?.nome || 'Aluno apagado'
  const lista = loja.contratos
    .filter((c) => filtro === 'todos' || c.status === filtro)
    .sort((a, b) => a.fim.localeCompare(b.fim))
  const aviso = loja.config.avisoVencimentoDias

  return (
    <>
      <div className="pn-cab">
        <h1 className="pn-tit">Contratos</h1>
        <button className="pn-bt" onClick={() => setNovo((v) => !v)}>
          {novo ? <X size={16} /> : <FilePlus2 size={16} />}
          {novo ? 'Cancelar' : 'Novo contrato'}
        </button>
      </div>
      {novo && <NovoContrato loja={loja} pronto={() => setNovo(false)} />}
      <div className="pn-chips">
        {[
          ['ativo', 'Ativos'],
          ['encerrado', 'Encerrados'],
          ['cancelado', 'Cancelados'],
          ['todos', 'Todos'],
        ].map(([k, t]) => (
          <button
            key={k}
            className={`pn-chip ${filtro === k ? 'on' : ''}`}
            onClick={() => setFiltro(k)}
          >
            {t} (
            {k === 'todos'
              ? loja.contratos.length
              : loja.contratos.filter((c) => c.status === k).length}
            )
          </button>
        ))}
      </div>
      <div className="ct-lista">
        {lista.map((c) => {
          const faltam = -diasDesde(c.fim)
          const pago = pagoNoMes(loja, c.alunoId)
          return (
            <article key={c.id} className="pn-caixa ct">
              <div className="ct__topo">
                <div>
                  <b>{nome(c.alunoId)}</b>
                  <small>
                    {c.servico} · {reais(c.valor)} · vence dia {c.diaVenc}
                  </small>
                </div>
                <span className={`ct__status ct__status--${c.status}`}>
                  {c.status}
                </span>
              </div>
              <div className="ct__info">
                <span>
                  {dataBR(c.inicio)} até {dataBR(c.fim)}
                </span>
                {c.status === 'ativo' && (
                  <em
                    className={
                      faltam < 0 ? 'ruim' : faltam <= aviso ? 'atencao' : ''
                    }
                  >
                    {faltam < 0
                      ? `venceu há ${-faltam} dias`
                      : faltam === 0
                        ? 'vence hoje'
                        : `vence em ${faltam} dias`}
                  </em>
                )}
                {c.status === 'ativo' && (
                  <em className={pago ? 'bom' : ''}>
                    {pago ? 'mês pago' : 'mês em aberto'}
                  </em>
                )}
              </div>
              {c.obs && <p className="ct__obs">{c.obs}</p>}
              <div className="ct__bts">
                {c.status === 'ativo' && !pago && (
                  <button
                    className="pn-bt"
                    onClick={() => recebe(c, nome(c.alunoId))}
                  >
                    <Wallet size={15} /> Recebi {reais(c.valor)}
                  </button>
                )}
                {c.status === 'ativo' && (
                  <button
                    className="pn-bt pn-bt--linha"
                    onClick={() =>
                      muda((s) => {
                        const x = s.contratos.find((y) => y.id === c.id)
                        const meses = Math.max(
                          1,
                          Math.round(
                            (new Date(x.fim) - new Date(x.inicio)) /
                              (30.4 * 864e5),
                          ),
                        )
                        x.fim = somaMeses(x.fim, meses)
                        atualizaAluno(s, x)
                      })
                    }
                  >
                    <RefreshCw size={15} /> Renovar
                  </button>
                )}
                <button
                  className="pn-bt pn-bt--linha"
                  onClick={() => setImprime(c)}
                >
                  <Printer size={15} /> Resumo
                </button>
                {c.status === 'ativo' && (
                  <>
                    <button
                      className="pn-bt pn-bt--linha"
                      onClick={async () =>
                        (await pergunta({
                          titulo: 'Encerrar o contrato?',
                          texto: 'Use quando ele terminou normalmente.',
                          sim: 'Encerrar',
                          perigo: false,
                        })) &&
                        muda(
                          (s) =>
                            (s.contratos.find((y) => y.id === c.id).status =
                              'encerrado'),
                        )
                      }
                    >
                      <CheckCircle2 size={15} /> Encerrar
                    </button>
                    <button
                      className="pn-bt pn-bt--linha pn-bt--perigo"
                      onClick={async () =>
                        (await pergunta({
                          titulo: 'Cancelar o contrato?',
                          texto: 'Use quando o aluno desistiu antes do fim.',
                          sim: 'Cancelar contrato',
                          nao: 'Voltar',
                        })) &&
                        muda(
                          (s) =>
                            (s.contratos.find((y) => y.id === c.id).status =
                              'cancelado'),
                        )
                      }
                    >
                      <XCircle size={15} /> Cancelar
                    </button>
                  </>
                )}
              </div>
            </article>
          )
        })}
        {!lista.length && <p className="pn-vazio">Nenhum contrato aqui.</p>}
      </div>
      {imprime && (
        <Resumo
          c={imprime}
          aluno={loja.alunos.find((a) => a.id === imprime.alunoId)}
          config={loja.config}
          fecha={() => setImprime(null)}
        />
      )}
    </>
  )
}

function NovoContrato({ loja, pronto }) {
  const sv = loja.servicos.filter((x) => x.ativo)
  const [f, setF] = useState({
    alunoId: loja.alunos[0]?.id || '',
    servico: sv[0]?.nome || '',
    valor: sv[0]?.preco || '',
    inicio: hoje(),
    meses: 1,
    diaVenc: +hoje().slice(8, 10),
    obs: '',
  })
  const set = (k) => (e) => setF((x) => ({ ...x, [k]: e.target.value }))
  return (
    <form
      className="pn-caixa pn-form"
      onSubmit={(e) => {
        e.preventDefault()
        muda((s) => {
          const c = {
            id: uid(),
            alunoId: f.alunoId,
            servico: f.servico,
            valor: +String(f.valor).replace(',', '.') || 0,
            inicio: f.inicio,
            fim: somaMeses(f.inicio, +f.meses),
            diaVenc: Math.min(28, Math.max(1, +f.diaVenc || 1)),
            status: 'ativo',
            obs: f.obs,
          }
          s.contratos.push(c)
          atualizaAluno(s, c)
        })
        pronto()
      }}
    >
      <div className="pn-form pn-form--linha">
        <label>
          Aluno
          <select value={f.alunoId} onChange={set('alunoId')} required>
            {loja.alunos.map((a) => (
              <option key={a.id} value={a.id}>
                {a.nome}
              </option>
            ))}
          </select>
        </label>
        <label>
          Serviço
          <select
            value={f.servico}
            onChange={(e) => {
              const x = loja.servicos.find((y) => y.nome === e.target.value)
              setF((v) => ({
                ...v,
                servico: e.target.value,
                valor: x?.preco ?? v.valor,
              }))
            }}
          >
            {loja.servicos.map((x) => (
              <option key={x.id}>{x.nome}</option>
            ))}
          </select>
        </label>
        <label>
          Valor (R$)
          <input
            inputMode="decimal"
            value={f.valor}
            onChange={set('valor')}
            required
          />
        </label>
      </div>
      <div className="pn-form pn-form--linha">
        <label>
          Início
          <input
            type="date"
            value={f.inicio}
            onChange={set('inicio')}
            required
          />
        </label>
        <label>
          Duração
          <select value={f.meses} onChange={set('meses')}>
            {[1, 3, 6, 12].map((n) => (
              <option key={n} value={n}>
                {n === 1 ? '1 mês' : `${n} meses`}
              </option>
            ))}
          </select>
        </label>
        <label>
          Dia do vencimento
          <input
            inputMode="numeric"
            value={f.diaVenc}
            onChange={set('diaVenc')}
            min="1"
            max="28"
          />
        </label>
      </div>
      <label>
        Observações (opcional)
        <textarea rows={2} value={f.obs} onChange={set('obs')} />
      </label>
      <button className="pn-bt" type="submit">
        <FilePlus2 size={16} /> Criar contrato
      </button>
    </form>
  )
}

// resumo pra imprimir ou salvar em PDF (modelo simples, não é assessoria jurídica)
function Resumo({ c, aluno, config, fecha }) {
  return (
    <div
      className="ct-imp"
      role="dialog"
      aria-modal="true"
      aria-label="Resumo do contrato"
    >
      <div className="ct-imp__folha">
        <h2>Contrato de prestação de serviço</h2>
        <p>
          <b>Personal:</b> {config.nome}
          {config.cref && ` · CREF ${config.cref}`}
        </p>
        <p>
          <b>Aluno:</b> {aluno?.nome || '-'}
        </p>
        <p>
          <b>Serviço:</b> {c.servico}
        </p>
        <p>
          <b>Valor:</b> {reais(c.valor)} por mês, com vencimento todo dia{' '}
          {c.diaVenc}
        </p>
        <p>
          <b>Vigência:</b> de {dataBR(c.inicio)} até {dataBR(c.fim)}
        </p>
        {c.obs && (
          <p>
            <b>Observações:</b> {c.obs}
          </p>
        )}
        <div className="ct-imp__ass">
          <span>{config.nome}</span>
          <span>{aluno?.nome}</span>
        </div>
        <small>
          Modelo simples. Revise as cláusulas com quem cuida da parte jurídica.
        </small>
      </div>
      <div className="ct-imp__bts">
        <button className="pn-bt" onClick={() => print()}>
          <Printer size={16} /> Imprimir ou salvar PDF
        </button>
        <button className="pn-bt pn-bt--linha" onClick={fecha}>
          Fechar
        </button>
      </div>
    </div>
  )
}
