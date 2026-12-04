// Aniversário do aluno: idade, se é hoje, quantos dias passaram (até 5 vale o
// "feliz aniversário atrasado") e quantos dias faltam (pro painel).
// nascimento no formato "AAAA-MM-DD".

const dia = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate())
const partes = (nasc) => {
  const m = String(nasc || '').match(/^(\d{4})-(\d{2})-(\d{2})$/)
  return m ? [+m[1], +m[2] - 1, +m[3]] : null
}
// aniversário naquele ano (29/02 cai em 01/03 nos anos sem 29)
const noAno = ([, mes, d], ano) => new Date(ano, mes, d)

export function idade(nasc, ref = new Date()) {
  const p = partes(nasc)
  if (!p) return null
  const hoje = dia(ref)
  let anos = hoje.getFullYear() - p[0]
  if (noAno(p, hoje.getFullYear()) > hoje) anos--
  return anos >= 0 ? anos : null
}

// dias desde o último aniversário (0 = hoje); null se foi há mais de `ate`
export function diasDoNiver(nasc, ref = new Date(), ate = 5) {
  const p = partes(nasc)
  if (!p) return null
  const hoje = dia(ref)
  for (const ano of [hoje.getFullYear(), hoje.getFullYear() - 1]) {
    const n = Math.round((hoje - noAno(p, ano)) / 864e5)
    if (n >= 0 && n <= ate) return n
  }
  return null
}

// dias até o próximo aniversário (0 = hoje)
export function faltaProNiver(nasc, ref = new Date()) {
  const p = partes(nasc)
  if (!p) return null
  const hoje = dia(ref)
  let prox = noAno(p, hoje.getFullYear())
  if (prox < hoje) prox = noAno(p, hoje.getFullYear() + 1)
  return Math.round((prox - hoje) / 864e5)
}

// "12/03"
export const diaMes = (nasc) => {
  const p = partes(nasc)
  return p
    ? `${String(p[2]).padStart(2, '0')}/${String(p[1] + 1).padStart(2, '0')}`
    : ''
}
