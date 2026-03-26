import React from 'react'
import { motion } from 'framer-motion'
import data from '../../data.json'

const Hero = () => {
  const { agency } = data

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.5 }
    }
  }

  const itemVariants = {
    hidden: { y: 100, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 1, ease: [0.22, 1, 0.36, 1] } }
  }

  return (
    <section className="section hero">
      <div className="container">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="hero-content"
        >
          <motion.h1 
            variants={itemVariants} 
            className="hero-title" 
            style={{ 
              fontSize: 'clamp(2.5rem, 12vw, 8rem)', 
              textTransform: 'uppercase', 
              lineHeight: 0.9,
              whiteSpace: 'nowrap',
              width: '100%'
            }}
          >
            {agency.name.split('').map((char, i) => (
              <span key={i} style={{ display: 'inline-block' }}>
                {char === ' ' ? '\u00A0' : char}
              </span>
            ))}
          </motion.h1>
          
          <motion.div variants={itemVariants} className="hero-tagline-container" style={{ marginTop: '2rem', display: 'flex', gap: '2rem', alignItems: 'center' }}>
            <div style={{ height: '2px', width: '100px', background: 'var(--accent-primary)' }}></div>
            <p className="hero-tagline" style={{ fontSize: '1.5rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
              {agency.tagline}
            </p>
          </motion.div>

          <motion.p variants={itemVariants} style={{ maxWidth: '600px', marginTop: '2rem', fontSize: '1.2rem', color: 'var(--text-secondary)' }}>
            {agency.description}
          </motion.p>

          <motion.div variants={itemVariants} style={{ marginTop: '4rem' }}>
            <button 
              className="glass interactive" 
              data-cursor="WORK"
              onClick={() => {
                const services = document.querySelector('.services-wrapper');
                if (services) services.scrollIntoView({ behavior: 'smooth' });
                else window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
              }}
              style={{ padding: '1.2rem 3rem', borderRadius: '50px', color: 'white', cursor: 'pointer', fontSize: '1.1rem', fontWeight: 800, border: '1px solid rgba(255,255,255,0.4)', background: 'rgba(255,255,255,0.1)' }}
            >
              Explore Our Work
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
