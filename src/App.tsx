import { useEffect, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Positions from './components/Positions'
import GraphicDesign from './components/GraphicDesign'
import Experience from './components/Experience'
import About from './components/About'
import Contact from './components/Contact'
import DesignsPage from './components/DesignsPage'

// Tiny hash router so the site stays 100% static (works on any file host).
const isDesigns = () => window.location.hash.startsWith('#/designs')

export default function App() {
  const [page, setPage] = useState(isDesigns() ? 'designs' : 'home')
  useEffect(() => {
    const on = () => setPage(isDesigns() ? 'designs' : 'home')
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])

  if (page === 'designs') return <DesignsPage />
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Positions />
        <GraphicDesign />
        <Experience />
        <About />
      </main>
      <Contact />
    </>
  )
}

