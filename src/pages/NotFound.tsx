import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-4 bg-pine-dark px-4 text-center text-cream">
      <p className="font-script text-4xl text-gold">Lost in the snow…</p>
      <p className="text-cream/70">We couldn't find that card.</p>
      <Link to="/cards" className="mt-2 rounded-full bg-cream px-5 py-2 text-sm font-medium text-pine-dark hover:bg-white">
        See all cards
      </Link>
    </div>
  )
}
