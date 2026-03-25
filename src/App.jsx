import React, { useEffect } from 'react'
import Lenis from 'lenis'
import LiquidBackground from './components/Visuals/LiquidBackground'
import CustomCursor from './components/Common/CustomCursor'
import Hero from './components/Sections/Hero'
import Services from './components/Sections/Services'
import Portfolio from './components/Sections/Portfolio'
import './index.css'

function App() {
  useEffect(() => {
    const lenis = new Lenis()

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    return () => {
      lenis.destroy()
    }
  }, [])

  return (
    <main className="app-container">
      <CustomCursor />
      <LiquidBackground />
      
      <div className="content" style={{ position: 'relative', zIndex: 5 }}>
        <Hero />
        <Services />
        <Portfolio />
        
        <footer className="section contact" style={{ minHeight: '60vh', background: 'rgba(0,0,0,0.9)', display: 'flex', alignItems: 'center' }}>
          <div className="container" style={{ textAlign: 'center' }}>
             <h2 style={{ fontSize: 'clamp(3rem, 10vw, 8rem)', textTransform: 'uppercase', lineHeight: 0.9 }}>
               Ready to <span style={{ color: 'var(--accent-primary)' }}>Shoot</span>?
             </h2>
             <p style={{ fontSize: '1.5rem', marginTop: '2rem', color: 'var(--text-secondary)' }}>Let's build something iconic together.</p>
             <a 
               href="mailto:hello@shootcut.agency"
               className="glass interactive" 
               data-cursor="HELLO" 
               style={{ 
                 marginTop: '4rem', 
                 padding: '1.2rem 4rem', 
                 borderRadius: '100px', 
                 fontSize: '1.4rem', 
                 fontWeight: 900, 
                 display: 'inline-block',
                 textDecoration: 'none',
                 color: '#000',
                 background: 'var(--accent-primary)',
                 boxShadow: '0 0 40px rgba(0, 229, 255, 0.5)',
                 border: 'none'
               }}
             >
               Get In Touch
             </a>
          </div>
        </footer>
      </div>
    </main>
  )
}

export default App
