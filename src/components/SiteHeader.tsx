import { Link } from 'react-router-dom'

export default function SiteHeader() {
  return (
    <header className="relative z-10 mx-auto flex max-w-5xl items-center justify-between px-4 py-6">
      <Link to="/" className="font-script text-3xl text-cream hover:text-gold">
        Max &amp; Kara
      </Link>
      <Link to="/" className="text-xs tracking-[0.3em] text-cream/70 uppercase hover:text-cream">
        All cards
      </Link>
    </header>
  )
}
