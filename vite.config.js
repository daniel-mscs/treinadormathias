import { createHash } from 'node:crypto'
import { readdirSync, readFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Versão de cada vídeo de exercício (public/ex), tirada do conteúdo do arquivo.
// Vai no endereço (/ex/supino.mp4?v=...): trocou o vídeo, muda o endereço e o
// navegador e o app do aluno pegam o novo na hora, sem esperar o cache.
function versoesEx() {
  const id = 'virtual:ex-versoes'
  return {
    name: 'ex-versoes',
    resolveId: (s) => (s === id ? '\0' + id : null),
    load(s) {
      if (s !== '\0' + id) return null
      const pasta = 'public/ex'
      const h = {}
      // principais em public/ex, catálogo em public/ex/x
      const arqs = readdirSync(pasta, { recursive: true })
        .map(String)
        .sort()
      for (const f of arqs) {
        const k = f.replace(/\.(mp4|webp)$/, '')
        if (k === f) continue
        h[k] = h[k] || createHash('sha1')
        h[k].update(readFileSync(`${pasta}/${f}`))
      }
      const v = {}
      for (const k in h) v[k] = h[k].digest('hex').slice(0, 8)
      return `export default ${JSON.stringify(v)}`
    },
  }
}

// Site do Mathias Ziegler: uma página só (site, painel e área do aluno por hash)
export default defineConfig({
  plugins: [react(), versoesEx()],
})
