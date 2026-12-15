import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Header from './components/Header/Header'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import GamesPage from './pages/GamesPage'
import GameDetailPage from './pages/GameDetailPage'
import Footer from './components/Footer/Footer'
import SagaPage from './pages/SagaPage'
import {
  AllPicksPage,
  AllSagasPage,
  PlayedGamesPage,
  CollectionPage,
} from './pages/GameDirectoryPages'

function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about-me" element={<AboutPage />} />
        <Route path="/games" element={<GamesPage />} />
        <Route path="/games/recommended" element={<AllPicksPage />} />
        <Route path="/sagas" element={<AllSagasPage />} />
        <Route path="/games/played" element={<PlayedGamesPage />} />
        <Route path="/games/collection" element={<CollectionPage />} />
        <Route path="/games/:slug" element={<GameDetailPage />} />
        <Route path="/sagas/:slug" element={<SagaPage />} />
      </Routes>

      <Footer author="Carlos" year={2026}/>
    </BrowserRouter>
  )
}

export default App
