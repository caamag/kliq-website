import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './index.css'

// ?motion na URL força todas as animações mesmo com 'reduzir movimento' ligado no sistema
if (matchMedia('(prefers-reduced-motion: reduce)').matches && !new URLSearchParams(location.search).has('motion')) {
  document.documentElement.classList.add('reduce-motion')
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
