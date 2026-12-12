import { useLayoutEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import PageSection from '../components/PageSection/PageSection'
import GameCard from '../components/GameCard/GameCard'
import FeaturedGame from '../components/FeaturedGame/FeaturedGame'
import GameCollection from '../components/GameCollection/GameCollection'
import SagaCard from '../components/SagaCard/SagaCard'
import { sagas } from '../data/games/sagasData'
import { games, bloodborneFeatured, highOnLifeCard, minecraftFeatured, gtaViCardFeatured, hkCardFeatured, zmmCardFeatured } from '../data/games/gamesData'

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

          <div className="game-ideas-grid">
            <SagaCard saga= {sagas[0]} />
            <GameCard {...highOnLifeCard} />
            <FeaturedGame {...bloodborneFeatured} />
            <FeaturedGame {...minecraftFeatured} />
            <FeaturedGame {...gtaViCardFeatured} />
            <FeaturedGame {...hkCardFeatured} />
            <FeaturedGame {...zmmCardFeatured} />
          </div>
          <GameCollection games={games} />
        </div>
      </PageSection>
    </main>
  )
}

export default GamesPage
