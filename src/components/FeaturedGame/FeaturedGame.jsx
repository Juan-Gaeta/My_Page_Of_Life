import './FeaturedGame.css'
import GameDetailLink from '../GameDetailLink/GameDetailLink'

function FeaturedGame({ slug, image, imageAlt, title, description, genre, imagePosition = 'center' }) {
  return (
    <article className="featured-game">
      <div className="featured-game-copy">
        <p className="featured-game-kicker">Featured game</p>
        <h3>{title}</h3>
        <p>{description}</p>
        <div className="featured-game-meta">
          <span>Genre</span>
          <strong>{genre}</strong>
        </div>
        <GameDetailLink
          className="featured-game-link"
          slug={slug}
          source="featured"
          label={`View details for ${title}`}
        >
          View details <span aria-hidden="true">↗</span>
        </GameDetailLink>
      </div>
      <img src={image} alt={imageAlt} style={{ objectPosition: imagePosition }}/>
    </article>
  )
}

export default FeaturedGame
