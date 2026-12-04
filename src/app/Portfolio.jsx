import { useEffect, useState } from 'react'
import {
  Camera,
  EyeOff,
  Globe,
  Plus,
  ShieldAlert,
  ShieldCheck,
  Trash2,
} from 'lucide-react'
import {
  dataBR,
  hoje,
  modoOnline,
  muda,
  mudaAluno,
  objetivosDe,
  uid,
} from './dados'
import {
  AjusteCorte,
  Comparador,
  Foto,
  parDoAluno,
  reduzFoto,
  sugereLegenda,
} from './AntesDepois'
import { apagaArquivo, enviaArquivo } from './banco'
import { pergunta } from './Confirma'
import Escolhe from './Escolhe'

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
      <Proprios loja={loja} />
      <h2 className="pf-tit">Dos alunos do app</h2>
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
                  antes={<Foto f={par.antes} />}
                  depois={<Foto f={par.depois} />}
                  semRosto={ad.semRosto}
                  corteAntes={ad.corteAntes}
                  corteDepois={ad.corteDepois}
                />
              ) : (
                <span className="pf__uma">
                  <Foto f={a.fotos[0]} alt={`Foto de ${a.nome}`} />
                </span>
              )}
              <small className="pf__leg">
                {par
                  ? ad.legenda ||
                    sugereLegenda(a, par.antes.data, par.depois.data)
                  : `1 foto · ${dataBR(a.fotos[0].data)}`}
              </small>
              <div className="pf__fotos">
                {a.fotos.map((f) => (
                  <span key={f.id} title={dataBR(f.data)}>
                    <Foto f={f} alt={`Foto de ${dataBR(f.data)}`} />
                  </span>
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
                  {ad.semRosto && (
                    <AjusteCorte
                      antes={ad.corteAntes}
                      depois={ad.corteDepois}
                      muda={grava}
                    />
                  )}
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

// ---------- antes e depois que o Mathias adiciona (fora do app) ----------
async function preparaFoto(arquivo, data) {
  const img = await reduzFoto(arquivo)
  if (!modoOnline) return { img, data }
  const blob = await (await fetch(img)).blob()
  const r = await enviaArquivo(blob, data)
  return { chave: r.chave, data }
}

// prévia do corte com as fotos escolhidas (antes de enviar)
function PreviaCorte({ f, setF }) {
  const [urls, setUrls] = useState(null)
  useEffect(() => {
    const u = [URL.createObjectURL(f.antes), URL.createObjectURL(f.depois)]
    setUrls(u)
    return () => u.forEach((x) => URL.revokeObjectURL(x))
  }, [f.antes, f.depois])
  if (!urls) return null
  return (
    <div className="pf-previa">
      <Comparador
        antes={<img src={urls[0]} alt="" draggable="false" />}
        depois={<img src={urls[1]} alt="" draggable="false" />}
        semRosto
        corteAntes={f.corteAntes}
        corteDepois={f.corteDepois}
      />
      <AjusteCorte
        antes={f.corteAntes}
        depois={f.corteDepois}
        muda={(k, v) => setF((x) => ({ ...x, [k]: v }))}
      />
    </div>
  )
}

function NovoProprio({ loja, fecha }) {
  const [f, setF] = useState({
    antes: null,
    depois: null,
    dataAntes: '',
    dataDepois: hoje(),
    objetivo: objetivosDe(loja.config)[0],
    legenda: '',
    semRosto: false,
    corteAntes: 100,
    corteDepois: 100,
    autorizado: false,
  })
  const [indo, setIndo] = useState(false)
  const [erro, setErro] = useState('')
  const set = (k) => (e) =>
    setF((x) => ({
      ...x,
      [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value,
    }))
  async function salva(e) {
    e.preventDefault()
    if (!f.antes || !f.depois)
      return setErro('Escolha a foto de antes e a de depois.')
    setIndo(true)
    setErro('')
    try {
      const antes = await preparaFoto(f.antes, f.dataAntes || f.dataDepois)
      const depois = await preparaFoto(f.depois, f.dataDepois)
      muda((s) => {
        s.portfolio = [
          {
            id: uid(),
            antes,
            depois,
            objetivo: f.objetivo,
            legenda: f.legenda.trim(),
            semRosto: f.semRosto,
            corteAntes: f.corteAntes,
            corteDepois: f.corteDepois,
            autorizado: f.autorizado,
            publicar: false,
          },
          ...(s.portfolio || []),
        ]
      })
      fecha()
    } catch (er) {
      setErro(er.message || 'Não deu pra salvar.')
      setIndo(false)
    }
  }
  return (
    <form className="pn-caixa pn-form pf-novo" onSubmit={salva}>
      <h2>Novo antes e depois</h2>
      <div className="pf-novo__fotos">
        {[
          ['antes', 'dataAntes', 'Foto de antes'],
          ['depois', 'dataDepois', 'Foto de depois'],
        ].map(([k, d, t]) => (
          <div key={k} className="pf-novo__foto">
            <label className="pf-novo__escolhe">
              {f[k] ? (
                <img src={URL.createObjectURL(f[k])} alt="" />
              ) : (
                <span>
                  <Camera size={22} />
                  {t}
                </span>
              )}
              <input
                type="file"
                accept="image/*"
                hidden
                onChange={(e) => {
                  const a = e.target.files?.[0]
                  if (a) setF((x) => ({ ...x, [k]: a }))
                }}
              />
            </label>
            <label>
              Data
              <input type="date" value={f[d]} max={hoje()} onChange={set(d)} />
            </label>
          </div>
        ))}
      </div>
      <div className="pn-form pn-form--linha">
        <Escolhe
          rotulo="Objetivo"
          valor={f.objetivo}
          opcoes={objetivosDe(loja.config)}
          muda={(v) => setF((x) => ({ ...x, objetivo: v }))}
          salvaNova={(t) =>
            muda((s) => {
              s.config.objetivos = [...(s.config.objetivos || []), t]
            })
          }
        />
        <label className="pn-cresce">
          Legenda (opcional)
          <input
            value={f.legenda}
            onChange={set('legenda')}
            placeholder="Ex.: −8 kg em 4 meses"
          />
        </label>
      </div>
      <label className="ad-opcao">
        <input
          type="checkbox"
          checked={f.semRosto}
          onChange={set('semRosto')}
        />
        <EyeOff size={15} /> Esconder o rosto
      </label>
      {f.semRosto && f.antes && f.depois && <PreviaCorte f={f} setF={setF} />}
      <label className="ad-opcao">
        <input
          type="checkbox"
          checked={f.autorizado}
          onChange={set('autorizado')}
        />
        <ShieldCheck size={15} /> Tenho autorização por escrito da pessoa pra
        mostrar essas fotos no site
      </label>
      {erro && <span className="pt-erro">{erro}</span>}
      <div className="pn-chips">
        <button className="pn-bt" type="submit" disabled={indo}>
          <Plus size={16} /> {indo ? 'Enviando...' : 'Salvar'}
        </button>
        <button type="button" className="pn-bt pn-bt--linha" onClick={fecha}>
          Cancelar
        </button>
      </div>
    </form>
  )
}

function Proprios({ loja }) {
  const [novo, setNovo] = useState(false)
  const lista = loja.portfolio || []
  const grava = (id, fn) =>
    muda((s) => {
      const x = s.portfolio.find((y) => y.id === id)
      if (x) fn(x)
    })
  return (
    <>
      <div className="pn-cab pf-cab">
        <h2 className="pf-tit">Adicionados por você</h2>
        {!novo && (
          <button className="pn-bt" onClick={() => setNovo(true)}>
            <Plus size={16} /> Novo antes e depois
          </button>
        )}
      </div>
      {novo && <NovoProprio loja={loja} fecha={() => setNovo(false)} />}
      {!lista.length && !novo && (
        <p className="pn-vazio">
          Adicione resultados de quem treinou com você antes do app (com a
          autorização da pessoa).
        </p>
      )}
      <div className="pf-grade">
        {lista.map((x) => (
          <article key={x.id} className="pn-caixa pf">
            <Comparador
              antes={<Foto f={x.antes} />}
              depois={<Foto f={x.depois} />}
              semRosto={x.semRosto}
              corteAntes={x.corteAntes}
              corteDepois={x.corteDepois}
            />
            <label className="pn-form">
              <input
                value={x.legenda}
                placeholder="Legenda (ex.: −8 kg em 4 meses)"
                onChange={(e) =>
                  grava(x.id, (y) => (y.legenda = e.target.value))
                }
              />
            </label>
            <small className="pf__leg">{x.objetivo}</small>
            <div className="pf__bts">
              <label className="ad-opcao">
                <input
                  type="checkbox"
                  checked={!!x.semRosto}
                  onChange={(e) =>
                    grava(x.id, (y) => (y.semRosto = e.target.checked))
                  }
                />
                <EyeOff size={15} /> Esconder rosto
              </label>
              {x.semRosto && (
                <AjusteCorte
                  antes={x.corteAntes}
                  depois={x.corteDepois}
                  muda={(k, v) => grava(x.id, (y) => (y[k] = v))}
                />
              )}
              <label className="ad-opcao">
                <input
                  type="checkbox"
                  checked={!!x.autorizado}
                  onChange={(e) =>
                    grava(x.id, (y) => {
                      y.autorizado = e.target.checked
                      if (!y.autorizado) y.publicar = false
                    })
                  }
                />
                <ShieldCheck size={15} /> Tenho autorização por escrito
              </label>
              <label className="ad-opcao">
                <input
                  type="checkbox"
                  disabled={!x.autorizado}
                  checked={!!(x.autorizado && x.publicar)}
                  onChange={(e) =>
                    grava(x.id, (y) => (y.publicar = e.target.checked))
                  }
                />
                <Globe size={15} /> Mostrar no site
              </label>
            </div>
            <button
              className="pn-bt pn-bt--linha pn-bt--perigo"
              onClick={async () => {
                if (
                  !(await pergunta({
                    titulo: 'Apagar este antes e depois?',
                    texto: 'As duas fotos saem do portfólio e do site.',
                    sim: 'Apagar',
                  }))
                )
                  return
                muda((s) => {
                  s.portfolio = s.portfolio.filter((y) => y.id !== x.id)
                })
                if (modoOnline) {
                  apagaArquivo(x.antes.chave)
                  apagaArquivo(x.depois.chave)
                }
              }}
            >
              <Trash2 size={15} /> Apagar
            </button>
          </article>
        ))}
      </div>
    </>
  )
}
