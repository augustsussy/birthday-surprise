import { ImageOff } from 'lucide-react'
import { useState } from 'react'
export default function Photo({ src, alt, ratio = '4/5' }) {
  const [bad, setBad] = useState(false)
  if (!src || bad) return <div className="ph" style={{ aspectRatio: ratio }} role="img" aria-label={alt}><ImageOff size={22} /><span>Photo coming soon</span></div>
  return <img className="photo" src={src} alt={alt} loading="lazy" style={{ aspectRatio: ratio }} onError={() => setBad(true)} />
}