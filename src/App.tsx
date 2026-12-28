import { useEffect, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { Intro } from './components/Intro'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { WhatsAppFloat } from './components/WhatsAppFloat'
import { ScrollProgress } from './components/ScrollProgress'
import Home from './pages/Home'
import Products from './pages/Products'
import KliqManager from './pages/KliqManager'
import KliqSense from './pages/KliqSense'

export default function App() {
  const [intro, setIntro] = useState(true)
  const [locked, setLocked] = useState(true)
  const { pathname, hash } = useLocation()

  // trava a rolagem enquanto a intro roda (html é quem rola, por causa do overflow-x: clip)
  useEffect(() => {
    if (!locked) return
    const root = document.documentElement
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
    root.classList.add('intro-lock')
    const block = (e: Event) => e.preventDefault()
    const keys = (e: KeyboardEvent) => { if ([' ', 'PageDown', 'PageUp', 'ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) e.preventDefault() }
    addEventListener('wheel', block, { passive: false })
    addEventListener('touchmove', block, { passive: false })
    addEventListener('keydown', keys)
    return () => {
      root.classList.remove('intro-lock')
      removeEventListener('wheel', block)
      removeEventListener('touchmove', block)
      removeEventListener('keydown', keys)
      window.scrollTo(0, 0)
    }
  }, [locked])

  // rola para o topo (ou para a âncora) ao trocar de página
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash)
      if (el) { setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 60); return }
    }
    window.scrollTo({ top: 0 })
  }, [pathname, hash])

  return (
    <>
      {intro && (
        <Intro
          onReveal={() => { setLocked(false); document.body.classList.add('site-ready') }}
          onDone={() => setIntro(false)}
        />
      )}
      <ScrollProgress />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/produtos" element={<Products />} />
        <Route path="/produtos/kliq-manager" element={<KliqManager />} />
        <Route path="/produtos/kliq-sense" element={<KliqSense />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}
