import { useState } from 'react'
import config from '../data/config'
export default function Entrance({ onOpen, onMusic }) {
  const [open, setOpen] = useState(false)
  const go = () => { if (open) return; setOpen(true); onMusic(); setTimeout(onOpen, 1500) }
  return (<div className="split full">
    <div className="half green" /><div className="half lav" />
    <div className="entr">
      <h1 className="serif">Before you enter...</h1>
      <p className="script">I made a little something for you.</p>
      <button className={'env' + (open ? ' open' : '')} onClick={go} aria-label="Open your surprise">
        <span className="flap" /><span className="letter">{config.greeting}</span><span className="pocket" />
      </button>
      <button className="btn cream" onClick={go}>Open Your Surprise</button>
      <small>Wishing you the happiest of birthdays.</small>
    </div></div>)
}
