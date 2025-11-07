import React, {useState} from 'react'

export default function Header(){
  const [open, setOpen] = useState(false)
  return (
    <header className="site-header" style={{backdropFilter:'blur(6px)'}}>
      <div className="container header-inner">
        <a className="brand" href="#">
          <span style={{display:'inline-flex',alignItems:'center',gap:10}}>
            <span style={{width:36,height:36,display:'inline-block',borderRadius:10,background:'linear-gradient(90deg,var(--accent-1),var(--accent-2))',boxShadow:'0 8px 24px rgba(255,111,97,0.12)'}} aria-hidden></span>
            FEDF-PS05
          </span>
        </a>
        <nav className="nav">
          <button className="nav-toggle" aria-label="open menu" onClick={()=>setOpen(!open)}>☰</button>
          <ul className="nav-list" style={{display: open ? 'flex' : ''}}>
            <li><a href="#hero">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#roles">Roles</a></li>
            <li><a href="#tour">Virtual Tour</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
      </div>
    </header>
  )
}

