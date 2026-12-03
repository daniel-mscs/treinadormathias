import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Site do Mathias Ziegler: uma página só (site, painel e área do aluno por hash)
export default defineConfig({
  plugins: [react()],
})
