import React from 'react'

export default function Hero(){
  return (
    <section id="hero" className="hero">
      <div className="hero-overlay">
        <div className="container hero-content">
          <h1>Inspire awareness of <span className="accent">Indian culture</span>, heritage, and monuments</h1>
          <p className="lead">Interactive learning, guided virtual tours, and curated content to help users learn and explore India's rich heritage.</p>
          <div className="hero-cta">
            <a className="btn primary" href="#tour" id="startTour">Start Virtual Tour</a>
            <a className="btn outline" href="#roles">Explore Roles</a>
          </div>
        </div>
      </div>

      {/* Decorative SVG wave — subtle, lightweight */}
      <svg className="hero-wave" viewBox="0 0 1200 120" preserveAspectRatio="none" style={{display:'block',width:'100%'}}>
        <path d="M0,0 C300,100 900,0 1200,80 L1200,120 L0,120 Z" fill="rgba(255,255,255,0.03)" />
      </svg>
    </section>
  )
}

