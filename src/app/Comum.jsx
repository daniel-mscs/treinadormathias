import { useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { dataBR, faixaImc, hoje, imc, mudaAluno, ultimaMedida } from './dados'

// Peças usadas no painel do personal e na área do aluno

// Gráfico de linha do peso (SVG simples, sem biblioteca)
export function GraficoPeso({ medidas }) {
  const pts = medidas.filter((m) => m.peso)
  if (pts.length < 2)
    return (
      <p className="pn-vazio">Registre pelo menos 2 pesos pra ver o gráfico.</p>
    )
  const W = 560
  const H = 180
  const P = { t: 16, r: 16, b: 28, l: 40 }
  const ps = pts.map((m) => +m.peso)
  let min = Math.min(...ps)
  let max = Math.max(...ps)
  if (max - min < 2) {
    min -= 1
    max += 1
  }
  const x = (i) => P.l + (i / (pts.length - 1)) * (W - P.l - P.r)
  const y = (v) => P.t + (1 - (v - min) / (max - min)) * (H - P.t - P.b)
  const linha = pts.map((m, i) => `${x(i)},${y(+m.peso)}`).join(' ')
  const area = `${P.l},${H - P.b} ${linha} ${x(pts.length - 1)},${H - P.b}`
  const dif = ps[ps.length - 1] - ps[0]
  return (
    <figure className="pn-grafico">
      <figcaption>
        Peso: <b>{ps[ps.length - 1].toFixed(1)} kg</b>{' '}
        <span className={dif >= 0 ? 'sobe' : 'desce'}>
          {dif >= 0 ? '+' : ''}
          {dif.toFixed(1)} kg desde {dataBR(pts[0].data)}
        </span>
      </figcaption>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={`Peso de ${ps[0]} a ${ps[ps.length - 1]} kg`}
      >
        <defs>
          <linearGradient id="pn-g" x1="0" x2="0" y1="0" y2="1">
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
              {v.toFixed(1)}
            </text>
          </g>
        ))}
        <polygon points={area} fill="url(#pn-g)" />
        <polyline points={linha} className="pn-grafico__linha" />
        {pts.map((m, i) => (
          <g key={i}>
            <circle
              cx={x(i)}
              cy={y(+m.peso)}
              r="4"
              className="pn-grafico__ponto"
            >
              <title>
                {dataBR(m.data)}: {m.peso} kg
              </title>
            </circle>
            {(i === 0 || i === pts.length - 1 || pts.length <= 6) && (
              <text x={x(i)} y={H - 8} textAnchor="middle">
                {dataBR(m.data).slice(0, 5)}
              </text>
            )}
          </g>
        ))}
      </svg>
    </figure>
  )
}

// Resumo do corpo: peso atual, altura, IMC
export function ResumoCorpo({ aluno }) {
  // último valor preenchido de cada medida (o aluno pode registrar só o peso)
  const ult = (k) => [...aluno.medidas].reverse().find((m) => m[k])?.[k]
  const u = {
    peso: ult('peso'),
    cintura: ult('cintura'),
    gordura: ult('gordura'),
  }
  const v = imc(u.peso, aluno.altura)
  return (
    <div className="pn-numeros">
      <div>
        <small>Peso atual</small>
        <b>{u.peso ? `${u.peso} kg` : '-'}</b>
      </div>
      <div>
        <small>Altura</small>
        <b>{aluno.altura ? `${aluno.altura} cm` : '-'}</b>
      </div>
      <div>
        <small>IMC</small>
        <b>{v ? v.toFixed(1) : '-'}</b>
        {v > 0 && <em>{faixaImc(v)}</em>}
      </div>
      <div>
        <small>Cintura</small>
        <b>{u.cintura ? `${u.cintura} cm` : '-'}</b>
      </div>
      <div>
        <small>Gordura</small>
        <b>{u.gordura ? `${u.gordura}%` : '-'}</b>
      </div>
    </div>
  )
}

// Formulário pra registrar peso, altura e medidas (aluno e personal usam)
export function NovaMedida({ aluno }) {
  const u = ultimaMedida(aluno)
  const [f, setF] = useState({
    data: hoje(),
    peso: '',
    altura: aluno.altura || '',
    cintura: '',
    gordura: '',
  })
  const [ok, setOk] = useState(false)
  const set = (k) => (e) => {
    setOk(false)
    setF((x) => ({ ...x, [k]: e.target.value }))
  }
  const num = (v) => (v === '' ? '' : +String(v).replace(',', '.'))
  function salva(e) {
    e.preventDefault()
    mudaAluno(aluno.id, (a) => {
      if (f.altura) a.altura = num(f.altura)
      const m = {
        data: f.data,
        peso: num(f.peso),
        cintura: num(f.cintura),
        gordura: num(f.gordura),
      }
      const i = a.medidas.findIndex((x) => x.data === f.data)
      if (i >= 0)
        a.medidas[i] = {
          ...a.medidas[i],
          ...Object.fromEntries(Object.entries(m).filter(([, v]) => v !== '')),
        }
      else a.medidas.push(m)
      a.medidas.sort((x, y) => x.data.localeCompare(y.data))
    })
    setF((x) => ({ ...x, peso: '', cintura: '', gordura: '' }))
    setOk(true)
  }
  return (
    <form className="pn-form pn-form--linha" onSubmit={salva}>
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
        Peso (kg)
        <input
          inputMode="decimal"
          value={f.peso}
          onChange={set('peso')}
          placeholder={u?.peso ? String(u.peso) : '70,5'}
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
      <label>
        Cintura (cm)
        <input
          inputMode="decimal"
          value={f.cintura}
          onChange={set('cintura')}
          placeholder={u?.cintura ? String(u.cintura) : 'opcional'}
        />
      </label>
      <label>
        Gordura (%)
        <input
          inputMode="decimal"
          value={f.gordura}
          onChange={set('gordura')}
          placeholder={u?.gordura ? String(u.gordura) : 'opcional'}
        />
      </label>
      <button className="pn-bt" type="submit">
        <Plus size={16} /> Registrar
      </button>
      {ok && <span className="pn-ok">Registrado!</span>}
    </form>
  )
}

export function HistoricoMedidas({ aluno, apaga }) {
  if (!aluno.medidas.length)
    return <p className="pn-vazio">Nenhuma medida ainda.</p>
  return (
    <div className="pn-tabela-rola">
      <table className="pn-tabela">
        <thead>
          <tr>
            <th>Data</th>
            <th>Peso</th>
            <th>IMC</th>
            <th>Cintura</th>
            <th>Gordura</th>
            {apaga && <th aria-label="Ações" />}
          </tr>
        </thead>
        <tbody>
          {[...aluno.medidas].reverse().map((m) => (
            <tr key={m.data}>
              <td>{dataBR(m.data)}</td>
              <td>{m.peso ? `${m.peso} kg` : '-'}</td>
              <td>
                {imc(m.peso, aluno.altura)
                  ? imc(m.peso, aluno.altura).toFixed(1)
                  : '-'}
              </td>
              <td>{m.cintura ? `${m.cintura} cm` : '-'}</td>
              <td>{m.gordura ? `${m.gordura}%` : '-'}</td>
              {apaga && (
                <td>
                  <button
                    className="pn-icone"
                    aria-label="Apagar medida"
                    onClick={() =>
                      mudaAluno(
                        aluno.id,
                        (a) =>
                          (a.medidas = a.medidas.filter(
                            (x) => x.data !== m.data,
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
  )
}
