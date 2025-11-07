import React, {useState} from 'react'
import Modal from './Modal'

const tourData = [
  {src: 'https://images.unsplash.com/photo-1549893076-6e1a7d6f4f53?w=1600&q=80&auto=format&fit=crop', title: 'Taj Mahal — Agra', caption: 'A symbol of love and fine Mughal architecture.'},
  {src: 'https://images.unsplash.com/photo-1585567124006-0f2f0b3f1d4b?w=1600&q=80&auto=format&fit=crop', title: 'Red Fort — Delhi', caption: 'A historic fort and UNESCO World Heritage site.'},
  {src: 'https://images.unsplash.com/photo-1586168033254-89d53d34ae53?w=1600&q=80&auto=format&fit=crop', title: 'Qutub Minar — Delhi', caption: 'Tower of victory with intricate stonework.'},
  {src: 'https://images.unsplash.com/photo-1561037404-61f1ecaf1e7b?w=1600&q=80&auto=format&fit=crop', title: 'Hawa Mahal — Jaipur', caption: 'The Palace of Winds with its many windows.'}
]

export default function Tour(){
  const [open, setOpen] = useState(false)
  const [index, setIndex] = useState(0)

  function openAt(i){ setIndex(i); setOpen(true) }

  return (
    <section id="tour" className="tour">
      <div className="container">
        <h2>Virtual Tour — Featured Monuments</h2>
        <p className="muted">Click any monument card to open the immersive virtual tour slider.</p>

        <div className="grid tour-grid">
          {tourData.map((t,i)=> (
            <div key={i} className="tour-card" onClick={()=>openAt(i)}>
              <img src={t.src} alt={t.title} />
              <h4>{t.title.split('—')[0].trim()}</h4>
              <p>{t.caption}</p>
            </div>
          ))}
        </div>
      </div>
      <Modal open={open} setOpen={setOpen} data={tourData} index={index} setIndex={setIndex} />
    </section>
  )
}
