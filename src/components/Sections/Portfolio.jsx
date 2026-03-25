import React from 'react'
import data from '../../data.json'

const Portfolio = () => {
  return (
    <section className="section portfolio" style={{ background: 'rgba(0,0,0,0.8)', zIndex: 10 }}>
      <div className="container">
        <h2 style={{ fontSize: 'clamp(3rem, 6vw, 6rem)', marginBottom: '4rem', textTransform: 'uppercase' }}>
          Selected <span style={{ color: 'var(--accent-primary)' }}>Works</span>
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '3rem' }}>
          {data.portfolio.map((cat) => (
            cat.items.map((item, i) => (
              <div 
                key={i} 
                className="glass interactive" 
                data-cursor="VIEW"
                style={{ height: '450px', borderRadius: '32px', padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', transition: 'transform 0.3s ease' }}
              >
                <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: 800, textTransform: 'uppercase' }}>{cat.category}</span>
                <h3 style={{ fontSize: '2rem', marginTop: '0.5rem' }}>{item.title}</h3>
                <p style={{ color: 'var(--text-secondary)' }}>{item.client}</p>
              </div>
            ))
          ))}
        </div>
      </div>
    </section>
  )
}

export default Portfolio
