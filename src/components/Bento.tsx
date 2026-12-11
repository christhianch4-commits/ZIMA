import { useRef, type ElementType, type PointerEvent, type ReactNode } from 'react'
import { useInView } from 'framer-motion'

type Tone = 'plain' | 'aqua' | 'dots' | 'feature'

const TONES: Record<Tone, string> = {
  plain: 'bg-surface border-white/[0.07]',
  aqua: 'bg-aqua border-aqua text-ink',
  dots: 'dot-grid bg-dots border-white/[0.07]',
  // Deep teal into carbon. Dark in both themes, so it leads the page either way.
  feature: 'theme-dark bg-ink border-white/[0.08]',
}

interface TileProps {
  children: ReactNode | ((inView: boolean) => ReactNode)
  className?: string
  tone?: Tone
  as?: ElementType
  id?: string
}

/**
 * One cell of a bento grid. A soft cyan light follows the pointer on devices
 * that can hover, and children learn when the tile first comes into view so
 * their small illustrations can start.
 */
export function Tile({ children, className = '', tone = 'plain', as: Tag = 'div', id }: TileProps) {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-12% 0px' })

  function onPointerMove(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== 'mouse') return
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--x', `${event.clientX - rect.left}px`)
    el.style.setProperty('--y', `${event.clientY - rect.top}px`)
  }

  return (
    <Tag
      ref={ref}
      id={id}
      onPointerMove={onPointerMove}
      data-in={inView ? '' : undefined}
      className={`tile group relative isolate overflow-hidden rounded-[1.75rem] border ${TONES[tone]} ${className}`}
    >
      {tone !== 'aqua' && <span aria-hidden="true" className="tile-glow" />}
      {typeof children === 'function' ? children(inView) : children}
    </Tag>
  )
}

/** Big heading on the left, the short explanation sitting on its baseline. */
export function SectionHead({ heading, body }: { heading: string; body: string }) {
  return (
    <div className="grid gap-5 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:items-end md:gap-12">
      <h2 className="text-[clamp(2.1rem,5vw,4rem)] font-extrabold leading-[0.98] tracking-[-0.035em]">
        {heading}
      </h2>
      <p className="max-w-md text-[1.05rem] leading-relaxed md:pb-1.5">{body}</p>
    </div>
  )
}
