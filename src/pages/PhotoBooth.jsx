import { strips } from '../data/photos'
import Photo from '../components/Photo'
// Download renders the strip to a PNG with canvas (works with local images).
async function download(s) {
  const W = 300, H = 230, pad = 20, n = s.frames.length, c = document.createElement('canvas')
  c.width = W + pad * 2; c.height = n * (H + pad) + pad + 70
  const x = c.getContext('2d'); x.fillStyle = s.layout === 'film' ? '#48533B' : '#E9E3D5'; x.fillRect(0, 0, c.width, c.height)
  for (let i = 0; i < n; i++) {
    const y = pad + i * (H + pad); x.fillStyle = '#B7A4D5'; x.fillRect(pad, y, W, H)
    if (s.frames[i]) await new Promise(r => { const im = new Image(); im.onload = () => { x.drawImage(im, pad, y, W, H); r() }; im.onerror = r; im.src = s.frames[i] })
  }
  x.fillStyle = s.layout === 'film' ? '#F5F0E6' : '#48533B'; x.font = '18px serif'; x.fillText(s.caption + '  ' + s.date, pad, c.height - 30)
  const a = document.createElement('a'); a.download = s.id + '.png'; a.href = c.toDataURL('image/png'); a.click()
}
export default function PhotoBooth() {
  return (<section className="wrap"><h1 className="serif">Our Photo Booth</h1>
    <div className="strips">{strips.map(s => <figure key={s.id} className={'strip ' + s.layout}>
      {s.frames.map((f, i) => <Photo key={i} src={f} alt={`${s.caption}, frame ${i + 1}`} ratio="4/3" />)}
      <figcaption className="script">{s.caption}<small>{s.date}</small></figcaption>
      <button className="btn lav" onClick={() => download(s)}>Download strip</button></figure>)}</div></section>)
}
