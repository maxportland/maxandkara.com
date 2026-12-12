import { Route, Routes } from 'react-router-dom'
import CardPage from './pages/CardPage.tsx'
import Home from './pages/Home.tsx'
import NotFound from './pages/NotFound.tsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/cards/:slug" element={<CardPage />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
