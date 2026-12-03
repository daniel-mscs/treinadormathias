import { useEffect, useState } from 'react'
import { Lock, X } from 'lucide-react'
import { confere, criaConta, entra, modoOnline, useLoja } from './dados'
import { entraEquipe } from './banco'

// Login do painel do personal. Abre tocando 5 vezes no logo do site ou
// indo direto em #/painel. No primeiro acesso, ele cria o e-mail e a senha.
export default function Login({ pronto, fecha }) {
  const loja = useLoja()
  const primeira = !modoOnline && !loja.contas.length
  const [f, setF] = useState({ email: '', senha: '', repete: '' })
  const [erro, setErro] = useState('')
  const [indo, setIndo] = useState(false)
  const set = (k) => (e) => {
    setErro('')
    setF((x) => ({ ...x, [k]: e.target.value }))
  }
  useEffect(() => {
    if (!fecha) return
    const esc = (e) => e.key === 'Escape' && fecha()
    addEventListener('keydown', esc)
    return () => removeEventListener('keydown', esc)
  }, [fecha])

  async function envia(e) {
    e.preventDefault()
    setIndo(true)
    if (modoOnline) {
      const msg = await entraEquipe(f.email, f.senha)
      setIndo(false)
      if (msg) return setErro(msg)
      return pronto()
    }
    if (primeira) {
      if (f.senha.length < 6) {
        setIndo(false)
        return setErro('A senha precisa de 6 caracteres ou mais.')
      }
      if (f.senha !== f.repete) {
        setIndo(false)
        return setErro('As senhas não são iguais.')
      }
      await criaConta(f.email, f.senha)
      entra(f.email)
      return pronto()
    }
    if (await confere(f.email, f.senha)) {
      entra(f.email)
      return pronto()
    }
    setIndo(false)
    setErro('E-mail ou senha errados.')
  }

  return (
    <div
      className="lg-fundo"
      role="dialog"
      aria-modal="true"
      aria-label="Entrar no painel"
      onMouseDown={(e) => fecha && e.target === e.currentTarget && fecha()}
    >
      <form className="lg-caixa" onSubmit={envia}>
        {fecha && (
          <button
            type="button"
            className="lg-fecha"
            onClick={fecha}
            aria-label="Fechar"
          >
            <X size={18} />
          </button>
        )}
        <img src="/emblema.webp" alt="" width="96" height="78" />
        <h2>{primeira ? 'Criar acesso ao painel' : 'Painel do personal'}</h2>
        {primeira && (
          <p>
            Primeiro acesso: escolha o e-mail e a senha que vão abrir o painel.
          </p>
        )}
        <label>
          E-mail
          <input
            type="email"
            required
            value={f.email}
            onChange={set('email')}
            autoComplete="username"
            autoFocus
          />
        </label>
        <label>
          Senha
          <input
            type="password"
            required
            value={f.senha}
            onChange={set('senha')}
            autoComplete={primeira ? 'new-password' : 'current-password'}
          />
        </label>
        {primeira && (
          <label>
            Repita a senha
            <input
              type="password"
              required
              value={f.repete}
              onChange={set('repete')}
              autoComplete="new-password"
            />
          </label>
        )}
        {erro && <span className="pt-erro">{erro}</span>}
        <button className="pt-bt" type="submit" disabled={indo}>
          <Lock size={16} /> {primeira ? 'Criar e entrar' : 'Entrar'}
        </button>
      </form>
    </div>
  )
}
