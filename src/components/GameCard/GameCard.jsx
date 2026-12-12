import './GameCard.css'
import GameDetailLink from '../GameDetailLink/GameDetailLink'

function GameCard({ slug, image, imageAlt, title, description }) {
  return (
    <article className="game-card">
      <div className="game-card-image">
        <img src={image} alt={imageAlt} />
      </div>
      <div className="game-card-body">
        <p className="game-card-kicker">Game card</p>
        <h3>{title}</h3>
        <p>{description}</p>
        <GameDetailLink slug={slug} source="card" label={`View details for ${title}`}>
          View details <span aria-hidden="true">↗</span>
        </GameDetailLink>
      </div>
    </article>
  )
}

export default GameCard
