import { motion, useScroll, useTransform } from 'framer-motion'
import { useReducedMotion } from '../useReducedMotion'

/**
 * The brand's kinetic lines: a bundle of cyan signals that gathers and then
 * fans out to the right, the way scattered visits turn into customers. They
 * draw once on load (CSS, so it plays from the prerendered HTML) and drift
 * slightly with scroll.
 */
const LINES = Array.from({ length: 11 }, (_, i) => {
  const t = i / 10
  const y0 = 820 - i * 14
  const c1 = `${360 + i * 6} ${760 - i * 34}`
  const c2 = `${600 - i * 8} ${330 + i * 6}`
  const y1 = 40 + i * 66
  return {
    d: `M -40 ${y0} C ${c1}, ${c2}, 1080 ${y1}`,
    width: i === 5 ? 1.8 : 1 + (1 - Math.abs(t - 0.5) * 2) * 0.5,
    delay: 180 + i * 70,
  }
})

export default function KineticLines() {
  const reduced = useReducedMotion()
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 900], [0, reduced ? 0 : 140])

  return (
    <motion.div aria-hidden="true" style={{ y }} className="pointer-events-none absolute inset-0">
      <svg
        viewBox="0 0 1000 860"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
      >
        <defs>
          <linearGradient id="kl-stroke" x1="0" y1="0" x2="1000" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#00CED1" stopOpacity="0" />
            <stop offset="0.38" stopColor="#00CED1" stopOpacity="0.15" />
            <stop offset="0.72" stopColor="#00CED1" stopOpacity="0.75" />
            <stop offset="1" stopColor="#00CED1" stopOpacity="0.2" />
          </linearGradient>
          <linearGradient id="kl-pulse" x1="0" y1="0" x2="1000" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0.3" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="0.75" stopColor="#FFFFFF" stopOpacity="0.9" />
            <stop offset="1" stopColor="#FFFFFF" stopOpacity="0.3" />
          </linearGradient>
        </defs>

        {LINES.map((line, i) => (
          <path
            key={i}
            d={line.d}
            pathLength={1}
            fill="none"
            stroke="url(#kl-stroke)"
            strokeWidth={line.width}
            className="draw"
            style={{ ['--d' as string]: `${line.delay}ms` }}
          />
        ))}

        {/* Three of the lines carry a travelling pulse once drawn. */}
        {[2, 5, 8].map((index, n) => (
          <path
            key={`p${index}`}
            d={LINES[index].d}
            pathLength={1}
            fill="none"
            stroke="url(#kl-pulse)"
            strokeWidth={2}
            strokeLinecap="round"
            className="travel"
            style={{ ['--d' as string]: `${2200 + n * 1700}ms` }}
          />
        ))}
      </svg>
    </motion.div>
  )
}
