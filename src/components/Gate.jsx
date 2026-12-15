import { useState } from 'react'
import config from '../data/config'
export default function Gate({ onUnlock }) {
  const [v, setV] = useState(''); const [err, setErr] = useState(false)
  const submit = () => v === config.password ? onUnlock() : setErr(true)
  return (<div className="split full"><div className="half green"><div className="card-c">
    <h1 className="serif">Before you enter...</h1><p>{config.passwordHint}</p>
    <input aria-label="Password" type="password" value={v} onChange={e => { setV(e.target.value); setErr(false) }} onKeyDown={e => e.key === 'Enter' && submit()} />
    <button className="btn lav" onClick={submit}>Enter</button>{err && <p role="alert">Not quite. Try again.</p>}
  </div></div><div className="half lav" aria-hidden="true" /></div>)
}
