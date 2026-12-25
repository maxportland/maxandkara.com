import { Navigate, Route, Routes } from 'react-router-dom'
import { cards } from './content/cards.ts'
import CardPage from './pages/CardPage.tsx'
import Home from './pages/Home.tsx'
import NotFound from './pages/NotFound.tsx'

export default function App() {
  return (
    <Routes>
      {/* With only one card for now, the home page opens the newest card (cards are newest first). */}
      <Route path="/" element={<Navigate to={`/cards/${cards[0].slug}`} replace />} />
      <Route path="/cards" element={<Home />} />
      <Route path="/cards/:slug" element={<CardPage />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
