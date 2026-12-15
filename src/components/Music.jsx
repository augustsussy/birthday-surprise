import { useRef, useEffect, useState } from 'react'
import { Volume2, VolumeX } from 'lucide-react'
import config from '../data/config'
export default function Music({ on, setOn }) {
  const a = useRef(null); const [ok, setOk] = useState(true)
  useEffect(() => { const el = a.current; if (!el) return; on ? el.play().catch(() => setOn(false)) : el.pause() }, [on])
  return (<>{ok && <audio ref={a} src={config.music} loop onError={() => setOk(false)} />}
    {ok && <button className="music" onClick={() => setOn(!on)} aria-label={on ? 'Mute music' : 'Play music'}>{on ? <Volume2 size={18} /> : <VolumeX size={18} />}</button>}</>)
}
