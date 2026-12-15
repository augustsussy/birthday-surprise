import { useState } from 'react'
import photos from '../data/photos'
import memories from '../data/memories'
import Photo from '../components/Photo'
export default function Memories() {
  const [sel, setSel] = useState(null)
  return (<section className="wrap"><h1 className="serif">Our Memories</h1>
    <div className="masonry">{photos.map((p, i) => <button key={p.id} className={'pol ' + (i % 2 ? 'lav' : 'green')} onClick={() => setSel(p)}>
      <Photo src={p.src} alt={p.alt} ratio={i % 3 ? '4/5' : '1/1'} /><b>{p.caption}</b><small>{p.date} · {p.category}</small></button>)}</div>
    <h2 className="serif">Timeline</h2>
    <ol className="timeline">{memories.map((m, i) => <li key={i} className={i % 2 ? 'lav' : 'green'}><small>{m.date}</small><h3 className="serif">{m.title}</h3><p>{m.text}</p></li>)}</ol>
    {sel && <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setSel(null)}><div className="lb" onClick={e => e.stopPropagation()}>
      <Photo src={sel.src} alt={sel.alt} /><h3 className="serif">{sel.caption}</h3><small>{sel.date}</small>{sel.story && <p>{sel.story}</p>}
      <button className="btn lav" onClick={() => setSel(null)}>Close</button></div></div>}</section>)
}
