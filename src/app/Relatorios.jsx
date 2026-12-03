import { useState } from 'react'
import { Printer } from 'lucide-react'
import { dataBR, diasDesde, mesAtual, reais } from './dados'
import { GraficoMeses, nomeMes, totais } from './Caixa'
import { pagoNoMes } from './Contratos'
import { Evolucao, ResumoCorpo } from './Comum'

// Relatórios da empresa e de cada aluno (tudo calculado dos dados do painel)
export default function Relatorios({ loja }) {
  const [aba, setAba] = useState('empresa')
  const [alunoId, setAlunoId] = useState(loja.alunos[0]?.id)
  return (
    <>
      <div className="pn-cab">
        <h1 className="pn-tit">Relatórios</h1>
        <button className="pn-bt pn-bt--linha" onClick={() => print()}>
          <Printer size={16} /> Imprimir
        </button>
      </div>
      <div className="pn-chips">
        <button
          className={`pn-chip ${aba === 'empresa' ? 'on' : ''}`}
          onClick={() => setAba('empresa')}
        >
          Empresa
        </button>
        <button
          className={`pn-chip ${aba === 'aluno' ? 'on' : ''}`}
          onClick={() => setAba('aluno')}
        >
          Por aluno
        </button>
      </div>
      {aba === 'empresa' ? (
        <Empresa loja={loja} />
      ) : (
        <>
          <label className="pn-form rl-sel">
            Aluno
            <select
              value={alunoId}
              onChange={(e) => setAlunoId(e.target.value)}
            >
              {loja.alunos.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.nome}
                </option>
              ))}
            </select>
          </label>
          {loja.alunos.find((a) => a.id === alunoId) && (
            <DoAluno
              loja={loja}
              aluno={loja.alunos.find((a) => a.id === alunoId)}
            />
          )}
        </>
      )}
    </>
  )
}

// barras horizontais simples (quantidade por grupo)
function Barras({ titulo, dados }) {
  const max = Math.max(1, ...dados.map(([, n]) => n))
  return (
    <section className="pn-caixa">
      <h2>{titulo}</h2>
      <div className="rl-barras">
        {dados.map(([k, n]) => (
          <div key={k} className="rl-barra">
            <span>{k}</span>
            <i style={{ '--w': (n / max) * 100 + '%' }} />
            <b>{n}</b>
          </div>
        ))}
      </div>
    </section>
  )
}

const conta = (lista, f) =>
  Object.entries(
    lista.reduce((o, x) => ((o[f(x)] = (o[f(x)] || 0) + 1), o), {}),
  ).sort((a, b) => b[1] - a[1])

function Empresa({ loja }) {
  const mes = mesAtual()
  const ativos = loja.alunos.filter((a) => a.ativo)
  const t = totais(loja.caixa, mes)
  const contratosAtivos = loja.contratos.filter((c) => c.status === 'ativo')
  const receitaPrevista = contratosAtivos.reduce((s, c) => s + +c.valor, 0)
  const dia = +new Date().getDate()
  const atrasados = contratosAtivos.filter(
    (c) => c.diaVenc < dia && !pagoNoMes(loja, c.alunoId),
  )
  const treinos30 = ativos.reduce(
    (s, a) => s + a.registros.filter((r) => diasDesde(r.data) < 30).length,
    0,
  )
  const vencendo = ativos.filter((a) => {
    const d = -diasDesde(a.vence)
    return d >= 0 && d <= loja.config.avisoVencimentoDias
  })
  const pedidos = loja.pedidos
  const convertidos = pedidos.filter((p) => p.status === 'aluno').length
  const ticket = contratosAtivos.length
    ? receitaPrevista / contratosAtivos.length
    : 0
  return (
    <>
      <div className="pn-kpis">
        <div>
          <small>Alunos ativos</small>
          <b>{ativos.length}</b>
        </div>
        <div>
          <small>Receita de {nomeMes(mes)}</small>
          <b className="bom">{reais(t.ent)}</b>
        </div>
        <div>
          <small>Despesas de {nomeMes(mes)}</small>
          <b className="ruim">{reais(t.sai)}</b>
        </div>
        <div>
          <small>Lucro do mês</small>
          <b className={t.saldo >= 0 ? 'bom' : 'ruim'}>{reais(t.saldo)}</b>
        </div>
        <div>
          <small>Receita prevista (contratos)</small>
          <b>{reais(receitaPrevista)}</b>
        </div>
        <div>
          <small>Ticket médio</small>
          <b>{reais(ticket)}</b>
        </div>
        <div>
          <small>Mensalidades atrasadas</small>
          <b className={atrasados.length ? 'ruim' : ''}>{atrasados.length}</b>
        </div>
        <div>
          <small>Treinos feitos (30 dias)</small>
          <b>{treinos30}</b>
        </div>
        <div>
          <small>
            Planos vencendo ({loja.config.avisoVencimentoDias} dias)
          </small>
          <b>{vencendo.length}</b>
        </div>
        <div>
          <small>Pedidos do site → alunos</small>
          <b>
            {convertidos}/{pedidos.length}
          </b>
        </div>
      </div>
      <section className="pn-caixa">
        <GraficoMeses caixa={loja.caixa} />
      </section>
      <div className="pn-duas">
        <Barras
          titulo="Alunos por objetivo"
          dados={conta(ativos, (a) => a.objetivo)}
        />
        <Barras
          titulo="Alunos por modalidade"
          dados={conta(ativos, (a) => a.modalidade)}
        />
      </div>
      <div className="pn-duas">
        <Barras
          titulo="Receita por serviço (contratos ativos)"
          dados={Object.entries(
            contratosAtivos.reduce(
              (o, c) => ((o[c.servico] = (o[c.servico] || 0) + 1), o),
              {},
            ),
          )}
        />
        <Barras
          titulo="Despesas do mês por categoria"
          dados={conta(
            t.doMes.filter((c) => c.tipo === 'saida'),
            (c) => c.categoria,
          )}
        />
      </div>
      {atrasados.length > 0 && (
        <section className="pn-caixa">
          <h2>Mensalidades atrasadas</h2>
          {atrasados.map((c) => (
            <div key={c.id} className="pn-linha">
              <span className="pn-link">
                {loja.alunos.find((a) => a.id === c.alunoId)?.nome}
              </span>
              <span>
                {c.servico} · {reais(c.valor)} · venceu dia {c.diaVenc}
              </span>
            </div>
          ))}
        </section>
      )}
    </>
  )
}

function DoAluno({ loja, aluno }) {
  const regs = aluno.registros
  const r30 = regs.filter((r) => diasDesde(r.data) < 30).length
  const semanas = Math.max(
    1,
    Math.min(12, Math.ceil(diasDesde(regs[0]?.data) / 7) || 1),
  )
  const porSemana =
    regs.filter((r) => diasDesde(r.data) < semanas * 7).length / semanas
  const pagos = loja.caixa
    .filter((c) => c.alunoId === aluno.id && c.tipo === 'entrada')
    .sort((a, b) => b.data.localeCompare(a.data))
  const contrato = loja.contratos.find(
    (c) => c.alunoId === aluno.id && c.status === 'ativo',
  )
  const metas = aluno.estrategias
  const feitas = metas.filter((x) => x.feito).length
  return (
    <>
      <div className="pn-kpis">
        <div>
          <small>Treinos (30 dias)</small>
          <b>{r30}</b>
        </div>
        <div>
          <small>Média por semana</small>
          <b>{porSemana.toFixed(1).replace('.', ',')}</b>
        </div>
        <div>
          <small>Último treino</small>
          <b>
            {regs.length ? dataBR(regs[regs.length - 1].data).slice(0, 5) : '-'}
          </b>
        </div>
        <div>
          <small>Metas cumpridas</small>
          <b>
            {feitas}/{metas.length}
          </b>
        </div>
        <div>
          <small>Total pago</small>
          <b>{reais(pagos.reduce((s, c) => s + +c.valor, 0))}</b>
        </div>
        <div>
          <small>Contrato</small>
          <b className="rl-pequeno">
            {contrato
              ? `${contrato.servico} até ${dataBR(contrato.fim)}`
              : 'sem contrato ativo'}
          </b>
        </div>
      </div>
      <section className="pn-caixa">
        <h2>Corpo e evolução</h2>
        <ResumoCorpo aluno={aluno} />
        <Evolucao aluno={aluno} />
      </section>
      <section className="pn-caixa">
        <h2>Pagamentos</h2>
        {pagos.length ? (
          pagos.map((c) => (
            <div key={c.id} className="pn-linha">
              <span>{dataBR(c.data)}</span>
              <span>
                {c.categoria} · {c.forma}
              </span>
              <b className="bom">{reais(c.valor)}</b>
            </div>
          ))
        ) : (
          <p className="pn-vazio">Nenhum pagamento lançado no caixa.</p>
        )}
      </section>
    </>
  )
}
