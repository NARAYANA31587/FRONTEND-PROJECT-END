import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Roles from './components/Roles'
import Tour from './components/Tour'
import './app.css'

export default function App(){
  return (
    <div className="app-root">
      <Header />
      <main>
        <Hero />
        <About />
        <Roles />
        <Tour />
      </main>
      <footer className="site-footer">
        <div className="container footer-inner">
          <p>© FEDF-PS05 — Inspire Indian Heritage • Built with ❤️ for learning and exploration</p>
          <p className="muted small">Role examples: Admin, Cultural Enthusiast, Content Creator, Tour Guide</p>
        </div>
      </footer>
    </div>
  )
}
