import config from '../data/config'
import Photo from '../components/Photo'
export default function ToMore() {
  return (<section className="wrap more"><div className="polaroid"><Photo src={config.closingPhoto} alt="Closing photograph of us" /></div>
    <h1 className="serif">Our story isn't finished.</h1>
    <p>We've been together for 2 weeks since became partners, I am beyond happy and proud at the same time being with you each and everyday I am always hoping that we will reach our goals together, no one will get left behind. Lahat ay aangat! Not just me, not just you, but also the people around us. I always pray for something good, for something better, and for grace. I love you as much as you know, I love you the way who you are, Mahal na mahal kita, and on your birthday today, I would like to ask you to be the partner for life? This is not a proposal yet! Mag iipon muna ako HAHAHAHA. I just want you to be my partner for lifetime. Even in sickness or in wealth, sa hirap o ginhawa, sa sakit at sarap, at sa mundong laging inaapi ang mga mababait, mas pipiliin kong maging kaisang dibdib mo para mag spread ng goodvibes sa buong mundo. I LOVE YOU AND HAPPY BIRTHDAY JOLOOOOOOOOO!!</p>
    <p className="script sig">{config.signature}</p></section>)
}
