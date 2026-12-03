import { useRef, useState } from 'react'
import {
  Download,
  KeyRound,
  LogOut,
  RotateCcw,
  Trash2,
  Upload,
  UserPlus,
} from 'lucide-react'
import {
  apagaConta,
  confere,
  criaConta,
  modoOnline,
  muda,
  quemEntrou,
  restaura,
  sai,
  useLoja,
  vai,
} from './dados'
import { pergunta } from './Confirma'
import { removeEquipe, saiEquipe, trocaSenha } from './banco'

// Configurações: dados de contato (usados no site), horário de atendimento,
// lembretes, senha do painel e cópia de segurança dos dados.
export default function Config() {
  const loja = useLoja()
  const c = loja.config
  const g = (k) => (e) => muda((s) => (s.config[k] = e.target.value))
  const n = (k) => (e) =>
    muda((s) => (s.config[k] = Math.max(1, +e.target.value || 1)))
  const h = (i, k, v) => muda((s) => (s.config.horarios[i][k] = v))
  return (
    <>
      <h1 className="pn-tit">Configurações</h1>

      <section className="pn-caixa">
        <h2>Seus dados</h2>
        <p className="pn-sub">
          O WhatsApp e o Instagram aparecem no site e no botão flutuante.
        </p>
        <div className="pn-form pn-form--linha">
          <label>
            Nome
            <input value={c.nome} onChange={g('nome')} />
          </label>
          <label>
            WhatsApp
            <input
              value={c.whatsapp}
              onChange={g('whatsapp')}
              inputMode="tel"
              placeholder="(  ) 9 9999-9999"
            />
          </label>
          <label>
            Instagram
            <input
              value={c.instagram}
              onChange={g('instagram')}
              placeholder="@seuperfil"
            />
          </label>
          <label>
            E-mail
            <input
              value={c.email}
              onChange={g('email')}
              type="email"
              placeholder="voce@email.com"
            />
          </label>
          <label>
            Cidade
            <input
              value={c.cidade}
              onChange={g('cidade')}
              placeholder="Cidade - UF"
            />
          </label>
          <label>
            CREF
            <input
              value={c.cref}
              onChange={g('cref')}
              placeholder="000000-G/SC"
            />
          </label>
        </div>
      </section>

      <section className="pn-caixa">
        <h2>Horário de atendimento</h2>
        <div className="cf-horas">
          {c.horarios.map((x, i) => (
            <div
              key={x.dia}
              className={`cf-hora ${x.fechado ? 'cf-hora--off' : ''}`}
            >
              <b>{x.dia}</b>
              <label className="ad-opcao">
                <input
                  type="checkbox"
                  checked={!x.fechado}
                  onChange={(e) => h(i, 'fechado', !e.target.checked)}
                />
                {x.fechado ? 'Fechado' : 'Aberto'}
              </label>
              <input
                type="time"
                aria-label={`${x.dia} abre`}
                value={x.abre}
                disabled={x.fechado}
                onChange={(e) => h(i, 'abre', e.target.value)}
              />
              <span>às</span>
              <input
                type="time"
                aria-label={`${x.dia} fecha`}
                value={x.fecha}
                disabled={x.fechado}
                onChange={(e) => h(i, 'fecha', e.target.value)}
              />
            </div>
          ))}
        </div>
      </section>

      <section className="pn-caixa">
        <h2>Lembretes</h2>
        <div className="pn-form pn-form--linha">
          <label>
            Lembrar o aluno de se pesar a cada (dias)
            <input
              inputMode="numeric"
              value={c.lembretePesoDias}
              onChange={n('lembretePesoDias')}
            />
          </label>
          <label>
            Avisar planos vencendo com (dias de antecedência)
            <input
              inputMode="numeric"
              value={c.avisoVencimentoDias}
              onChange={n('avisoVencimentoDias')}
            />
          </label>
        </div>
      </section>

      {modoOnline ? (
        <>
          <SenhaOnline />
          <AcessosOnline equipe={loja.equipe} />
        </>
      ) : (
        <>
          <Senha email={quemEntrou()} />
          <Acessos contas={loja.contas} />
        </>
      )}
      <Dados />
    </>
  )
}

function Senha({ email }) {
  const [f, setF] = useState({ atual: '', nova: '', repete: '' })
  const [msg, setMsg] = useState('')
  const set = (k) => (e) => {
    setMsg('')
    setF((x) => ({ ...x, [k]: e.target.value }))
  }
  return (
    <section className="pn-caixa">
      <h2>Acesso ao painel</h2>
      <p className="pn-sub">
        Entrando como <b>{email}</b>. Para abrir o painel pelo site, toque 5
        vezes no logo.
      </p>
      <form
        className="pn-form pn-form--linha"
        onSubmit={async (e) => {
          e.preventDefault()
          if (!(await confere(email, f.atual)))
            return setMsg('Senha atual errada.')
          if (f.nova.length < 6)
            return setMsg('A nova senha precisa de 6 caracteres ou mais.')
          if (f.nova !== f.repete)
            return setMsg('As senhas novas não são iguais.')
          await criaConta(email, f.nova)
          setF({ atual: '', nova: '', repete: '' })
          setMsg('Senha trocada!')
        }}
      >
        <label>
          Senha atual
          <input
            type="password"
            value={f.atual}
            onChange={set('atual')}
            autoComplete="current-password"
          />
        </label>
        <label>
          Nova senha
          <input
            type="password"
            value={f.nova}
            onChange={set('nova')}
            autoComplete="new-password"
          />
        </label>
        <label>
          Repita a nova
          <input
            type="password"
            value={f.repete}
            onChange={set('repete')}
            autoComplete="new-password"
          />
        </label>
        <button className="pn-bt" type="submit">
          <KeyRound size={16} /> Trocar senha
        </button>
        {msg && <span className="pn-ok">{msg}</span>}
      </form>
      <button
        className="pn-bt pn-bt--linha"
        onClick={() => {
          sai()
          vai('/')
        }}
      >
        <LogOut size={16} /> Sair do painel
      </button>
    </section>
  )
}

// quem pode entrar no painel (ex.: o Mathias e o Daniel, cada um com a sua senha)
function Acessos({ contas }) {
  const eu = quemEntrou()
  const [f, setF] = useState({ nome: '', email: '', senha: '' })
  const [msg, setMsg] = useState('')
  const set = (k) => (e) => {
    setMsg('')
    setF((x) => ({ ...x, [k]: e.target.value }))
  }
  return (
    <section className="pn-caixa">
      <h2>Quem acessa o painel</h2>
      <div className="cf-contas">
        {contas.map((c) => (
          <div key={c.email} className="pn-linha">
            <span className="pn-avatar">
              {(c.nome || c.email)[0].toUpperCase()}
            </span>
            <span className="cf-contas__quem">
              <b>{c.nome || c.email.split('@')[0]}</b>
              <small>{c.email}</small>
            </span>
            {c.email === eu ? (
              <em className="bom">você</em>
            ) : (
              <button
                className="pn-icone"
                aria-label={`Remover acesso de ${c.email}`}
                onClick={async () =>
                  (await pergunta({
                    titulo: 'Remover este acesso?',
                    texto: `${c.email} não vai mais conseguir entrar no painel.`,
                    sim: 'Remover',
                  })) && apagaConta(c.email)
                }
              >
                <Trash2 size={15} />
              </button>
            )}
          </div>
        ))}
      </div>
      <form
        className="pn-form pn-form--linha"
        onSubmit={async (e) => {
          e.preventDefault()
          if (contas.some((c) => c.email === f.email.trim().toLowerCase()))
            return setMsg('Esse e-mail já tem acesso.')
          if (f.senha.length < 6)
            return setMsg('A senha precisa de 6 caracteres ou mais.')
          await criaConta(f.email, f.senha, f.nome)
          setF({ nome: '', email: '', senha: '' })
          setMsg('Acesso criado! Passe o e-mail e a senha pra pessoa.')
        }}
      >
        <label>
          Nome
          <input value={f.nome} onChange={set('nome')} placeholder="Mathias" />
        </label>
        <label>
          E-mail
          <input
            type="email"
            required
            value={f.email}
            onChange={set('email')}
          />
        </label>
        <label>
          Senha inicial
          <input
            type="password"
            required
            value={f.senha}
            onChange={set('senha')}
            autoComplete="new-password"
          />
        </label>
        <button className="pn-bt" type="submit">
          <UserPlus size={16} /> Dar acesso
        </button>
        {msg && <span className="pn-ok">{msg}</span>}
      </form>
    </section>
  )
}

// online: senha do login do Supabase
function SenhaOnline() {
  const [f, setF] = useState({ nova: '', repete: '' })
  const [msg, setMsg] = useState('')
  const set = (k) => (e) => {
    setMsg('')
    setF((x) => ({ ...x, [k]: e.target.value }))
  }
  return (
    <section className="pn-caixa">
      <h2>Acesso ao painel</h2>
      <p className="pn-sub">
        Pra abrir o painel pelo site, toque 5 vezes no logo.
      </p>
      <form
        className="pn-form pn-form--linha"
        onSubmit={async (e) => {
          e.preventDefault()
          if (f.nova.length < 8)
            return setMsg('A nova senha precisa de 8 caracteres ou mais.')
          if (f.nova !== f.repete)
            return setMsg('As senhas novas não são iguais.')
          const erro = await trocaSenha(f.nova)
          if (erro) return setMsg(erro)
          setF({ nova: '', repete: '' })
          setMsg('Senha trocada!')
        }}
      >
        <label>
          Nova senha
          <input
            type="password"
            value={f.nova}
            onChange={set('nova')}
            autoComplete="new-password"
          />
        </label>
        <label>
          Repita a nova
          <input
            type="password"
            value={f.repete}
            onChange={set('repete')}
            autoComplete="new-password"
          />
        </label>
        <button className="pn-bt" type="submit">
          <KeyRound size={16} /> Trocar senha
        </button>
        {msg && <span className="pn-ok">{msg}</span>}
      </form>
      <button
        className="pn-bt pn-bt--linha"
        onClick={async () => {
          await saiEquipe()
          vai('/')
          location.reload()
        }}
      >
        <LogOut size={16} /> Sair do painel
      </button>
    </section>
  )
}

// online: quem está na equipe (mz_equipe). Login novo é criado pela Nukze.
function AcessosOnline({ equipe }) {
  return (
    <section className="pn-caixa">
      <h2>Quem acessa o painel</h2>
      <div className="cf-contas">
        {equipe.map((c) => (
          <div key={c.user_id} className="pn-linha">
            <span className="pn-avatar">
              {(c.nome || c.email || '?')[0].toUpperCase()}
            </span>
            <span className="cf-contas__quem">
              <b>{c.nome || c.email.split('@')[0]}</b>
              <small>{c.email}</small>
            </span>
            <button
              className="pn-icone"
              aria-label={`Remover acesso de ${c.email}`}
              onClick={async () => {
                if (
                  !(await pergunta({
                    titulo: 'Remover este acesso?',
                    texto: `${c.email} não vai mais conseguir entrar no painel.`,
                    sim: 'Remover',
                  }))
                )
                  return
                await removeEquipe(c.user_id)
                muda((s) => {
                  s.equipe = s.equipe.filter((x) => x.user_id !== c.user_id)
                })
              }}
            >
              <Trash2 size={15} />
            </button>
          </div>
        ))}
      </div>
      <p className="pn-sub">
        Pra dar acesso a mais alguém (um estagiário, por exemplo), fale com o
        suporte na aba Suporte que a gente cria o login.
      </p>
    </section>
  )
}

function Dados() {
  const loja = useLoja()
  const arq = useRef(null)
  const [msg, setMsg] = useState('')
  return (
    <section className="pn-caixa">
      <h2>Cópia de segurança</h2>
      <p className="pn-sub">
        {modoOnline
          ? 'Os dados ficam salvos no banco. Se quiser, baixe uma cópia pra guardar.'
          : 'Por enquanto os dados ficam salvos neste aparelho. Baixe uma cópia de vez em quando.'}
      </p>
      <div className="pn-chips">
        <button
          className="pn-bt pn-bt--linha"
          onClick={() => {
            const b = new Blob(
              [JSON.stringify({ ...loja, contas: [], equipe: [] }, null, 1)],
              { type: 'application/json' },
            )
            const a = document.createElement('a')
            a.href = URL.createObjectURL(b)
            a.download = `mathias-backup-${new Date().toISOString().slice(0, 10)}.json`
            a.click()
            URL.revokeObjectURL(a.href)
          }}
        >
          <Download size={16} /> Baixar cópia
        </button>
        {!modoOnline && (
          <>
            <button
              className="pn-bt pn-bt--linha"
              onClick={() => arq.current?.click()}
            >
              <Upload size={16} /> Restaurar cópia
            </button>
            <input
              ref={arq}
              type="file"
              accept="application/json"
              hidden
              onChange={async (e) => {
                const f = e.target.files?.[0]
                e.target.value = ''
                if (!f) return
                try {
                  const d = JSON.parse(await f.text())
                  if (!Array.isArray(d.alunos)) throw new Error()
                  if (
                    await pergunta({
                      titulo: 'Restaurar esta cópia?',
                      texto:
                        'Os dados atuais do painel são trocados pelos da cópia.',
                      sim: 'Restaurar',
                    })
                  ) {
                    muda((s) => {
                      const contas = s.contas
                      Object.keys(s).forEach((k) => delete s[k])
                      Object.assign(s, d, { contas })
                    })
                    setMsg('Cópia restaurada.')
                  }
                } catch {
                  setMsg('Esse arquivo não é uma cópia do painel.')
                }
              }}
            />
            <button
              className="pn-bt pn-bt--linha pn-bt--perigo"
              onClick={async () =>
                (await pergunta({
                  titulo: 'Voltar aos dados de exemplo?',
                  texto:
                    'Alunos, caixa, contratos e serviços voltam ao exemplo. O login continua.',
                  sim: 'Restaurar exemplo',
                })) && restaura()
              }
            >
              <RotateCcw size={16} /> Dados de exemplo
            </button>
          </>
        )}
      </div>
      {msg && <span className="pn-ok">{msg}</span>}
    </section>
  )
}
