import { useState, useEffect } from 'react'
import config from './data/config'
import Gate from './components/Gate'
import Entrance from './components/Entrance'
import Nav from './components/Nav'
import Music from './components/Music'
import Home from './pages/Home'
import Memories from './pages/Memories'
import PhotoBooth from './pages/PhotoBooth'
import Letters from './pages/Letters'
import LittleThings from './pages/LittleThings'
import ToMore from './pages/ToMore'

export const ROUTES = [
  ['memories', 'Our Memories', Memories], ['booth', 'Our Photo Booth', PhotoBooth],
  ['letters', 'Letters to You', Letters], ['things', 'Little Things About You', LittleThings],
  ['more', 'To More Memories', ToMore]
]
export default function App() {
  const [unlocked, setUnlocked] = useState(!config.passwordEnabled)
  const [entered, setEntered] = useState(false)
  const [page, setPage] = useState('home')
  const [music, setMusic] = useState(false)
  useEffect(() => { window.scrollTo(0, 0) }, [page])
  if (!unlocked) return <Gate onUnlock={() => setUnlocked(true)} />
  if (!entered) return <Entrance onOpen={() => setEntered(true)} onMusic={() => setMusic(true)} />
  const Page = ROUTES.find(r => r[0] === page)?.[2]
  return (
    <>
      <Nav page={page} go={setPage} />
      <Music on={music} setOn={setMusic} />
      <main key={page} className="page">{Page ? <Page go={setPage} /> : <Home go={setPage} />}</main>
      <footer className="foot">{config.title}</footer>
    </>
  )
}
