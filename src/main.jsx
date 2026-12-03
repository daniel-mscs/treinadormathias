import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/tokens.css'
import Personal from './app/Personal.jsx'

// Ponto de entrada do site do Mathias Ziegler (site, painel e área do aluno)
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Personal />
  </StrictMode>,
)

// Registra o service worker: o aluno instala a área dele como app no celular
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  addEventListener('load', () =>
    navigator.serviceWorker.register('/sw.js', {
      scope: '/',
    }),
  )
}
