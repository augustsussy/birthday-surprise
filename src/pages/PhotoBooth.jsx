import { useState } from 'react'
import { strips as seed } from '../data/photos'
import Photo from '../components/Photo'
import Notice from '../components/Notice'
import useItems from '../lib/useItems'
import { addItem, removeItem, uploadImage } from '../lib/store'
async function download(s) {
  const W = 300, H = 230, pad = 20, n = s.frames.length, c = document.createElement('canvas')
  c.width = W + pad * 2; c.height = n * (H + pad) + pad + 70
  const x = c.getContext('2d'); x.fillStyle = s.layout === 'film' ? '#48533B' : '#E9E3D5'; x.fillRect(0, 0, c.width, c.height)
  for (let i = 0; i < n; i++) {
    const y = pad + i * (H + pad); x.fillStyle = '#B7A4D5'; x.fillRect(pad, y, W, H)
    if (s.frames[i]) await new Promise(r => { const im = new Image(); im.crossOrigin = 'anonymous'; im.onload = () => { const k = Math.max(W / im.width, H / im.height); const w = im.width * k, h = im.height * k; x.save(); x.beginPath(); x.rect(pad, y, W, H); x.clip(); x.drawImage(im, pad + (W - w) / 2, y + (H - h) / 2, w, h); x.restore(); r() }; im.onerror = r; im.src = s.frames[i] })
  }
  x.fillStyle = s.layout === 'film' ? '#F5F0E6' : '#48533B'; x.font = '18px serif'; x.fillText([s.caption, s.date].filter(Boolean).join('  '), pad, c.height - 30)
  const a = document.createElement('a'); a.download = 'photostrip.png'; a.href = c.toDataURL('image/png'); a.click()
}
export default function PhotoBooth() {
  const { items, loading, error, reload } = useItems('strip'); const [busy, setBusy] = useState(false); const [msg, setMsg] = useState('')
  const strips = items.length ? items.map(i => ({ id: i.id, db: true, ...i.data })) : seed
  const add = async e => {
    e.preventDefault(); const f = new FormData(e.target); const files = f.getAll('files').filter(x => x.size).slice(0, 4)
    if (files.length < 3) { setMsg('Pick 3 or 4 photos.'); return }
    setBusy(true); setMsg('')
    try {
      const frames = []; for (const file of files) frames.push(await uploadImage(file))
      await addItem('strip', { frames, layout: f.get('layout'), caption: f.get('caption'), date: f.get('date') })
      e.target.reset(); await reload()
    } catch { setMsg('Upload failed. Try again.') }
    setBusy(false)
  }
  const del = async id => { if (window.confirm('Delete this strip?')) { await removeItem(id); reload() } }
  return (<section className="wrap"><h1 className="serif">Our Photo Booth</h1><Notice />
    <details className="addbox"><summary className="btn green">Make a new strip</summary>
      <form onSubmit={add} className="form"><input name="files" type="file" accept="image/*" multiple required aria-label="3 or 4 photos" />
        <select name="layout" aria-label="Layout"><option value="classic">Classic cream</option><option value="film">Film green</option></select>
        <input name="caption" placeholder="Caption" /><input name="date" type="date" />
        <button className="btn lav" disabled={busy}>{busy ? 'Saving...' : 'Save strip'}</button>{msg && <p role="alert">{msg}</p>}</form></details>
    {error && <p role="alert">{error}</p>}{loading && <p>Loading...</p>}
    <div className="strips">{strips.map(s => <figure key={s.id} className={'strip ' + s.layout}>
      {s.frames.map((f, i) => <Photo key={i} src={f} alt={`${s.caption || 'Photo strip'}, frame ${i + 1}`} ratio="4/3" />)}
      <figcaption className="script">{s.caption}<small>{s.date}</small></figcaption>
      <button className="btn lav" onClick={() => download(s)}>Download strip</button>
      {s.db && <button className="btn cream" onClick={() => del(s.id)}>Delete</button>}</figure>)}</div></section>)
}
