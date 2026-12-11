import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'
import BrowserFrame from './BrowserFrame'
import Mock, { MOCK_ADDRESS } from './Mocks'
import { useCopy } from '../i18n'
import type { Industry } from '../copy'

/**
 * The page's one big moment. On wide screens the text scrolls while a browser
 * stays pinned beside it, and the site inside rebuilds itself for whichever
 * business is in the middle of the screen. On phones each business gets its
 * own mock-up right under its text.
 */
export default function Industries() {
  const copy = useCopy()
  const items = copy.industries.items
  const [active, setActive] = useState(0)
  const refs = useRef<(HTMLLIElement | null)[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const index = refs.current.indexOf(entry.target as HTMLLIElement)
            if (index !== -1) setActive(index)
          }
        }
      },
      // A thin band across the middle of the screen decides which one is "on".
      { rootMargin: '-48% 0px -48% 0px' },
    )
    refs.current.forEach((el) => el && observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="para-quien" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-page px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 className="text-[clamp(1.9rem,4.2vw,3.25rem)] font-bold leading-[1.05] tracking-[-0.025em]">
            {copy.industries.heading}
          </h2>
          <p className="mt-5 max-w-xl text-[1.05rem] leading-relaxed">{copy.industries.body}</p>
        </div>

        <div className="mt-14 grid gap-16 lg:mt-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
          <ol>
            {items.map((item, i) => (
              <li
                key={item.id}
                id={item.id}
                ref={(el) => {
                  refs.current[i] = el
                }}
                className="py-10 first:pt-0 lg:flex lg:min-h-[64vh] lg:flex-col lg:justify-center lg:py-0"
              >
                <IndustryText item={item} dim={i !== active} />
                <InlineMock item={item} />
              </li>
            ))}
          </ol>

          <div className="relative hidden lg:block">
            <div className="dot-grid absolute -inset-x-10 inset-y-0 -z-10 opacity-60 [mask-image:linear-gradient(transparent,black_15%,black_85%,transparent)]" />
            <div className="sticky" style={{ top: 'calc(50vh - 14.5rem)' }}>
              <BrowserFrame address={MOCK_ADDRESS[items[active].mock]}>
                <div className="relative aspect-[16/10.5]">
                  {items.map((item, i) => (
                    <div
                      key={item.id}
                      aria-hidden={i !== active}
                      className={`absolute inset-0 transition-opacity duration-300 ${
                        i === active ? 'opacity-100' : 'pointer-events-none opacity-0'
                      }`}
                    >
                      <Mock kind={item.mock} active={i === active} />
                    </div>
                  ))}
                </div>
              </BrowserFrame>
              <div className="mt-5 flex gap-1.5" aria-hidden="true">
                {items.map((item, i) => (
                  <span
                    key={item.id}
                    className={`h-1 rounded-full transition-all duration-500 ${
                      i === active ? 'w-10 bg-aqua' : 'w-4 bg-white/15'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function IndustryText({ item, dim }: { item: Industry; dim: boolean }) {
  return (
    <div className={`transition-opacity duration-500 ${dim ? 'lg:opacity-35' : 'lg:opacity-100'}`}>
      <h3 className="text-[1.6rem] font-bold leading-tight tracking-[-0.02em] sm:text-[1.9rem]">
        {item.title}
      </h3>
      <p className="mt-4 max-w-md text-[1.02rem] leading-relaxed">{item.body}</p>
      <ul className="mt-6 flex flex-col gap-3">
        {item.points.map((point) => (
          <li key={point} className="flex items-center gap-3 text-[0.97rem] text-white/90">
            <span aria-hidden="true" className="h-0.5 w-4 shrink-0 rounded-full bg-aqua" />
            {point}
          </li>
        ))}
      </ul>
    </div>
  )
}

function InlineMock({ item }: { item: Industry }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-15% 0px' })
  return (
    <div ref={ref} className="mt-8 lg:hidden" aria-hidden="true">
      <BrowserFrame address={MOCK_ADDRESS[item.mock]}>
        <div className="relative aspect-[16/11]">
          <Mock kind={item.mock} active={inView} />
        </div>
      </BrowserFrame>
    </div>
  )
}
