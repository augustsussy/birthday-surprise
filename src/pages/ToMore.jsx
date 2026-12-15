import config from '../data/config'
import Photo from '../components/Photo'
export default function ToMore() {
  return (<section className="wrap more"><div className="polaroid"><Photo src={config.closingPhoto} alt="Closing photograph of us" /></div>
    <h1 className="serif">Our story isn't finished.</h1>
    <p>Closing birthday message goes here.</p><p>A short note of appreciation goes here.</p><p>Something about the memories still to come goes here.</p>
    <p className="script sig">{config.signature}</p></section>)
}
