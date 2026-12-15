import PageSection from '../components/PageSection/PageSection'
import FeaturedGame from '../components/FeaturedGame/FeaturedGame'
import GameCard from '../components/GameCard/GameCard'
import GameCollection from '../components/GameCollection/GameCollection'
import SagaCard from '../components/SagaCard/SagaCard'
import { sagas } from '../data/games/sagasData'
import { games, playedGames, recommendedGames } from '../data/games/gamesData'

function DirectoryPage({ id, title, subtitle, children }) {
  return (
    <main className="home">
      <PageSection id={id} title={title} subtitle={subtitle}>
        {children}
      </PageSection>
    </main>
  )
}

export function AllPicksPage() {
  return (
    <DirectoryPage
      id="all-picks"
      title="All Picks"
      subtitle="Games I recommend and want to remember."
    >
      <div className="game-ideas-grid">
        {recommendedGames.map((game) => (
          <FeaturedGame key={game.slug} {...game} />
        ))}
      </div>
    </DirectoryPage>
  )
}

export function AllSagasPage() {
  return (
    <DirectoryPage
      id="all-sagas"
      title="All Sagas"
      subtitle="Explore the game series in my collection."
    >
      <div className="saga-directory-list">
        {sagas.map((saga) => (
          <SagaCard key={saga.slug} saga={saga} />
        ))}
      </div>
    </DirectoryPage>
  )
}

export function PlayedGamesPage() {
  return (
    <DirectoryPage
      id="played-games"
      title="Games I’ve Played"
      subtitle="A growing list of games I’ve played and enjoyed."
    >
      <div className="game-ideas-grid">
        {playedGames.map((game) => (
          <GameCard key={game.slug} {...game} />
        ))}
      </div>
    </DirectoryPage>
  )
}

export function CollectionPage() {
  return (
    <DirectoryPage
      id="game-collection-page"
      title="My Collection"
      subtitle="Browse every game by name."
    >
      <GameCollection games={games} />
    </DirectoryPage>
  )
}
