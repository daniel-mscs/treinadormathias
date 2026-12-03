import { useState } from 'react'
import {
  ArrowDown,
  ArrowUp,
  ChevronDown,
  Minus,
  Plus,
  Trash2,
} from 'lucide-react'
import { dataBR, faixaImc, hoje, imc, mudaAluno } from './dados'
import { useConfirma } from './Confirma'

// Peças de medidas usadas no painel do personal e na área do aluno.

// Todas as medidas que dá pra registrar. "bom" diz pra que lado é melhora:
// desce (gordura, cintura...), sobe (braço, coxa...) ou objetivo (peso:
// depende se o aluno quer emagrecer ou ganhar massa).
export const MEDIDAS = [
  { k: 'peso', nome: 'Peso', un: 'kg', bom: 'objetivo' },
  { k: 'gordura', nome: 'Gordura', un: '%', bom: 'desce' },
  { k: 'cintura', nome: 'Cintura', un: 'cm', bom: 'desce' },
  { k: 'abdomen', nome: 'Abdômen', un: 'cm', bom: 'desce' },
  { k: 'quadril', nome: 'Quadril', un: 'cm', bom: 'neutro' },
  { k: 'peito', nome: 'Peito', un: 'cm', bom: 'sobe' },
  { k: 'ombros', nome: 'Ombros', un: 'cm', bom: 'sobe' },
  { k: 'bracoD', nome: 'Braço dir.', un: 'cm', bom: 'sobe' },
  { k: 'bracoE', nome: 'Braço esq.', un: 'cm', bom: 'sobe' },
  { k: 'coxaD', nome: 'Coxa dir.', un: 'cm', bom: 'sobe' },
  { k: 'coxaE', nome: 'Coxa esq.', un: 'cm', bom: 'sobe' },
  { k: 'panturrilha', nome: 'Panturrilha', un: 'cm', bom: 'sobe' },
]
const PRINCIPAIS = ['peso', 'gordura', 'cintura']
const fmt = (v) => String(+(+v).toFixed(1)).replace('.', ',')
const tem = (x, k) => x[k] !== '' && x[k] != null

// pra que lado é bom: 1 = subir, -1 = descer, 0 = tanto faz
function direcaoBoa(m, aluno) {
  if (m.bom === 'sobe') return 1
  if (m.bom === 'desce') return -1
  if (m.bom === 'objetivo') {
    if (aluno.objetivo === 'Emagrecimento') return -1
    if (aluno.objetivo === 'Hipertrofia' || aluno.objetivo === 'Força') return 1
  }
  return 0
}

// seta de variação: verde se foi pro lado bom, vermelho se foi pro outro
export function Variacao({ dif, m, aluno, un = true }) {
  if (dif === null || dif === undefined || Number.isNaN(dif)) return null
  if (Math.abs(dif) < 0.05)
    return (
      <span className="pn-var pn-var--igual">
        <Minus size={12} /> igual
      </span>
    )
  const boa = direcaoBoa(m, aluno)
  const cls =
    boa === 0 ? '' : Math.sign(dif) === boa ? 'pn-var--bom' : 'pn-var--ruim'
  return (
    <span className={`pn-var ${cls}`}>
      {dif > 0 ? <ArrowUp size={12} /> : <ArrowDown size={12} />}
      {dif > 0 ? '+' : '−'}
      {fmt(Math.abs(dif))}
      {un ? ' ' + m.un : ''}
    </span>
  )
}

// Gráfico de linha de uma medida (SVG simples, sem biblioteca)
export function Grafico({ medidas, m }) {
  const pts = medidas.filter((x) => tem(x, m.k))
  if (pts.length < 2)
    return (
      <p className="pn-vazio">
        Registre {m.nome.toLowerCase()} pelo menos 2 vezes pra ver o gráfico.
      </p>
    )
  const W = 560
  const H = 190
  const P = { t: 18, r: 16, b: 28, l: 44 }
  const vs = pts.map((x) => +x[m.k])
  let min = Math.min(...vs)
  let max = Math.max(...vs)
  if (max - min < 2) {
    min -= 1
    max += 1
  }
  const x = (i) => P.l + (i / (pts.length - 1)) * (W - P.l - P.r)
  const y = (v) => P.t + (1 - (v - min) / (max - min)) * (H - P.t - P.b)
  const linha = pts.map((p, i) => `${x(i)},${y(+p[m.k])}`).join(' ')
  const area = `${P.l},${H - P.b} ${linha} ${x(pts.length - 1)},${H - P.b}`
  return (
    <svg
      className="pn-grafico__svg"
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`${m.nome} de ${fmt(vs[0])} a ${fmt(vs[vs.length - 1])} ${m.un}`}
    >
      <defs>
        <linearGradient id={'pn-g-' + m.k} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="var(--pn-cor)" stopOpacity="0.28" />
          <stop offset="1" stopColor="var(--pn-cor)" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[min, (min + max) / 2, max].map((v) => (
        <g key={v}>
          <line
            x1={P.l}
            x2={W - P.r}
            y1={y(v)}
            y2={y(v)}
            className="pn-grafico__grade"
          />
          <text x={P.l - 8} y={y(v) + 4} textAnchor="end">
            {fmt(v)}
          </text>
        </g>
      ))}
      <polygon points={area} fill={`url(#pn-g-${m.k})`} />
      <polyline points={linha} className="pn-grafico__linha" />
      {pts.map((p, i) => (
        <g key={i}>
          <circle cx={x(i)} cy={y(+p[m.k])} r="4" className="pn-grafico__ponto">
            <title>
              {dataBR(p.data)}: {fmt(p[m.k])} {m.un}
            </title>
          </circle>
          {(i === 0 || i === pts.length - 1 || pts.length <= 6) && (
            <text x={x(i)} y={H - 8} textAnchor="middle">
              {dataBR(p.data).slice(0, 5)}
            </text>
          )}
        </g>
      ))}
    </svg>
  )
}

// último valor preenchido de uma medida
export const ultimo = (aluno, k) =>
  [...aluno.medidas].reverse().find((x) => tem(x, k))?.[k]

// Resumo do corpo: peso atual, altura, IMC, cintura e gordura
export function ResumoCorpo({ aluno }) {
  const u = {
    peso: ultimo(aluno, 'peso'),
    cintura: ultimo(aluno, 'cintura'),
    gordura: ultimo(aluno, 'gordura'),
  }
  const v = imc(u.peso, aluno.altura)
  return (
    <div className="pn-numeros">
      <div>
        <small>Peso atual</small>
        <b>{u.peso ? `${fmt(u.peso)} kg` : '-'}</b>
      </div>
      <div>
        <small>Altura</small>
        <b>{aluno.altura ? `${aluno.altura} cm` : '-'}</b>
      </div>
      <div>
        <small>IMC</small>
        <b>{v ? fmt(v) : '-'}</b>
        {v > 0 && <em>{faixaImc(v)}</em>}
      </div>
      <div>
        <small>Cintura</small>
        <b>{u.cintura ? `${fmt(u.cintura)} cm` : '-'}</b>
      </div>
      <div>
        <small>Gordura</small>
        <b>{u.gordura ? `${fmt(u.gordura)}%` : '-'}</b>
      </div>
    </div>
  )
}

// Formulário pra registrar peso, altura e medidas (aluno e personal usam)
export function NovaMedida({ aluno }) {
  const vazio = Object.fromEntries(MEDIDAS.map((m) => [m.k, '']))
  const [f, setF] = useState({
    data: hoje(),
    altura: aluno.altura || '',
    ...vazio,
  })
  const [todas, setTodas] = useState(false)
  const [ok, setOk] = useState(false)
  const set = (k) => (e) => {
    setOk(false)
    setF((x) => ({ ...x, [k]: e.target.value }))
  }
  const num = (v) => (v === '' ? '' : +String(v).replace(',', '.'))
  const algum = MEDIDAS.some((m) => f[m.k] !== '')
  function salva(e) {
    e.preventDefault()
    if (!algum && !f.altura) return
    mudaAluno(aluno.id, (a) => {
      if (f.altura) a.altura = num(f.altura)
      if (!algum) return
      const novo = { data: f.data }
      MEDIDAS.forEach((m) => f[m.k] !== '' && (novo[m.k] = num(f[m.k])))
      const i = a.medidas.findIndex((x) => x.data === f.data)
      if (i >= 0) a.medidas[i] = { ...a.medidas[i], ...novo }
      else a.medidas.push(novo)
      a.medidas.sort((x, y) => x.data.localeCompare(y.data))
    })
    setF((x) => ({ ...x, ...vazio }))
    setOk(true)
  }
  const campos = MEDIDAS.filter((m) => todas || PRINCIPAIS.includes(m.k))
  return (
    <form className="pn-form pn-medform" onSubmit={salva}>
      <div className="pn-medform__grade">
        <label>
          Data
          <input
            type="date"
            value={f.data}
            max={hoje()}
            onChange={set('data')}
            required
          />
        </label>
        <label>
          Altura (cm)
          <input
            inputMode="numeric"
            value={f.altura}
            onChange={set('altura')}
            placeholder="170"
          />
        </label>
        {campos.map((m) => {
          const u = ultimo(aluno, m.k)
          return (
            <label key={m.k}>
              {m.nome} ({m.un})
              <input
                inputMode="decimal"
                value={f[m.k]}
                onChange={set(m.k)}
                placeholder={u ? fmt(u) : m.k === 'peso' ? '70,5' : 'opcional'}
              />
            </label>
          )
        })}
      </div>
      <div className="pn-medform__pe">
        <button
          type="button"
          className="pn-bt pn-bt--linha"
          onClick={() => setTodas((v) => !v)}
        >
          <ChevronDown size={16} className={todas ? 'gira' : ''} />
          {todas ? 'Menos medidas' : 'Todas as medidas'}
        </button>
        <button className="pn-bt" type="submit">
          <Plus size={16} /> Registrar
        </button>
        {ok && <span className="pn-ok">Registrado!</span>}
      </div>
    </form>
  )
}

// Evolução completa: cartões com o valor atual e quanto mudou desde o
// começo, gráfico da medida escolhida e tabela com a variação de cada
// registro em relação ao anterior.
export function Evolucao({ aluno, apaga }) {
  const confirma = useConfirma()
  const [sel, setSel] = useState('peso')
  const usadas = MEDIDAS.filter((m) => aluno.medidas.some((x) => tem(x, m.k)))
  const m = usadas.find((x) => x.k === sel) || usadas[0]
  if (!aluno.medidas.length)
    return <p className="pn-vazio">Nenhuma medida ainda.</p>

  const cartoes = usadas.map((mm) => {
    const pts = aluno.medidas.filter((x) => tem(x, mm.k))
    const ini = +pts[0][mm.k]
    const fim = +pts[pts.length - 1][mm.k]
    return { mm, fim, dif: pts.length > 1 ? fim - ini : null }
  })
  const linhas = [...aluno.medidas].reverse()
  const anterior = (i, k) => linhas.slice(i + 1).find((x) => tem(x, k))?.[k]

  return (
    <div className="pn-evol">
      <div className="pn-evol__cartoes">
        {cartoes.map(({ mm, fim, dif }) => (
          <button
            key={mm.k}
            className={`pn-evol__cartao ${m?.k === mm.k ? 'on' : ''}`}
            onClick={() => setSel(mm.k)}
          >
            <small>{mm.nome}</small>
            <b>
              {fmt(fim)}
              <i>{mm.un}</i>
            </b>
            <Variacao dif={dif} m={mm} aluno={aluno} un={false} />
          </button>
        ))}
      </div>
      {m && (
        <figure className="pn-grafico">
          <figcaption>
            {m.nome} · desde{' '}
            {dataBR(aluno.medidas.find((x) => tem(x, m.k))?.data)}
          </figcaption>
          <Grafico medidas={aluno.medidas} m={m} />
        </figure>
      )}
      <div className="pn-tabela-rola">
        <table className="pn-tabela">
          <thead>
            <tr>
              <th>Data</th>
              <th>IMC</th>
              {usadas.map((mm) => (
                <th key={mm.k}>{mm.nome}</th>
              ))}
              {apaga && <th aria-label="Ações" />}
            </tr>
          </thead>
          <tbody>
            {linhas.map((x, i) => (
              <tr key={x.data}>
                <td>{dataBR(x.data)}</td>
                <td>
                  {imc(x.peso, aluno.altura)
                    ? fmt(imc(x.peso, aluno.altura))
                    : '-'}
                </td>
                {usadas.map((mm) => {
                  const ant = anterior(i, mm.k)
                  return (
                    <td key={mm.k}>
                      {tem(x, mm.k) ? (
                        <span className="pn-celula">
                          {fmt(x[mm.k])}
                          {ant != null && (
                            <Variacao
                              dif={x[mm.k] - ant}
                              m={mm}
                              aluno={aluno}
                              un={false}
                            />
                          )}
                        </span>
                      ) : (
                        '-'
                      )}
                    </td>
                  )
                })}
                {apaga && (
                  <td>
                    <button
                      className="pn-icone"
                      aria-label="Apagar registro"
                      onClick={async () =>
                        (await confirma({
                          titulo: `Apagar o registro de ${dataBR(x.data)}?`,
                          texto:
                            'Todas as medidas desse dia saem do histórico.',
                          sim: 'Apagar',
                        })) &&
                        mudaAluno(
                          aluno.id,
                          (a) =>
                            (a.medidas = a.medidas.filter(
                              (y) => y.data !== x.data,
                            )),
                        )
                      }
                    >
                      <Trash2 size={15} />
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
