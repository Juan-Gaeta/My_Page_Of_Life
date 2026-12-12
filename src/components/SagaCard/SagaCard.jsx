import { Link } from 'react-router-dom'
import '../FeaturedGame/FeaturedGame.css'

function SagaCard({ saga }) {
    return (
        <article className="featured-game saga-card">
            <div className="featured-game-copy">
                <p className="featured-game-kicker">Saga</p>
                <h3>{saga.title}</h3>
                <p>{saga.intro}</p>
                <Link className="featured-game-link" to={`/sagas/${saga.slug}`}>Explore this saga</Link>
            </div>
            <img src={saga.image} alt={saga.imageAlt} />
        </article>
    )
}

export default SagaCard