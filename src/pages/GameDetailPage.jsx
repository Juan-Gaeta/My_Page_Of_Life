import { useLayoutEffect, useRef } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import GameDetail from '../components/GameDetail/GameDetail'
import { getGameDetail } from '../data/games/gameDetails'
import './GameDetailPage.css'

function GameDetailPage() {
  const { slug } = useParams()
  const location = useLocation()
  const mainRef = useRef(null)
  const selectedGame = getGameDetail(slug)
  const returnState = {
    restoreScrollY: location.state?.returnScrollY,
    restoreFocusId: location.state?.returnFocusId,
  }

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    mainRef.current?.focus({ preventScroll: true })
  }, [slug])

  return (
    <main className="home game-detail-page" ref={mainRef} tabIndex={-1} aria-labelledby="game-page-title">
      <div className="game-detail-page-inner">
        <div className="game-detail-page-navigation">
          <Link to="/games" state={returnState}>
            <span aria-hidden="true">←</span> Back to games
          </Link>
          <span>My library</span>
        </div>
        {selectedGame ? (
          <GameDetail game={selectedGame} titleId="game-page-title" />
        ) : (
          <section className="game-detail-page-empty">
            <p>This story isn't in the collection yet.</p>
            <h1 id="game-page-title">Game not found</h1>
            <p>Return to the library and choose one of the available games.</p>
          </section>
        )}
        <Link className="game-detail-page-back" to="/games" state={returnState}>
          <span aria-hidden="true">←</span> Keep exploring my collection
        </Link>
      </div>
    </main>
  )
}

export default GameDetailPage
