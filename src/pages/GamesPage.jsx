import { useLayoutEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import PageSection from '../components/PageSection/PageSection'
import GameCard from '../components/GameCard/GameCard'
import FeaturedGame from '../components/FeaturedGame/FeaturedGame'
import SagaCard from '../components/SagaCard/SagaCard'
import { sagas } from '../data/games/sagasData'
import { bloodborneFeatured, playedGames } from '../data/games/gamesData'

function GamesPage() {
  const location = useLocation()
  const restoredRef = useRef(false)

  useLayoutEffect(() => {
    if (restoredRef.current) return
    restoredRef.current = true

    const restoration = location.state
    if (typeof restoration?.restoreScrollY === 'number') {
      window.scrollTo({ top: restoration.restoreScrollY, behavior: 'instant' })
      document.getElementById(restoration.restoreFocusId)?.focus({ preventScroll: true })
    }
  }, [location.state])

  return (
    <main className="home">
      <PageSection
        id="games"
        title="Games"
        subtitle="My favorite series and video games."
      >
        <div className="game-ideas">
          <p className="game-ideas-intro">
              Every game has a story. Open its page to explore reviews, memories,
              and what makes it special.
          </p>

          <nav className="games-page-nav" aria-label="Game sections">
              <a href="#sagas">Sagas</a>
              <a href="#recommended">Recommended</a>
              <a href="#played">Games I’ve Played</a>
              <a href="#collection">Collection</a>
          </nav>

          <div className="games-featured-layout">
          <section className="games-page-group" id="recommended">
            <div className="games-page-group-heading">
              <h2>Recommended</h2>
              <Link className="games-page-group-link" to="/games/recommended">
                All picks <span aria-hidden="true">→</span>
              </Link>
            </div>
            <FeaturedGame {...bloodborneFeatured} />
          </section>

          <section className="games-page-group" id="sagas">
            <div className="games-page-group-heading">
              <h2>Sagas</h2>
              <Link className="games-page-group-link" to="/sagas">
                All sagas <span aria-hidden="true">→</span>
              </Link>
            </div>
            <div className="games-saga-preview-list">
              {sagas.slice(0, 2).map((saga) => (
                <SagaCard key={saga.slug} saga={saga} />
              ))}
            </div>
          </section>
          </div>

          <section className="games-page-group" id="played">
            <div className="games-page-group-heading">
              <h2>Games I’ve Played</h2>
              <Link className="games-page-group-link" to="/games/played">
                View all <span aria-hidden="true">→</span>
              </Link>
            </div>
            <div className="game-ideas-grid">
              {playedGames.slice(0, 6).map((game) => (
                <GameCard key={game.slug} {...game} />
              ))}
            </div>
          </section>

          <Link className="game-collection-banner" id="collection" to="/games/collection">
            <span className="game-collection-banner-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <circle cx="4" cy="6" r="1.2" fill="currentColor" />
                <circle cx="4" cy="12" r="1.2" fill="currentColor" />
                <circle cx="4" cy="18" r="1.2" fill="currentColor" />
                <path d="M9 6h11M9 12h11M9 18h11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </span>
            <strong className="game-collection-banner-title">Collection</strong>
            <span className="game-collection-banner-divider" aria-hidden="true" />
            <span className="game-collection-banner-copy">Browse every game by name</span>
            <span className="game-collection-banner-action">
              Open list <span aria-hidden="true">→</span>
            </span>
          </Link>
        </div>
      </PageSection>
    </main>
  )
}

export default GamesPage
