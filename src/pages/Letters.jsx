import { useState } from 'react'
import { Mail, MailOpen } from 'lucide-react'
import letters from '../data/letters'
export default function Letters() {
  const [cur, setCur] = useState(null); const [seen, setSeen] = useState({})
  if (cur) return (<section className="wrap read"><article className="paper"><small>{cur.tag}</small><h1 className="serif">{cur.title}</h1>
    {cur.body.split('\n\n').map((t, i) => <p key={i}>{t}</p>)}{cur.handwritten && <p className="script">{cur.handwritten}</p>}
    <button className="btn green" onClick={() => setCur(null)}>Back to letters</button></article></section>)
  return (<section className="wrap"><h1 className="serif">Letters to You</h1><div className="grid">
    {letters.map((l, i) => <button key={l.id} className={'env-card ' + (i % 2 ? 'lav' : 'green')} onClick={() => { setSeen({ ...seen, [l.id]: 1 }); setCur(l) }}>
      {seen[l.id] ? <MailOpen /> : <Mail />}<h2 className="serif">{l.title}</h2><small>{l.tag}</small></button>)}</div></section>)
}
