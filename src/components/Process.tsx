import { useRef, useState } from 'react'
import { useMotionValueEvent, useScroll } from 'framer-motion'
import { SectionHead, Tile } from './Bento'
import { useCopy } from '../i18n'
import { useReducedMotion } from '../useReducedMotion'

/** Four steps as four tiles. Each one lights up as the reader gets to it. */
export default function Process() {
  const copy = useCopy()
  const steps = copy.process.steps
  const ref = useRef<HTMLOListElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 60%'] })
  const [reached, setReached] = useState(-1)

  useMotionValueEvent(scrollYProgress, 'change', (value) => {
    setReached(Math.floor(value * (steps.length - 1) + 0.05))
  })

  return (
    <section id="proceso" className="py-24 md:py-32">
      <div className="mx-auto max-w-page px-4 sm:px-8">
        <SectionHead heading={copy.process.heading} body={copy.process.body} />

        <ol ref={ref} className="mt-12 grid gap-3 sm:grid-cols-2 md:mt-16 md:gap-4 lg:grid-cols-4">
          {steps.map((step, i) => {
            const on = reduced || i <= reached
            return (
              <Tile as="li" key={step.number} className="flex min-h-[17rem] flex-col p-7">
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-1 origin-left bg-aqua transition-transform duration-700 ease-out ${
                    on ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
                <span
                  className={`step-number font-display text-[4.5rem] font-extrabold leading-none tracking-[-0.05em] transition-colors duration-500 ${
                    on ? 'is-on' : ''
                  }`}
                >
                  {step.number}
                </span>
                <h3 className="mt-auto pt-8 text-[1.4rem] font-bold tracking-[-0.015em]">{step.title}</h3>
                <p className="mt-3 text-[0.96rem] leading-relaxed">{step.body}</p>
              </Tile>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
