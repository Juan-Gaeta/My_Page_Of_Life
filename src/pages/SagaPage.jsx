import { Link, useParams } from 'react-router-dom'
import PageSection from '../components/PageSection/PageSection'
import { getGameDetail } from '../data/games/gameDetails'
import { sagas } from '../data/games/sagasData'
import './SagaPage.css'

function SagaPage() {
  const { slug } = useParams()
  const saga = sagas.find((item) => item.slug === slug)

  if (!saga) {
    return (
      <main className="home">
        <PageSection
          id="saga-not-found"
          title="Saga not found"
          subtitle="This saga is not in the collection yet."
        >
          <Link className="saga-detail-back" to="/sagas">
            ← Browse all sagas
          </Link>
        </PageSection>
      </main>
    )
  }

  return (
    <main className="home">
      <PageSection
        id={`saga-${saga.slug}`}
        title={saga.title}
        subtitle={saga.intro}
      >
        <Link className="saga-detail-back" to="/sagas">
          ← All sagas
        </Link>

        <div className="saga-detail-cover">
          <img src={saga.image} alt={saga.imageAlt} />
          <div className="saga-detail-cover-label">
            A story across {saga.games.length} {saga.games.length === 1 ? 'game' : 'games'}
          </div>
        </div>

        <section className="saga-detail-games" aria-labelledby="saga-games-heading">
          <div className="saga-detail-games-heading">
            <p>THE COLLECTION</p>
            <h3 id="saga-games-heading">Games in this saga</h3>
          </div>

          <ol className="saga-detail-game-list">
            {saga.games.map((game, index) => {
              const gameDetail = getGameDetail(game.slug)

              return (
                <li className="saga-detail-game" key={game.slug}>
                  <span className="saga-detail-game-number" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="saga-detail-game-copy">
                    <h4>{game.title}</h4>
                    <p>{gameDetail ? gameDetail.genre : 'Game details coming soon'}</p>
                  </div>
                  {gameDetail ? (
                    <Link className="saga-detail-game-link" to={`/games/${game.slug}`}>
                      View game <span aria-hidden="true">→</span>
                    </Link>
                  ) : (
                    <span className="saga-detail-coming-soon">Details coming soon</span>
                  )}
                </li>
              )
            })}
          </ol>
        </section>
      </PageSection>
    </main>
  )
}

export default SagaPage
