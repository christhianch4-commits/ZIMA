import { useRef, useState } from 'react'
import { motion, useMotionValueEvent, useScroll, useSpring } from 'framer-motion'
import { useCopy } from '../i18n'
import { useReducedMotion } from '../useReducedMotion'

/** Four steps along one cyan line that fills as you read down the section. */
export default function Process() {
  const copy = useCopy()
  const steps = copy.process.steps
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })
  const [reached, setReached] = useState(-1)

  useMotionValueEvent(scrollYProgress, 'change', (value) => {
    setReached(Math.floor(value * (steps.length - 1) + 0.05))
  })

  return (
    <section id="proceso" className="border-t border-white/[0.06] py-24 md:py-32">
      <div className="mx-auto max-w-page px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 className="text-[clamp(1.9rem,4.2vw,3.25rem)] font-bold leading-[1.05] tracking-[-0.025em]">
            {copy.process.heading}
          </h2>
          <p className="mt-5 text-[1.05rem] leading-relaxed">{copy.process.body}</p>
        </div>

        <div ref={ref} className="relative mt-16">
          {/* Track: horizontal on wide screens, vertical on phones. */}
          <div aria-hidden="true" className="absolute left-[7px] top-2 h-[calc(100%-1rem)] w-px bg-white/10 md:left-0 md:top-[7px] md:h-px md:w-full" />
          <motion.div
            aria-hidden="true"
            style={reduced ? undefined : { scaleY: progress }}
            className="absolute left-[7px] top-2 h-[calc(100%-1rem)] w-px origin-top bg-aqua md:hidden"
          />
          <motion.div
            aria-hidden="true"
            style={reduced ? undefined : { scaleX: progress }}
            className="absolute left-0 top-[7px] hidden h-px w-full origin-left bg-aqua md:block"
          />

          <ol className="grid gap-12 md:grid-cols-4 md:gap-8">
            {steps.map((step, i) => {
              const on = reduced || i <= reached
              return (
                <li key={step.number} className="relative pl-10 md:pl-0 md:pt-12">
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-0.5 h-[15px] w-[15px] rounded-full border transition-colors duration-300 md:top-0 ${
                      on ? 'border-aqua bg-aqua' : 'border-white/25 bg-carbon'
                    }`}
                  />
                  <span className="font-display text-[0.95rem] font-bold text-aqua">{step.number}</span>
                  <h3 className="mt-2 text-[1.35rem] font-bold tracking-[-0.01em]">{step.title}</h3>
                  <p className="mt-3 text-[0.98rem] leading-relaxed">{step.body}</p>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
