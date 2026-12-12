import PageSection from '../components/PageSection/PageSection'
import { sagas } from '../data/games/sagasData'

function SagaPage() {
  const saga = sagas[0]

  return (
    <main className="home">
      <PageSection id="hollow-knight-saga" title={saga.title} subtitle={saga.intro}>
        <ul>
          {saga.games.map((game) => (
            <li key={game.slug}>{game.title}</li>
          ))}
        </ul>
      </PageSection>
    </main>
  )
}

export default SagaPage