import React from 'react'
import data from '../../data.json'

const Portfolio = () => {
  return (
    <section className="section portfolio" style={{ background: 'rgba(0,0,0,0.8)', zIndex: 10 }}>
      <div className="container">
        <h2 style={{ fontSize: 'clamp(3rem, 6vw, 6rem)', marginBottom: '4rem', textTransform: 'uppercase' }}>
          Selected <span style={{ color: 'var(--accent-primary)' }}>Works</span>
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
          {data.portfolio.map((cat) => (
            cat.items.map((item, i) => (
              <a 
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                key={i} 
                className="glass interactive" 
                data-cursor="VIEW"
                style={{ 
                  textDecoration: 'none',
                  color: 'white',
                  height: '350px', 
                  borderRadius: '24px', 
                  padding: '2rem', 
                  display: 'flex', 
                  flexDirection: 'column', 
                  justifyContent: 'flex-end', 
                  transition: 'all 0.4s cubic-bezier(0.23, 1, 0.32, 1)',
                  position: 'relative',
                  overflow: 'hidden',
                  border: '1px solid rgba(255,255,255,0.1)',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  backgroundImage: item.thumbnail ? `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.8)), url(${item.thumbnail})` : 'none'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-10px)'
                  e.currentTarget.style.borderColor = 'var(--accent-primary)'
                  e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.4)'
                  e.currentTarget.style.backgroundImage = item.thumbnail ? `linear-gradient(rgba(0,0,0,0.2), rgba(0,0,0,0.7)), url(${item.thumbnail})` : 'none'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)'
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'
                  e.currentTarget.style.boxShadow = 'none'
                  e.currentTarget.style.backgroundImage = item.thumbnail ? `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.8)), url(${item.thumbnail})` : 'none'
                }}
              >
                <div style={{ position: 'absolute', top: '2rem', right: '2rem' }}>
                   {item.client === 'YouTube' ? (
                     <div style={{ width: '40px', height: '40px', background: '#FF0000', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                       <div style={{ width: 0, height: 0, borderTop: '6px solid transparent', borderBottom: '6px solid transparent', borderLeft: '10px solid white', marginLeft: '2px' }}></div>
                     </div>
                   ) : (
                     <div style={{ width: '40px', height: '40px', background: 'linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <div style={{ width: '18px', height: '18px', border: '2px solid white', borderRadius: '5px', position: 'relative' }}>
                          <div style={{ width: '4px', height: '4px', border: '2px solid white', borderRadius: '50%', position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}></div>
                        </div>
                     </div>
                   )}
                </div>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '2px' }}>{cat.category}</span>
                <h3 style={{ fontSize: '1.6rem', marginTop: '0.5rem', fontWeight: 800 }}>{item.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{item.client}</p>
              </a>
            ))
          ))}
        </div>
      </div>
    </section>
  )
}

export default Portfolio
