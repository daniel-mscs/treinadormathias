// Gera worker/config.js com a URL e a chave pública (anon) do Supabase, a
// partir das variáveis do BUILD (as mesmas do site). Assim o worker das
// fotos funciona sem precisar repetir as variáveis no runtime da Cloudflare.
// O arquivo gerado não vai pro git (.gitignore).
import { writeFileSync } from 'node:fs'

const url = process.env.VITE_SUPABASE_URL || ''
const chave = process.env.VITE_SUPABASE_ANON_KEY || ''
writeFileSync(
  new URL('../worker/config.js', import.meta.url),
  `// gerado por scripts/config-worker.mjs no build (não editar)\n` +
    `export const SUPABASE_URL = ${JSON.stringify(url)}\n` +
    `export const SUPABASE_ANON_KEY = ${JSON.stringify(chave)}\n`,
)
console.log(
  'worker/config.js:',
  url ? 'Supabase configurado' : 'sem Supabase (modo demonstração)',
)
