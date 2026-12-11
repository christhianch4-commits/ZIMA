import BrowserFrame from './BrowserFrame'
import Mock, { MOCK_ADDRESS } from './Mocks'
import { SectionHead, Tile } from './Bento'
import { useCopy } from '../i18n'
import type { Industry } from '../copy'

/**
 * Sample builds, one per kind of business, laid out as a bento grid. Each
 * sample is an illustration that assembles itself when its tile scrolls in.
 */
export default function Industries() {
  const copy = useCopy()
  const [restaurant, business, clinic, store] = copy.industries.items

  return (
    <section id="ejemplos" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-page px-4 sm:px-8">
        <SectionHead heading={copy.industries.heading} body={copy.industries.body} />

        <div className="mt-12 grid gap-3 md:mt-16 md:grid-cols-2 md:gap-4 lg:grid-cols-12">
          <ExampleTile item={restaurant} className="lg:col-span-7" large />
          <ExampleTile item={business} className="lg:col-span-5" />
          <ExampleTile item={clinic} className="lg:col-span-5" />
          <ExampleTile item={store} className="lg:col-span-7" large />
        </div>

        <p className="mt-5 text-[0.85rem] text-white/40">{copy.industries.note}</p>
      </div>
    </section>
  )
}

/**
 * Text on top, and the sample below it running off the bottom edge of the
 * tile, so tiles of any height end on the illustration and never on a gap.
 */
function ExampleTile({ item, className, large = false }: { item: Industry; className: string; large?: boolean }) {
  return (
    <Tile className={`flex flex-col ${className}`}>
      {(inView) => (
        <>
          <Text item={item} large={large} />
          <div className={`mock-lift relative mt-8 flex-1 aspect-[16/8.5]`}>
            <div className="absolute inset-x-5 top-0 sm:inset-x-9">
              <Frame item={item} active={inView} aspect={large ? 'aspect-[16/10.5]' : 'aspect-[16/11.5]'} />
            </div>
          </div>
        </>
      )}
    </Tile>
  )
}

function Text({ item, large = false }: { item: Industry; large?: boolean }) {
  return (
    <div className="relative p-7 pb-0 sm:p-9 sm:pb-0">
      <p className="text-[0.88rem] font-medium text-aqua">{item.kind}</p>
      <h3
        className={`mt-2 font-bold leading-[1.08] tracking-[-0.025em] ${
          large ? 'text-[clamp(1.7rem,3.2vw,2.6rem)]' : 'text-[1.55rem] sm:text-[1.75rem]'
        }`}
      >
        {item.title}
      </h3>
      <p className="mt-3 max-w-md text-[0.98rem] leading-relaxed">{item.body}</p>
      <ul className="mt-5 flex flex-wrap gap-2">
        {item.points.map((point) => (
          <li
            key={point}
            className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[0.83rem] font-normal text-white/85"
          >
            <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-aqua" />
            {point}
          </li>
        ))}
      </ul>
    </div>
  )
}

function Frame({ item, active, aspect }: { item: Industry; active: boolean; aspect: string }) {
  return (
    <div aria-hidden="true">
      <BrowserFrame address={MOCK_ADDRESS[item.mock]}>
        <div className={`relative ${aspect}`}>
          <Mock kind={item.mock} active={active} />
        </div>
      </BrowserFrame>
    </div>
  )
}
