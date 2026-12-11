import type { CSSProperties } from 'react'
import { ArrowRight, CalendarCheck, ShoppingBag } from 'lucide-react'
import BrowserFrame from './BrowserFrame'
import Mock, { MOCK_ADDRESS } from './Mocks'
import { SectionHead, Tile } from './Bento'
import { WhatsAppGlyph } from './WhatsAppButton'
import { useCopy } from '../i18n'
import { WHATSAPP, WHATSAPP_DISPLAY, whatsappHref } from '../site'
import { track } from '../analytics'
import type { Copy, Industry } from '../copy'

type Feature = Copy['industries']['feature']

/** Delay for one beat of a tile's entrance, read by the .seq rules. */
const at = (ms: number) => ({ ['--t' as string]: `${ms}ms` }) as CSSProperties

/**
 * What Zima builds, told from the business owner's side: someone finds the
 * site, understands it, and the message lands on WhatsApp. The lead tile
 * plays that out; the two below show the same idea for clinics and stores.
 */
export default function Industries() {
  const copy = useCopy()
  const { feature, items } = copy.industries
  const [clinic, store] = items

  return (
    <section id="ejemplos" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-page px-4 sm:px-8">
        <SectionHead heading={copy.industries.heading} body={copy.industries.body} />

        <div className="mt-12 grid gap-3 md:mt-16 md:grid-cols-2 md:gap-4 lg:grid-cols-12">
          <FeatureTile f={feature} />
          <ExampleTile item={clinic} className="lg:col-span-5" icon="calendar" />
          <ExampleTile item={store} className="lg:col-span-7" icon="bag" large />
        </div>

        <p className="mt-5 text-[0.85rem] text-white/40">{copy.industries.note}</p>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */

function FeatureTile({ f }: { f: Feature }) {
  const href = WHATSAPP ? whatsappHref(f.ctaMessage) : '#contacto'
  const external = WHATSAPP ? { target: '_blank', rel: 'noreferrer noopener' } : {}

  return (
    <Tile tone="feature" className="md:col-span-2 lg:col-span-12">
      {(inView) => (
        <>
          {/* Teal light from the scene side, so the tile reads as the lead. */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10"
            style={{
              background:
                'radial-gradient(55% 75% at 82% 35%, rgba(0,206,209,0.24), transparent 65%), radial-gradient(45% 60% at 0% 100%, rgba(0,206,209,0.10), transparent 70%), linear-gradient(155deg, #0f2e30 0%, #152224 40%, #1a1a1b 75%)',
            }}
          />

          <div className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <div className="relative z-10 flex flex-col p-7 sm:p-10 lg:p-12 lg:pr-4">
              <p className="text-[0.88rem] font-medium text-tide">{f.kind}</p>
              <h3 className="mt-2 max-w-[15ch] text-[clamp(1.9rem,3.6vw,3rem)] font-extrabold leading-[1.02] tracking-[-0.03em]">
                {f.title}
              </h3>
              <p className="mt-4 max-w-md text-[1rem] leading-relaxed text-white/70">{f.body}</p>

              <ol className="mt-9 grid gap-5">
                {f.steps.map((step, i) => (
                  <li key={step.title} className="seq flex gap-4" style={at(250 + i * 200)}>
                    <span
                      aria-hidden="true"
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[0.85rem] font-semibold ${
                        i === f.steps.length - 1 ? 'bg-aqua text-ink' : 'border border-aqua/40 text-tide'
                      }`}
                    >
                      {i + 1}
                    </span>
                    <div>
                      <p className="font-display text-[1.05rem] font-bold tracking-[-0.01em] text-white">{step.title}</p>
                      <p className="mt-1 text-[0.95rem] leading-relaxed">{step.body}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3">
                <a
                  href={href}
                  {...external}
                  onClick={() => track('cta_click', { place: 'examples' })}
                  className="press group/cta inline-flex items-center gap-2 rounded-full bg-aqua px-6 py-3.5 text-[0.95rem] font-semibold text-ink hover:bg-white hover:text-carbon"
                >
                  {f.cta}
                  <ArrowRight aria-hidden="true" className="cta-arrow h-4 w-4" />
                </a>
                {WHATSAPP && (
                  <a
                    href={href}
                    {...external}
                    onClick={() => track('whatsapp_click', { place: 'examples' })}
                    className="text-[0.95rem] text-white/65 transition-colors duration-200 hover:text-white"
                  >
                    {f.callLabel}{' '}
                    <span className="whitespace-nowrap font-medium text-white">{WHATSAPP_DISPLAY}</span>
                  </a>
                )}
              </div>
            </div>

            <Scene f={f} active={inView} />
          </div>

          <BusinessBand label={f.forLabel} items={f.businesses} />
        </>
      )}
    </Tile>
  )
}

/** The visitor's view (the site) and the owner's view (the chat), overlapping. */
function Scene({ f, active }: { f: Feature; active: boolean }) {
  return (
    <div aria-hidden="true" className="relative h-[25rem] overflow-hidden sm:h-[32rem] lg:h-auto lg:min-h-[36rem]">
      <div className="seq absolute left-5 right-12 top-2 sm:left-10 sm:right-28 lg:left-2 lg:right-24 lg:top-14" style={at(100)}>
        <BrowserFrame address={f.address}>
          <div className="relative aspect-[16/10.5]">
            <Mock kind="business" active={active} />
          </div>
        </BrowserFrame>
      </div>

      <div className="seq seq-up absolute -bottom-12 right-5 w-[47%] max-w-[15.5rem] sm:right-10 lg:-bottom-8 lg:right-10" style={at(1350)}>
        <Phone chat={f.chat} />
      </div>

      <div
        className="seq seq-pop absolute bottom-7 left-5 flex max-w-[46%] items-center gap-3 rounded-2xl bg-snow/95 p-2.5 pr-4 text-ink shadow-[0_24px_50px_-18px_rgba(0,0,0,0.7)] sm:left-10 sm:max-w-none lg:bottom-16 lg:left-0"
        style={at(3300)}
      >
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#25D366] text-snow">
          <WhatsAppGlyph className="h-5 w-5" />
        </span>
        <span className="min-w-0">
          <span className="block truncate text-[0.82rem] font-semibold">{f.notice.title}</span>
          <span className="block truncate text-[0.74rem] text-ink/60">{f.notice.body}</span>
        </span>
      </div>
    </div>
  )
}

/** A phone on WhatsApp's dark theme: the customer writes, the owner answers. */
function Phone({ chat }: { chat: Feature['chat'] }) {
  return (
    <div className="overflow-hidden rounded-[2rem] border-[7px] border-[#0b0b0c] bg-[#0b141a] shadow-[0_40px_90px_-30px_rgba(0,0,0,0.95)]">
      <div className="flex items-center gap-2.5 bg-[#1f2c33] px-3.5 pb-3 pt-6">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-aqua text-[12px] font-bold text-ink">
          {chat.name.charAt(0)}
        </span>
        <span className="min-w-0">
          <span className="block truncate text-[11.5px] font-semibold text-snow">{chat.name}</span>
          <span className="block text-[9.5px] text-[#8ed1b8]">{chat.status}</span>
        </span>
      </div>
      <div className="flex aspect-[9/13] flex-col gap-2 px-3 py-4 text-[10.5px] leading-snug">
        <p className="seq max-w-[88%] self-start rounded-xl rounded-tl-sm bg-[#202c33] px-2.5 py-2 text-snow/90" style={at(1850)}>
          {chat.incoming}
        </p>
        <div className="grid max-w-[88%] self-end">
          <span className="typing-life flex w-fit items-center gap-1 justify-self-end rounded-xl rounded-tr-sm bg-[#005c4b] px-3 py-2.5 [grid-area:1/1]">
            {[0, 1, 2].map((d) => (
              <span key={d} className="typing-dot h-1.5 w-1.5 rounded-full bg-snow/80" style={{ animationDelay: `${d * 150}ms` }} />
            ))}
          </span>
          <p className="seq rounded-xl rounded-tr-sm bg-[#005c4b] px-2.5 py-2 text-snow/95 [grid-area:1/1]" style={at(3100)}>
            {chat.reply}
          </p>
        </div>
      </div>
    </div>
  )
}

/** Every kind of business the lead tile is for, drifting past in a strip. */
function BusinessBand({ label, items }: { label: string; items: string[] }) {
  const chip =
    'whitespace-nowrap rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-[0.85rem] font-normal text-white/80'
  return (
    <div className="relative flex items-center gap-5 border-t border-white/[0.08] bg-ink/40 py-4 pl-7 sm:pl-10 lg:pl-12">
      <p className="shrink-0 text-[0.85rem] font-medium text-white">{label}</p>
      <div className="marquee-wrap min-w-0 flex-1 overflow-hidden">
        <div className="marquee flex w-max">
          <ul className="flex gap-2.5 pr-2.5">
            {items.map((item) => (
              <li key={item} className={chip}>
                {item}
              </li>
            ))}
          </ul>
          <ul aria-hidden="true" className="flex gap-2.5 pr-2.5">
            {items.map((item) => (
              <li key={item} className={chip}>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */

/**
 * Text on top, and the sample below it running off the bottom edge of the
 * tile, so tiles of any height end on the illustration and never on a gap.
 * A notification lands on the sample: the moment it is built for.
 */
function ExampleTile({
  item,
  className,
  icon,
  large = false,
}: {
  item: Industry
  className: string
  icon: 'calendar' | 'bag'
  large?: boolean
}) {
  const Icon = icon === 'calendar' ? CalendarCheck : ShoppingBag
  return (
    <Tile className={`flex flex-col ${className}`}>
      {(inView) => (
        <>
          <Text item={item} large={large} />
          <div className="mock-lift relative mt-8 flex-1 aspect-[16/8.5]">
            <div className="absolute inset-x-5 top-0 sm:inset-x-9">
              <div aria-hidden="true">
                <BrowserFrame address={MOCK_ADDRESS[item.mock]}>
                  <div className={`relative ${large ? 'aspect-[16/10.5]' : 'aspect-[16/11.5]'}`}>
                    <Mock kind={item.mock} active={inView} />
                  </div>
                </BrowserFrame>
              </div>
            </div>
            <div
              aria-hidden="true"
              className="seq seq-pop absolute right-3 top-10 flex items-center gap-2.5 rounded-2xl bg-white p-2 pr-3.5 text-carbon shadow-[0_18px_40px_-16px_rgba(0,0,0,0.55)] sm:right-6"
              style={at(1300)}
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-aqua text-ink">
                <Icon className="h-4 w-4" strokeWidth={2.2} />
              </span>
              <span className="text-[0.8rem] font-semibold">{item.win}</span>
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
      <p className="text-[0.88rem] font-medium text-tide">{item.kind}</p>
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
