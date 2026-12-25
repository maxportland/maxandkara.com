import type { Card } from '../content/types.ts'

interface Props {
  card: Card
  open: boolean
  onOpen: () => void
}

export default function Envelope({ card, open, onOpen }: Props) {
  return (
    <div className="flex flex-col items-center gap-10">
      <div
        className={`envelope relative aspect-[3/2] w-[min(88vw,460px)] [perspective:1200px] ${open ? 'is-open' : ''}`}
      >
        {/* Back of envelope */}
        <div className="absolute inset-0 rounded-md bg-berry-dark shadow-2xl" />

        {/* Letter peeking out */}
        <div className="envelope-letter absolute inset-x-5 top-3 bottom-3 rounded-sm bg-paper shadow-md">
          <p className="mt-6 text-center font-script text-3xl text-berry">{card.cover.greeting}</p>
        </div>

        {/* Front pocket */}
        <div
          className="absolute inset-0 rounded-md bg-berry"
          style={{ clipPath: 'polygon(0 0, 50% 55%, 100% 0, 100% 100%, 0 100%)' }}
        />
        <div className="absolute inset-x-0 bottom-0 flex h-[32%] flex-col items-center justify-center text-cream">
          <span className="text-[10px] tracking-[0.3em] uppercase opacity-70">To</span>
          <span className="font-script text-2xl sm:text-3xl">{card.envelope.to}</span>
        </div>

        {/* Flap */}
        <div
          className="envelope-flap absolute inset-x-0 top-0 h-[58%] bg-berry"
          style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)', filter: 'brightness(1.08)' }}
        />

        {/* Wax seal */}
        <button
          type="button"
          onClick={onOpen}
          disabled={open}
          aria-label="Open the card"
          className={`absolute top-[58%] left-1/2 z-10 grid h-16 w-16 cursor-pointer -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-gold font-serif text-lg font-semibold text-berry-dark shadow-lg ring-4 ring-gold/40 transition duration-300 hover:scale-105 focus-visible:ring-cream focus-visible:outline-none ${open ? 'pointer-events-none scale-50 opacity-0' : ''}`}
        >
          M&amp;K
        </button>
      </div>

      <p className={`text-sm tracking-widest text-cream/70 uppercase transition-opacity ${open ? 'opacity-0' : ''}`}>
        Tap the seal to open
      </p>
    </div>
  )
}
