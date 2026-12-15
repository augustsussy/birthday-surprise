import { ROUTES } from '../App'
import config from '../data/config'
import Photo from '../components/Photo'
export default function Home({ go }) {
  const blurbs = ['Photos and the stories behind them', 'Strips from our own booth', 'Words to open when you need them', 'Small things I notice', 'What comes next']
  return (<>
    <section className="hero"><div className="hero-l green"><p className="script">{config.title}</p><h1 className="serif">{config.greeting}</h1><p>{config.intro}</p></div>
      <div className="hero-r lav"><div className="polaroid"><Photo src={config.featuredPhoto} alt="Featured photograph of us" /><span className="script">Bubbaaa</span></div></div></section>
    <section className="cards">{ROUTES.map(([k, l], i) => <button key={k} className={'pcard ' + (i % 2 ? 'lav' : 'green')} onClick={() => go(k)}><h2 className="serif">{l}</h2><p>{blurbs[i]}</p></button>)}</section></>)
}
