import React, {useEffect} from 'react'

export default function Modal({open, setOpen, data, index, setIndex}){
  useEffect(()=>{
    function onKey(e){
      if(!open) return
      if(e.key === 'Escape') setOpen(false)
      if(e.key === 'ArrowRight') setIndex((i)=> (i+1) % data.length)
      if(e.key === 'ArrowLeft') setIndex((i)=> (i-1 + data.length) % data.length)
    }
    window.addEventListener('keydown', onKey)
    return ()=> window.removeEventListener('keydown', onKey)
  },[open, setOpen, setIndex, data])

  if(!open) return null

  const item = data[index]

  return (
    <div id="modal" className="modal" aria-hidden={!open} onClick={(e)=>{ if(e.target.id==='modal') setOpen(false)}}>
      <div className="modal-content" role="dialog" aria-modal="true" aria-label="Virtual tour viewer">
        <button className="modal-close" aria-label="Close" onClick={()=>setOpen(false)}>✕</button>
        <div className="slider">
          <button className="slide-prev" aria-label="Previous" onClick={()=>setIndex((i)=> (i-1 + data.length) % data.length)}>◀</button>
          <div className="slide-frame">
            <img id="slideImage" src={item.src} alt={item.title} />
            <div id="slideCaption" className="slide-caption">{item.caption}</div>
          </div>
          <button className="slide-next" aria-label="Next" onClick={()=>setIndex((i)=> (i+1) % data.length)}>▶</button>
        </div>
      </div>
    </div>
  )
}
