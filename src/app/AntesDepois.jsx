import { useEffect, useRef, useState } from 'react'
import {
  ArrowRight,
  Camera,
  ChevronLeft,
  ChevronRight,
  Check,
  EyeOff,
  Globe,
  ShieldCheck,
  Trash2,
} from 'lucide-react'
import { pergunta } from './Confirma'
import {
  codigoAtual,
  dataBR,
  erro as erroGeral,
  hoje,
  modoOnline,
  mudaAluno,
  uid,
  useLoja,
} from './dados'
import { apagaFoto, enviaFoto, srcFoto } from './banco'
import Pulsa from './Pulsa'

// Antes e depois "estratégico":
// - o aluno (ou o personal) registra fotos sempre no mesmo padrão (guia abaixo);
// - o aluno decide se autoriza o uso no site (sem nome);
// - o personal escolhe o par que melhor mostra o resultado, pode esconder o
//   rosto e ganha uma legenda com números reais das medidas do próprio aluno;
// - só vai pro site o que estiver autorizado E marcado pra publicar.
// Dados no aluno: fotos [{id, data, img, de}], ad {antes, depois, legenda,
// semRosto, publicar}, autorizaFotos (bool).

export const GUIA_FOTO = [
  'Mesmo lugar, mesma luz e mesma hora do dia',
  'Celular na altura do peito, a 2 metros',
  'De frente, braços soltos, postura natural',
  'Roupa parecida em todas as fotos',
  'Uma foto a cada 4 semanas, de preferência em jejum',
]

// reduz a foto pra caber no navegador (máx. 900 px, jpeg 80%)
export function reduzFoto(arquivo) {
  return new Promise((ok, erro) => {
    const url = URL.createObjectURL(arquivo)
    const img = new Image()
    img.onload = () => {
      const k = Math.min(1, 900 / Math.max(img.width, img.height))
      const c = document.createElement('canvas')
      c.width = Math.round(img.width * k)
      c.height = Math.round(img.height * k)
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height)
      URL.revokeObjectURL(url)
      ok(c.toDataURL('image/jpeg', 0.8))
    }
    img.onerror = () => {
      URL.revokeObjectURL(url)
      erro(new Error('Não deu pra abrir essa imagem.'))
    }
    img.src = url
  })
}

const semanas = (a, b) =>
  Math.max(
    1,
    Math.round((new Date(b + 'T12:00') - new Date(a + 'T12:00')) / (7 * 864e5)),
  )
const perto = (medidas, iso) =>
  medidas.reduce(
    (m, x) =>
      !m ||
      Math.abs(new Date(x.data) - new Date(iso)) <
        Math.abs(new Date(m.data) - new Date(iso))
        ? x
        : m,
    null,
  )
const num = (v) =>
  (v > 0 ? '+' : '−') +
  Math.abs(v).toFixed(1).replace('.0', '').replace('.', ',')

// legenda com os números reais do aluno entre as duas datas
export function sugereLegenda(aluno, dataA, dataB) {
  const ms = aluno.medidas || []
  if (!dataA || !dataB) return ''
  const partes = []
  const a = perto(ms, dataA)
  const b = perto(ms, dataB)
  if (a && b && a !== b) {
    if (a.peso && b.peso && Math.abs(b.peso - a.peso) >= 0.5)
      partes.push(`${num(b.peso - a.peso)} kg`)
    if (a.cintura && b.cintura && Math.abs(b.cintura - a.cintura) >= 0.5)
      partes.push(`${num(b.cintura - a.cintura)} cm de cintura`)
    if (a.gordura && b.gordura && Math.abs(b.gordura - a.gordura) >= 0.5)
      partes.push(`${num(b.gordura - a.gordura)}% de gordura`)
  }
  partes.push(`${semanas(dataA, dataB)} semanas`)
  return partes.join(' · ')
}

// par escolhido (ou primeira e última foto)
export function parDoAluno(aluno) {
  const fs = aluno.fotos || []
  if (fs.length < 2) return null
  const ad = aluno.ad || {}
  const antes = fs.find((f) => f.id === ad.antes) || fs[0]
  const depois = fs.find((f) => f.id === ad.depois) || fs[fs.length - 1]
  if (antes.id === depois.id) return null
  return { antes, depois }
}

// ---------- comparador com a barrinha de arrastar ----------
// semRosto corta a parte de cima; corteAntes/corteDepois (0 a 100) dizem
// que altura de cada foto aparece (100 = só a parte de baixo)
const corte = (v) => ({ '--corte': (v ?? 100) + '%' })

export function Comparador({
  antes,
  depois,
  semRosto,
  corteAntes,
  corteDepois,
  rotulos = true,
}) {
  const [x, setX] = useState(50)
  return (
    <div
      className={`ad-comp ${semRosto ? 'ad-comp--semrosto' : ''}`}
      style={{ '--x': x + '%' }}
    >
      <div className="ad-comp__img" style={corte(corteAntes)}>
        {antes}
      </div>
      <div className="ad-comp__img ad-comp__depois" style={corte(corteDepois)}>
        {depois}
      </div>
      <span className="ad-comp__linha" aria-hidden="true">
        <i />
      </span>
      {rotulos && (
        <>
          <b className="ad-comp__rot">ANTES</b>
          <b className="ad-comp__rot ad-comp__rot--d">DEPOIS</b>
        </>
      )}
      <input
        type="range"
        min="0"
        max="100"
        value={x}
        onChange={(e) => setX(+e.target.value)}
        aria-label="Arraste pra comparar antes e depois"
      />
    </div>
  )
}

// ajuste do "esconder rosto": quanto de cada foto sobe ou desce no corte
export function AjusteCorte({ antes, depois, muda }) {
  return (
    <div className="ad-corte">
      <small>Altura do corte: arraste até o rosto sumir nas duas fotos.</small>
      {[
        ['corteAntes', 'Antes', antes],
        ['corteDepois', 'Depois', depois],
      ].map(([k, t, v]) => (
        <label key={k}>
          <span>{t}</span>
          <input
            type="range"
            min="0"
            max="100"
            value={v ?? 100}
            onChange={(e) => muda(k, +e.target.value)}
            aria-label={`Altura do corte da foto de ${t.toLowerCase()}`}
          />
        </label>
      ))}
    </div>
  )
}

// imagem de uma foto: no modo demonstração vem pronta (f.img); online vem do
// R2 pelo site (aluno pelo código, visitante só as publicadas, equipe logada)
export function Foto({ f, publico = false, alt = '' }) {
  const [src, setSrc] = useState(f.img || '')
  useEffect(() => {
    if (f.img) return setSrc(f.img)
    let vivo = true
    const codigo = publico ? '' : codigoAtual()
    srcFoto(f, codigo).then((u) => vivo && setSrc(u))
    return () => {
      vivo = false
    }
  }, [f, publico])
  return src ? (
    <img src={src} alt={alt} draggable="false" />
  ) : (
    <span className="ad-carrega" aria-hidden="true" />
  )
}

// espaço da foto enquanto nenhum aluno publicou (sem ilustração: antes e
// depois aqui é só foto real, com autorização)
const Vaga = ({ t }) => (
  <div className="ad-vaga">
    <Camera size={28} strokeWidth={1.5} />
    <span>{t}</span>
  </div>
)

// ---------- seção do site ----------
export function Resultados({ onQuero }) {
  const loja = useLoja()
  // online: os publicados vêm prontos do banco (mz_resultados, sem nome,
  // alunos e portfólio, mais recentes primeiro)
  const itens = modoOnline
    ? loja.resultados.map((r) => ({
        objetivo: r.objetivo,
        semRosto: r.semRosto,
        corteAntes: r.corteAntes,
        corteDepois: r.corteDepois,
        legenda: r.legenda,
        antes: r.antes,
        depois: r.depois,
      }))
    : [
        ...(loja.portfolio || [])
          .filter((x) => x.publicar && x.autorizado)
          .map((x) => ({ ...x })),
        ...loja.alunos
          .filter((a) => a.autorizaFotos && a.ad?.publicar)
          .map((a) => ({ a, par: parDoAluno(a) }))
          .filter((x) => x.par)
          .map(({ a, par }) => ({
            objetivo: a.objetivo,
            semRosto: a.ad.semRosto,
            corteAntes: a.ad.corteAntes,
            corteDepois: a.ad.corteDepois,
            legenda:
              a.ad.legenda || sugereLegenda(a, par.antes.data, par.depois.data),
            antes: par.antes,
            depois: par.depois,
          })),
      ]

  return (
    <section className="pt-bloco ad-site" id="resultados">
      <small className="pt-sobre" data-sobe>
        RESULTADOS
      </small>
      <h2 className="pt-tit" data-sobe>
        <Pulsa texto="ANTES E" /> <Pulsa texto="DEPOIS" className="pt-cor" />
      </h2>
      <p className="pt-txt" data-sobe>
        Fotos no mesmo padrão, números das medidas de verdade e tempo real de
        treino. Arraste a barra pra comparar.
      </p>
      {itens.length ? (
        <Carrossel itens={itens} />
      ) : (
        <div className="ad-site__grade">
          <article className="ad-cartao" data-sobe>
            <Comparador
              antes={<Vaga t="Foto real do aluno: antes" />}
              depois={<Vaga t="Foto real do aluno: depois" />}
            />
            <div className="ad-cartao__txt">
              <b>Os primeiros resultados entram aqui</b>
              <span>
                Só fotos reais, com autorização do aluno e sem o nome dele.
              </span>
            </div>
          </article>
        </div>
      )}
      <button className="pt-bt" data-sobe onClick={onQuero}>
        Quero o meu antes e depois <ArrowRight size={18} />
      </button>
    </section>
  )
}

// carrossel: 1 por vez no celular, 2 no tablet, 3 no computador; arrasta
// com o dedo (scroll-snap), setas e bolinhas. Até 12 resultados.
function Carrossel({ itens }) {
  const trilho = useRef(null)
  const [pagina, setPagina] = useState(0)
  const [paginas, setPaginas] = useState(1)
  const lista = itens.slice(0, 12)
  useEffect(() => {
    const t = trilho.current
    if (!t) return
    const conta = () => {
      const n = Math.max(1, Math.round(t.scrollWidth / t.clientWidth))
      setPaginas(n)
      setPagina(Math.min(n - 1, Math.round(t.scrollLeft / t.clientWidth)))
    }
    conta()
    t.addEventListener('scroll', conta, { passive: true })
    addEventListener('resize', conta)
    return () => {
      t.removeEventListener('scroll', conta)
      removeEventListener('resize', conta)
    }
  }, [lista.length])
  const vai = (p) => {
    const t = trilho.current
    t?.scrollTo({ left: p * t.clientWidth, behavior: 'smooth' })
  }
  return (
    <div className="ad-car" data-sobe>
      <div className="ad-car__trilho" ref={trilho} data-lenis-prevent-touch>
        {lista.map((x, i) => (
          <article key={i} className="ad-cartao ad-car__item">
            <Comparador
              antes={<Foto f={x.antes} publico />}
              depois={<Foto f={x.depois} publico />}
              semRosto={x.semRosto}
              corteAntes={x.corteAntes}
              corteDepois={x.corteDepois}
            />
            <div className="ad-cartao__txt">
              {x.legenda && <b>{x.legenda}</b>}
              <span>{x.objetivo}</span>
            </div>
          </article>
        ))}
      </div>
      {paginas > 1 && (
        <div className="ad-car__nav">
          <button
            className="ad-car__seta"
            aria-label="Anteriores"
            disabled={pagina === 0}
            onClick={() => vai(pagina - 1)}
          >
            <ChevronLeft size={20} />
          </button>
          <div className="ad-car__pontos">
            {Array.from({ length: paginas }, (_, i) => (
              <button
                key={i}
                className={i === pagina ? 'on' : ''}
                aria-label={`Página ${i + 1}`}
                onClick={() => vai(i)}
              />
            ))}
          </div>
          <button
            className="ad-car__seta"
            aria-label="Próximos"
            disabled={pagina >= paginas - 1}
            onClick={() => vai(pagina + 1)}
          >
            <ChevronRight size={20} />
          </button>
        </div>
      )}
    </div>
  )
}

// ---------- envio de foto (aluno e personal) ----------
function EnviaFoto({ aluno, de }) {
  const entrada = useRef(null)
  const [data, setData] = useState(hoje())
  const [erro, setErro] = useState('')
  const [enviando, setEnviando] = useState(false)
  async function escolhe(e) {
    const arq = e.target.files?.[0]
    e.target.value = ''
    if (!arq) return
    setErro('')
    setEnviando(true)
    try {
      const img = await reduzFoto(arq)
      // online: a imagem vai pro R2 e o banco guarda só a chave
      const foto = modoOnline
        ? await enviaFoto({
            codigo: codigoAtual(),
            alunoId: aluno.id,
            data,
            blob: await (await fetch(img)).blob(),
          })
        : { id: uid(), data, img, de }
      mudaAluno(aluno.id, (a) => {
        a.fotos = a.fotos || []
        a.fotos.push(foto)
        a.fotos.sort((x, y) => x.data.localeCompare(y.data))
      })
    } catch (er) {
      setErro(
        er?.name === 'QuotaExceededError'
          ? 'Sem espaço no navegador. Apague uma foto antiga.'
          : er.message || 'Não deu pra salvar a foto.',
      )
    }
    setEnviando(false)
  }
  return (
    <div className="pn-form pn-form--linha ad-envia">
      <label>
        Data da foto
        <input
          type="date"
          value={data}
          max={hoje()}
          onChange={(e) => setData(e.target.value)}
        />
      </label>
      <button
        className="pn-bt"
        type="button"
        disabled={enviando}
        onClick={() => entrada.current?.click()}
      >
        <Camera size={16} /> {enviando ? 'Salvando...' : 'Adicionar foto'}
      </button>
      <input
        ref={entrada}
        type="file"
        accept="image/*"
        hidden
        onChange={escolhe}
      />
      {erro && <span className="pt-erro">{erro}</span>}
    </div>
  )
}

function Galeria({ aluno, marca }) {
  const fs = aluno.fotos || []
  const par = parDoAluno(aluno)
  if (!fs.length) return <p className="pn-vazio">Nenhuma foto ainda.</p>
  return (
    <ul className="ad-galeria">
      {fs.map((f) => {
        const ehA = par?.antes.id === f.id
        const ehD = par?.depois.id === f.id
        return (
          <li key={f.id} className={ehA || ehD ? 'on' : ''}>
            <Foto f={f} alt={`Foto de ${dataBR(f.data)}`} />
            <small>{dataBR(f.data)}</small>
            {(ehA || ehD) && <em>{ehA ? 'ANTES' : 'DEPOIS'}</em>}
            <div className="ad-galeria__bts">
              {marca && (
                <>
                  <button
                    onClick={() =>
                      mudaAluno(aluno.id, (a) => {
                        a.ad = { ...(a.ad || {}), antes: f.id, legenda: '' }
                      })
                    }
                  >
                    Antes
                  </button>
                  <button
                    onClick={() =>
                      mudaAluno(aluno.id, (a) => {
                        a.ad = { ...(a.ad || {}), depois: f.id, legenda: '' }
                      })
                    }
                  >
                    Depois
                  </button>
                </>
              )}
              <button
                className="ad-apaga"
                aria-label="Apagar foto"
                onClick={async () => {
                  const sim = await pergunta({
                    titulo: 'Apagar essa foto?',
                    texto: `Foto de ${dataBR(f.data)}. Se ela estiver no antes e depois do site, sai de lá também.`,
                    sim: 'Apagar foto',
                  })
                  if (!sim) return
                  if (modoOnline) {
                    try {
                      await apagaFoto({ codigo: codigoAtual(), foto: f })
                    } catch {
                      return erroGeral('Não deu pra apagar a foto agora.')
                    }
                  }
                  mudaAluno(aluno.id, (a) => {
                    a.fotos = a.fotos.filter((x) => x.id !== f.id)
                  })
                }}
              >
                <Trash2 size={14} /> Apagar
              </button>
            </div>
          </li>
        )
      })}
    </ul>
  )
}

// ---------- área do aluno (aba Evolução) ----------
export function FotosAluno({ aluno }) {
  const par = parDoAluno(aluno)
  return (
    <section className="pn-caixa">
      <h2>Fotos de evolução</h2>
      <p className="pn-sub">
        Só você e seu personal veem. Pra comparar de verdade, tire sempre igual:
      </p>
      <ul className="ad-guia">
        {GUIA_FOTO.map((t) => (
          <li key={t}>
            <Check size={14} /> {t}
          </li>
        ))}
      </ul>
      <EnviaFoto aluno={aluno} de="aluno" />
      {par && (
        <Comparador
          antes={<Foto f={par.antes} />}
          depois={<Foto f={par.depois} />}
        />
      )}
      <Galeria aluno={aluno} />
      <label className="ad-autoriza">
        <input
          type="checkbox"
          checked={!!aluno.autorizaFotos}
          onChange={(e) =>
            mudaAluno(aluno.id, (a) => {
              a.autorizaFotos = e.target.checked
              if (!e.target.checked && a.ad) a.ad.publicar = false
            })
          }
        />
        <span>
          Autorizo o personal a mostrar meu antes e depois no site,{' '}
          <b>sem meu nome</b>. Posso desmarcar quando quiser e a foto sai do
          site.
        </span>
      </label>
    </section>
  )
}

// ---------- painel do personal (aba Antes e depois) ----------
export function EditaAntesDepois({ aluno }) {
  const par = parDoAluno(aluno)
  const ad = aluno.ad || {}
  const sugestao = par
    ? sugereLegenda(aluno, par.antes.data, par.depois.data)
    : ''
  // grava também qual é o antes e o depois: o site (mz_resultados) só mostra
  // o par se os dois estiverem marcados, e o padrão (primeira e última foto)
  // só existia aqui no app
  const grava = (k, v) =>
    mudaAluno(aluno.id, (a) => {
      a.ad = { ...(a.ad || {}), [k]: v }
      if (par) {
        a.ad.antes = par.antes.id
        a.ad.depois = par.depois.id
      }
    })
  return (
    <>
      <section className="pn-caixa">
        <h2>Fotos do aluno</h2>
        <p className="pn-sub">
          O aluno também envia pela área dele. Marque qual foto é o antes e qual
          é o depois: escolha o par que mostra melhor a mudança, com a mesma
          pose e luz.
        </p>
        <EnviaFoto aluno={aluno} de="personal" />
        <Galeria aluno={aluno} marca />
      </section>
      <section className="pn-caixa">
        <h2>Mostrar no site</h2>
        {!par ? (
          <p className="pn-vazio">
            Precisa de pelo menos duas fotos pra montar o antes e depois.
          </p>
        ) : (
          <div className="ad-publica">
            <Comparador
              antes={<Foto f={par.antes} />}
              depois={<Foto f={par.depois} />}
              semRosto={ad.semRosto}
              corteAntes={ad.corteAntes}
              corteDepois={ad.corteDepois}
            />
            <div className="pn-form">
              <label>
                Legenda (números das medidas do aluno)
                <input
                  value={ad.legenda ?? ''}
                  placeholder={sugestao}
                  onChange={(e) => grava('legenda', e.target.value)}
                />
              </label>
              <label className="ad-opcao">
                <input
                  type="checkbox"
                  checked={!!ad.semRosto}
                  onChange={(e) => grava('semRosto', e.target.checked)}
                />
                <EyeOff size={16} /> Esconder o rosto (corta a parte de cima)
              </label>
              {ad.semRosto && (
                <AjusteCorte
                  antes={ad.corteAntes}
                  depois={ad.corteDepois}
                  muda={grava}
                />
              )}
              <p className={`ad-status ${aluno.autorizaFotos ? 'ok' : ''}`}>
                <ShieldCheck size={16} />
                {aluno.autorizaFotos
                  ? 'O aluno autorizou o uso no site, sem nome.'
                  : 'O aluno ainda não autorizou. Ele marca isso na área dele.'}
              </p>
              <label className="ad-opcao">
                <input
                  type="checkbox"
                  disabled={!aluno.autorizaFotos}
                  checked={!!(aluno.autorizaFotos && ad.publicar)}
                  onChange={(e) => grava('publicar', e.target.checked)}
                />
                <Globe size={16} /> Publicar na seção Resultados do site
              </label>
            </div>
          </div>
        )}
      </section>
    </>
  )
}
