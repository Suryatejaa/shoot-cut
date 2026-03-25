import React, { useRef, useState, useEffect } from 'react'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import data from '../../data.json'

const Services = () => {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  })

  // Map scroll progress to service index
  const [index, setIndex] = useState(0)
  
  useEffect(() => {
    return scrollYProgress.onChange((v) => {
      const newIndex = Math.min(
        Math.floor(v * data.services.length),
        data.services.length - 1
      )
      setIndex(newIndex)
    })
  }, [scrollYProgress])

  return (
    <div ref={containerRef} className="services-wrapper" style={{ height: `${data.services.length * 100}vh`, position: 'relative', zIndex: 1 }}>
      <div style={{ position: 'sticky', top: 0, height: '100vh', overflow: 'hidden', display: 'flex', alignItems: 'center', pointerEvents: 'none' }}>
        <div className="container" style={{ pointerEvents: 'none' }}>
          {data.services.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ 
                opacity: i === index ? 1 : 0,
                y: i === index ? 0 : 20
              }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="services-mobile-stack"
              style={{
                position: i === index ? 'relative' : 'absolute',
                top: i === index ? 'auto' : '50%',
                left: i === index ? 'auto' : '0',
                width: '100%',
                display: 'flex',
                gap: '4rem',
                alignItems: 'center',
                transform: i === index ? 'none' : 'translateY(-50%)',
                pointerEvents: i === index ? 'auto' : 'none',
                zIndex: i === index ? 10 : 1
              }}
            >
              <div style={{ flex: 1.5 }}>
                <span style={{ fontSize: '1.5rem', color: service.color, fontWeight: 900, marginBottom: '1rem', display: 'block' }}>0{i + 1}</span>
                <h2 style={{ fontSize: 'clamp(2.5rem, 8vw, 7rem)', textTransform: 'uppercase', marginBottom: '1.5rem', color: 'white', lineHeight: 0.9 }}>
                  {service.title}
                </h2>
                <p style={{ fontSize: '1.4rem', color: 'rgba(255,255,255,0.6)', maxWidth: '550px', letterSpacing: '-0.01em' }}>
                  {service.description}
                </p>
              </div>
              <div 
                className="glass services-mobile-visual" 
                style={{ flex: 1, height: '500px', background: service.color, opacity: 0.15, borderRadius: '32px', position: 'relative', overflow: 'hidden' }}
              >
                 <motion.div 
                  animate={{ scale: i === index ? 1.1 : 0.8, rotate: i === index ? -5 : 0 }}
                  style={{ position: 'absolute', top: '50%', left: '50%', x: '-50%', y: '-50%', fontSize: 'clamp(6rem, 15vw, 12rem)', opacity: 0.4, fontWeight: 900, color: 'white' }}
                 >
                  {service.id.toUpperCase()}
                 </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Services
