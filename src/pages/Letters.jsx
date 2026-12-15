import { useState } from 'react'
import { Mail, MailOpen } from 'lucide-react'
import seed from '../data/letters'
import Notice from '../components/Notice'
import useItems from '../lib/useItems'
import { addItem } from '../lib/store'
// Letters can be written by anyone but never edited or deleted from the site (the database also blocks it).
export default function Letters() {
  const { items, loading, error, reload } = useItems('letter')
  const [cur, setCur] = useState(null); const [seen, setSeen] = useState({}); const [busy, setBusy] = useState(false); const [msg, setMsg] = useState('')
  const letters = items.length ? items.map(i => ({ id: i.id, ...i.data })) : seed
  const send = async e => {
    e.preventDefault(); const f = new FormData(e.target); const body = (f.get('body') || '').trim(); if (!body) return
    if (!window.confirm('Once sent, a letter cannot be edited. Send it?')) return
    setBusy(true); setMsg('')
    try { await addItem('letter', { title: f.get('title'), from: f.get('from'), tag: f.get('from') ? 'From ' + f.get('from') : 'Letter', body }); e.target.reset(); await reload() }
    catch { setMsg('Could not send. Try again.') }
    setBusy(false)
  }
  if (cur) return (<section className="wrap read"><article className="paper"><small>{cur.tag}</small><h1 className="serif">{cur.title}</h1>
    {cur.body.split('\n').filter(Boolean).map((t, i) => <p key={i}>{t}</p>)}{cur.handwritten && <p className="script">{cur.handwritten}</p>}
    <button className="btn green" onClick={() => setCur(null)}>Back to letters</button></article></section>)
  return (<section className="wrap"><h1 className="serif">Letters to You</h1><Notice />
    <details className="addbox"><summary className="btn green">Write a letter</summary>
      <form onSubmit={send} className="form"><input name="from" placeholder="From" required />
        <input name="title" list="titles" placeholder="Title, e.g. Open When You Miss Me" required />
        <datalist id="titles">{seed.map(l => <option key={l.id} value={l.title} />)}</datalist>
        <textarea name="body" rows="8" placeholder="Write your letter" required />
        <button className="btn lav" disabled={busy}>{busy ? 'Sending...' : 'Send letter'}</button>{msg && <p role="alert">{msg}</p>}</form></details>
    {error && <p role="alert">{error}</p>}{loading && <p>Loading...</p>}
    <div className="grid">{letters.map((l, i) => <button key={l.id} className={'env-card ' + (i % 2 ? 'lav' : 'green')} onClick={() => { setSeen({ ...seen, [l.id]: 1 }); setCur(l) }}>
      {seen[l.id] ? <MailOpen /> : <Mail />}<h2 className="serif">{l.title}</h2><small>{l.tag}</small></button>)}</div></section>)
}
