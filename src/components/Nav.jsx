import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { ROUTES } from '../App'
import config from '../data/config'
export default function Nav({ page, go }) {
  const [o, setO] = useState(false)
  const to = k => { go(k); setO(false) }
  return (<header className="nav"><button className="brand serif" onClick={() => to('home')}>{config.title}</button>
    <button className="burger" onClick={() => setO(!o)} aria-label="Menu">{o ? <X /> : <Menu />}</button>
    <nav className={o ? 'show' : ''}>{ROUTES.map(([k, l]) => <button key={k} className={page === k ? 'on' : ''} onClick={() => to(k)}>{l}</button>)}</nav></header>)
}
