import { useState } from 'react'
import { EyeOff, Globe, ShieldAlert, ShieldCheck } from 'lucide-react'
import { dataBR, mudaAluno } from './dados'
import { Comparador, parDoAluno, sugereLegenda } from './AntesDepois'

// Meu portfólio: tudo que os alunos enviaram fica guardado aqui. Cada aluno
// com 2 fotos ou mais vira um antes e depois; o Mathias escolhe quais
// aparecem no site (só os autorizados pelo aluno podem ir pro site).
export default function Portfolio({ loja, abre }) {
  const [filtro, setFiltro] = useState('todos')
  const comFotos = loja.alunos.filter((a) => (a.fotos || []).length)
  const lista = comFotos.filter((a) =>
    filtro === 'site'
      ? a.autorizaFotos && a.ad?.publicar
      : filtro === 'autorizados'
        ? a.autorizaFotos
        : true,
  )
  const total = comFotos.reduce((s, a) => s + a.fotos.length, 0)
  const noSite = comFotos.filter(
    (a) => a.autorizaFotos && a.ad?.publicar,
  ).length
  return (
    <>
      <div className="pn-cab">
        <div>
          <h1 className="pn-tit">Meu portfólio</h1>
          <p className="pn-sub">
            {total} fotos de {comFotos.length} alunos · {noSite} no site
          </p>
        </div>
      </div>
      <div className="pn-chips">
        {[
          ['todos', 'Todos'],
          ['autorizados', 'Autorizados'],
          ['site', 'No site'],
        ].map(([k, t]) => (
          <button
            key={k}
            className={`pn-chip ${filtro === k ? 'on' : ''}`}
            onClick={() => setFiltro(k)}
          >
            {t}
          </button>
        ))}
      </div>
      {!lista.length && (
        <p className="pn-vazio">
          Nada aqui ainda. As fotos que os alunos enviam pela área deles
          aparecem nesta aba.
        </p>
      )}
      <div className="pf-grade">
        {lista.map((a) => {
          const par = parDoAluno(a)
          const ad = a.ad || {}
          const grava = (k, v) =>
            mudaAluno(a.id, (x) => (x.ad = { ...(x.ad || {}), [k]: v }))
          return (
            <article key={a.id} className="pn-caixa pf">
              <div className="pf__topo">
                <button className="pn-link" onClick={() => abre(a.id)}>
                  {a.nome}
                </button>
                <span className={`pf__aut ${a.autorizaFotos ? 'ok' : ''}`}>
                  {a.autorizaFotos ? (
                    <ShieldCheck size={14} />
                  ) : (
                    <ShieldAlert size={14} />
                  )}
                  {a.autorizaFotos ? 'autorizou' : 'não autorizou'}
                </span>
              </div>
              {par ? (
                <Comparador
                  antes={<img src={par.antes.img} alt="" draggable="false" />}
                  depois={<img src={par.depois.img} alt="" draggable="false" />}
                  semRosto={ad.semRosto}
                />
              ) : (
                <img
                  className="pf__uma"
                  src={a.fotos[0].img}
                  alt={`Foto de ${a.nome}`}
                />
              )}
              <small className="pf__leg">
                {par
                  ? ad.legenda ||
                    sugereLegenda(a, par.antes.data, par.depois.data)
                  : `1 foto · ${dataBR(a.fotos[0].data)}`}
              </small>
              <div className="pf__fotos">
                {a.fotos.map((f) => (
                  <img
                    key={f.id}
                    src={f.img}
                    alt={`Foto de ${dataBR(f.data)}`}
                    title={dataBR(f.data)}
                  />
                ))}
              </div>
              {par && (
                <div className="pf__bts">
                  <label className="ad-opcao">
                    <input
                      type="checkbox"
                      checked={!!ad.semRosto}
                      onChange={(e) => grava('semRosto', e.target.checked)}
                    />
                    <EyeOff size={15} /> Esconder rosto
                  </label>
                  <label className="ad-opcao">
                    <input
                      type="checkbox"
                      disabled={!a.autorizaFotos}
                      checked={!!(a.autorizaFotos && ad.publicar)}
                      onChange={(e) => grava('publicar', e.target.checked)}
                    />
                    <Globe size={15} /> Mostrar no site
                  </label>
                </div>
              )}
            </article>
          )
        })}
      </div>
    </>
  )
}
