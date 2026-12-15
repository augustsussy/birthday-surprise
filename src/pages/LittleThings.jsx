import { useState } from 'react'
import things from '../data/littleThings'
export default function LittleThings() {
  const [f, setF] = useState({}); const [egg, setEgg] = useState(false)
  return (<section className="wrap"><h1 className="serif">Little Things About You</h1><div className="grid">
    {things.map((t, i) => <button key={i} className={'flip ' + (f[i] ? 'on' : '')} onClick={() => setF({ ...f, [i]: !f[i] })} aria-pressed={!!f[i]}>
      <span className={'face ' + (i % 2 ? 'lav' : 'green')}><h2 className="serif">{t.group}</h2><small>{t.front}</small></span>
      <span className={'face back ' + (i % 2 ? 'green' : 'lav')}><p>{t.back}</p></span></button>)}</div>
    <button className="egg" onClick={() => setEgg(!egg)} aria-label="A tiny surprise">{egg ? 'Replace this hidden message with your own.' : '·'}</button></section>)
}
