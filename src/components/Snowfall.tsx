import { useState } from 'react'

interface Flake {
  kind: 'dot' | 'crystal' | 'sheep'
  left: number
  size: number
  duration: number
  delay: number
  drift: number
  opacity: number
  /** Tumble: rotation axis and seconds per full turn (crystals and sheep). */
  axis: [number, number, number]
  spin: number
}

const rand = (min: number, max: number) => min + Math.random() * (max - min)

// Per-kind ranges: [min, max] for size (px), fall duration (s) and opacity.
const RANGES: Record<Flake['kind'], { size: [number, number]; duration: [number, number]; opacity: [number, number] }> = {
  dot: { size: [2, 6], duration: [9, 21], opacity: [0.35, 0.9] },
  crystal: { size: [8, 30], duration: [12, 26], opacity: [0.45, 0.9] },
  // The PNG has ~20% transparent padding per side, so the visible sheep is ~60% of this size.
  sheep: { size: [40, 76], duration: [16, 30], opacity: [0.85, 1] },
}

function makeFlakes(counts: Record<Flake['kind'], number>): Flake[] {
  const make = (kind: Flake['kind']): Flake => {
    const r = RANGES[kind]
    return {
      kind,
      left: rand(0, 100),
      size: rand(...r.size),
      duration: rand(...r.duration),
      delay: -rand(0, 30),
      drift: rand(-60, 60),
      opacity: rand(...r.opacity),
      axis: [rand(-1, 1), rand(-1, 1), rand(0.2, 0.6)],
      spin: rand(3, 9) * (Math.random() < 0.5 ? -1 : 1),
    }
  }
  return (Object.keys(counts) as Flake['kind'][]).flatMap((kind) =>
    Array.from({ length: counts[kind] }, () => make(kind)),
  )
}

/** Six-armed snowflake: each arm has a pair of side branches. */
function Crystal() {
  return (
    <svg viewBox="-12 -12 24 24" className="h-full w-full" fill="none" stroke="white" strokeWidth={1.3} strokeLinecap="round">
      {[0, 60, 120, 180, 240, 300].map((deg) => (
        <g key={deg} transform={`rotate(${deg})`}>
          <path d="M0 0V-11M0 -6.5L-3 -9.5M0 -6.5L3 -9.5M0 -3L-2 -5M0 -3L2 -5" />
        </g>
      ))}
    </svg>
  )
}

interface Props {
  dots?: number
  crystals?: number
  sheep?: number
}

export default function Snowfall({ dots = 40, crystals = 28, sheep = 16 }: Props) {
  const [flakes] = useState(() => makeFlakes({ dot: dots, crystal: crystals, sheep }))

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden">
      {flakes.map((f, i) => (
        <span
          key={i}
          className="snowflake"
          style={
            {
              left: `${f.left}%`,
              width: f.size,
              height: f.size,
              opacity: f.opacity,
              animationDuration: `${f.duration}s`,
              animationDelay: `${f.delay}s`,
              '--drift': `${f.drift}px`,
            } as React.CSSProperties
          }
        >
          {f.kind === 'dot' ? (
            <span className="block h-full w-full rounded-full bg-white" />
          ) : (
            <span
              className={`snowflake-tumble block h-full w-full ${f.kind === 'sheep' ? 'is-sheep' : ''}`}
              style={
                {
                  animationDuration: `${Math.abs(f.spin)}s`,
                  animationDirection: f.spin < 0 ? 'reverse' : 'normal',
                  '--ax': f.axis[0],
                  '--ay': f.axis[1],
                  '--az': f.axis[2],
                } as React.CSSProperties
              }
            >
              {f.kind === 'sheep' ? (
                <img src="/santa-sheep.png" alt="" draggable={false} className="h-full w-full" />
              ) : (
                <Crystal />
              )}
            </span>
          )}
        </span>
      ))}
    </div>
  )
}
