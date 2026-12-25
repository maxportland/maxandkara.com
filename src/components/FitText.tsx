import { useLayoutEffect, useRef } from 'react'

interface Props {
  text: string
  /** Largest font size in px (used when the text fits on one line). */
  max?: number
  /** Smallest font size in px before the text is allowed to wrap. */
  min?: number
  className?: string
}

/**
 * Single-line text that shrinks (max → min px) to fit its width, and wraps only if it still
 * overflows at the minimum size. Re-fits on resize and once web fonts finish loading.
 */
export default function FitText({ text, max = 20, min = 14, className = '' }: Props) {
  const ref = useRef<HTMLSpanElement>(null)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    let width = -1
    const fit = () => {
      // Only width affects the result; skip the RO callbacks caused by our own height changes.
      if (el.clientWidth === width) return
      width = el.clientWidth
      el.style.whiteSpace = 'nowrap'
      let size = max
      el.style.fontSize = `${size}px`
      while (size > min && el.scrollWidth > el.clientWidth) {
        size -= 0.5
        el.style.fontSize = `${size}px`
      }
      if (el.scrollWidth > el.clientWidth) el.style.whiteSpace = 'normal'
    }
    const refit = () => {
      width = -1
      fit()
    }
    refit()
    const observer = new ResizeObserver(fit)
    observer.observe(el)
    let alive = true
    document.fonts?.ready.then(() => alive && refit())
    return () => {
      alive = false
      observer.disconnect()
    }
  }, [text, max, min])

  return (
    <span ref={ref} className={`block overflow-hidden leading-tight ${className}`} style={{ fontSize: max }}>
      {text}
    </span>
  )
}
