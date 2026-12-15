import { useState } from 'react'
import seed from '../data/photos'
import memories from '../data/memories'
import Photo from '../components/Photo'
import Notice from '../components/Notice'
import useItems from '../lib/useItems'
import { addItem, updateItem, removeItem, uploadImage } from '../lib/store'
const CATS = ['First meeting', 'First date', 'Special outings', 'Candid moments', 'Favorites', 'Recent memories']
export default function Memories() {
  const { items, loading, error, reload } = useItems('photo')
  const [sel, setSel] = useState(null); const [edit, setEdit] = useState(null); const [busy, setBusy] = useState(false); const [msg, setMsg] = useState('')
  const photos = items.length ? items.map(i => ({ id: i.id, db: true, ...i.data })) : seed
  const add = async e => {
    e.preventDefault(); const f = new FormData(e.target); const file = f.get('file'); if (!file || !file.size) return
    setBusy(true); setMsg('')
    try {
      const src = await uploadImage(file)
      await addItem('photo', { src, alt: f.get('caption') || 'Our photo', caption: f.get('caption'), date: f.get('date'), category: f.get('category'), story: f.get('story') })
      e.target.reset(); await reload()
    } catch { setMsg('Upload failed. Try again.') }
    setBusy(false)
  }
  const save = async () => { await updateItem(sel.id, { src: sel.src, alt: edit.caption, caption: edit.caption, date: edit.date, category: edit.category, story: edit.story }); setSel(null); setEdit(null); reload() }
  const del = async () => { if (window.confirm('Delete this photo?')) { await removeItem(sel.id); setSel(null); reload() } }
  const open = p => { setSel(p); setEdit(p.db ? { caption: p.caption, date: p.date, category: p.category, story: p.story } : null) }
  return (<section className="wrap"><h1 className="serif">Our Memories</h1><Notice />
    <details className="addbox"><summary className="btn green">Add a photo</summary>
      <form onSubmit={add} className="form"><input name="file" type="file" accept="image/*" required aria-label="Photo" />
        <input name="caption" placeholder="Caption" /><input name="date" type="date" />
        <select name="category" aria-label="Category">{CATS.map(c => <option key={c}>{c}</option>)}</select>
        <textarea name="story" placeholder="The story behind it (optional)" rows="3" />
        <button className="btn lav" disabled={busy}>{busy ? 'Saving...' : 'Save photo'}</button>{msg && <p role="alert">{msg}</p>}</form></details>
    {error && <p role="alert">{error}</p>}{loading && <p>Loading...</p>}
    <div className="masonry">{photos.map((p, i) => <button key={p.id} className={'pol ' + (i % 2 ? 'lav' : 'green')} onClick={() => open(p)}>
      <Photo src={p.src} alt={p.alt} ratio={i % 3 ? '4/5' : '1/1'} /><b>{p.caption}</b><small>{p.date} {p.category && '· ' + p.category}</small></button>)}</div>
    <h2 className="serif">Timeline</h2>
    <ol className="timeline">{memories.map((m, i) => <li key={i} className={i % 2 ? 'lav' : 'green'}><small>{m.date}</small><h3 className="serif">{m.title}</h3><p>{m.text}</p></li>)}</ol>
    {sel && <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setSel(null)}><div className="lb" onClick={e => e.stopPropagation()}>
      <Photo src={sel.src} alt={sel.alt} />
      {edit ? <><input value={edit.caption || ''} onChange={e => setEdit({ ...edit, caption: e.target.value })} aria-label="Caption" />
        <input type="date" value={edit.date || ''} onChange={e => setEdit({ ...edit, date: e.target.value })} aria-label="Date" />
        <textarea rows="3" value={edit.story || ''} onChange={e => setEdit({ ...edit, story: e.target.value })} aria-label="Story" />
        <div className="row"><button className="btn green" onClick={save}>Save changes</button><button className="btn lav" onClick={del}>Delete</button></div></>
        : <><h3 className="serif">{sel.caption}</h3><small>{sel.date}</small>{sel.story && <p>{sel.story}</p>}</>}
      <button className="btn cream" onClick={() => setSel(null)}>Close</button></div></div>}</section>)
}
