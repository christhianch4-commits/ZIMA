import { useEffect, useState } from 'react'
import { ArrowRight, Check, ShoppingBag } from 'lucide-react'
import { SectionHead, Tile } from './Bento'
import { useCopy } from '../i18n'
import { useReducedMotion } from '../useReducedMotion'
import { WHATSAPP, whatsappHref } from '../site'
import { track } from '../analytics'
import type { Service, ServiceId } from '../copy'

/**
 * What Zima builds, as a bento grid. Every service carries a small working
 * illustration of itself instead of an icon.
 */
export default function Services() {
  const copy = useCopy()
  const s = copy.services
  const byId = Object.fromEntries(s.items.map((item) => [item.id, item])) as Record<ServiceId, Service>
  const ctaHref = WHATSAPP ? whatsappHref(copy.contact.intro) : '#contacto'

  return (
    <section id="servicios" className="py-24 md:py-32">
      <div className="mx-auto max-w-page px-4 sm:px-8">
        <SectionHead heading={s.heading} body={s.body} />

        <div className="mt-12 grid gap-3 md:mt-16 md:grid-cols-2 md:gap-4 lg:grid-cols-12">
          <Tile className="md:col-span-2 lg:col-span-7">
            <div className="grid h-full gap-8 p-7 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] sm:p-9">
              <ServiceText item={byId.apps} />
              <StackVisual labels={s.stack} />
            </div>
          </Tile>

          <Tile tone="aqua" className="flex flex-col justify-between p-7 sm:p-9 md:col-span-2 lg:col-span-5">
            <span className="font-display text-[clamp(5.5rem,13vw,9.5rem)] font-extrabold leading-[0.8] tracking-[-0.06em]">
              {s.countValue}
            </span>
            <p className="mt-8 max-w-[16rem] text-[1.25rem] font-semibold leading-snug">{s.countLabel}</p>
          </Tile>

          <Tile className="flex flex-col p-7 sm:p-9 lg:col-span-4">
            <LangVisual />
            <ServiceText item={byId.web} />
          </Tile>

          <Tile className="flex flex-col p-7 sm:p-9 lg:col-span-4">
            {(inView) => (
              <>
                <ChatVisual question={s.chatQuestion} start={inView} />
                <ServiceText item={byId.ai} />
              </>
            )}
          </Tile>

          <Tile className="flex flex-col p-7 sm:p-9 md:col-span-2 lg:col-span-4">
            {(inView) => (
              <>
                <CartVisual start={inView} />
                <ServiceText item={byId.store} />
              </>
            )}
          </Tile>

          <Tile className="md:col-span-2 lg:col-span-7">
            <div className="grid h-full gap-8 p-7 sm:p-9 xl:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
              <ServiceText item={byId.social} />
              <CodeVisual published={s.published} />
            </div>
          </Tile>

          <Tile tone="dots" className="flex flex-col justify-between p-7 sm:p-9 md:col-span-2 lg:col-span-5">
            <div>
              <h3 className="text-[clamp(1.6rem,2.6vw,2.1rem)] font-bold leading-[1.08] tracking-[-0.025em]">
                {s.cta.title}
              </h3>
              <p className="mt-3 max-w-sm text-[0.98rem] leading-relaxed">{s.cta.body}</p>
            </div>
            <a
              href={ctaHref}
              {...(WHATSAPP ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
              onClick={() => track('cta_click', { place: 'services' })}
              className="press group/cta mt-10 inline-flex w-fit items-center gap-2 rounded-full bg-aqua px-6 py-3.5 text-[0.95rem] font-semibold text-ink hover:bg-white hover:text-carbon"
            >
              {WHATSAPP ? copy.hero.ctaWhatsapp : copy.hero.cta}
              <ArrowRight aria-hidden="true" className="cta-arrow h-4 w-4" />
            </a>
          </Tile>
        </div>
      </div>
    </section>
  )
}

function ServiceText({ item }: { item: Service }) {
  return (
    <div className="mt-auto">
      <h3 className="text-[1.4rem] font-bold leading-tight tracking-[-0.02em] sm:text-[1.55rem]">{item.title}</h3>
      <p className="mt-3 max-w-md text-[0.98rem] leading-relaxed">{item.body}</p>
    </div>
  )
}

/** Screen, API and database as three layers with data running between them. */
function StackVisual({ labels }: { labels: string[] }) {
  return (
    <div aria-hidden="true" className="relative flex flex-col justify-center gap-3 py-2">
      <span className="absolute bottom-6 left-6 top-6 w-px bg-white/10" />
      <span className="stack-pulse absolute left-[22px] top-6 h-2 w-2 rounded-full bg-aqua shadow-[0_0_14px_2px_rgba(0,206,209,0.7)]" />
      {labels.map((label, i) => (
        <div
          key={label}
          className="stack-layer relative flex items-center gap-3 rounded-2xl border border-white/10 bg-carbon px-4 py-3.5"
          style={{ marginLeft: `${i * 14}px`, ['--i' as string]: i }}
        >
          <span className="relative z-10 h-2.5 w-2.5 rounded-full border border-aqua bg-carbon" />
          <span className="text-[0.88rem] font-medium text-white">{label}</span>
          <span className="ml-auto flex gap-1">
            <span className="h-1.5 w-6 rounded-full bg-white/15" />
            <span className="h-1.5 w-3 rounded-full bg-aqua/60" />
          </span>
        </div>
      ))}
    </div>
  )
}

/** A language switch that flips by itself between ES and EN, over a tiny page. */
function LangVisual() {
  return (
    <div aria-hidden="true" className="mb-8 rounded-2xl border border-white/10 bg-carbon p-4">
      <div className="flex items-center justify-between">
        <span className="h-2 w-14 rounded-full bg-white/60" />
        <div className="relative flex rounded-full border border-white/10 p-0.5 text-[10px] font-semibold">
          <span className="lang-thumb absolute inset-y-0.5 left-0.5 w-[calc(50%-2px)] rounded-full bg-aqua" />
          <span className="lang-es relative z-10 w-8 py-1 text-center">ES</span>
          <span className="lang-en relative z-10 w-8 py-1 text-center">EN</span>
        </div>
      </div>
      <div className="mt-5 flex flex-col gap-2">
        <span className="lang-line h-3 w-4/5 rounded-full bg-white/80" />
        <span className="lang-line h-3 w-3/5 rounded-full bg-white/80" style={{ animationDelay: '60ms' }} />
        <span className="mt-1 h-2 w-full rounded-full bg-white/15" />
        <span className="h-2 w-5/6 rounded-full bg-white/15" />
      </div>
      <span className="mt-5 inline-block rounded-full bg-aqua/90 px-3 py-1.5 text-[10px] font-semibold text-ink">
        WhatsApp
      </span>
    </div>
  )
}

/** A visitor asks, the assistant types and answers. Plays once. */
function ChatVisual({ question, start }: { question: string; start: boolean }) {
  const reduced = useReducedMotion()
  const [step, setStep] = useState(0)

  useEffect(() => {
    if (!start) return
    if (reduced) {
      setStep(3)
      return
    }
    const timers = [400, 1100, 2300].map((ms, i) => window.setTimeout(() => setStep(i + 1), ms))
    return () => timers.forEach(window.clearTimeout)
  }, [start, reduced])

  return (
    <div aria-hidden="true" className="mb-8 flex min-h-[10.5rem] flex-col gap-2.5 rounded-2xl border border-white/10 bg-carbon p-4">
      <div className={`chat-in ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-white/10 px-3.5 py-2.5 text-[0.82rem] font-normal text-white ${step >= 1 ? 'is-on' : ''}`}>
        {question}
      </div>
      <div className={`chat-in flex w-fit items-center gap-1 rounded-2xl rounded-bl-md bg-aqua/15 px-3.5 py-3 ${step === 2 ? 'is-on' : 'hidden'}`}>
        {[0, 1, 2].map((d) => (
          <span key={d} className="typing-dot h-1.5 w-1.5 rounded-full bg-aqua" style={{ animationDelay: `${d * 140}ms` }} />
        ))}
      </div>
      <div className={`chat-in flex w-[78%] flex-col gap-2 rounded-2xl rounded-bl-md bg-aqua/15 px-3.5 py-3 ${step >= 3 ? 'is-on' : 'hidden'}`}>
        <span className="h-2 w-full rounded-full bg-aqua/70" />
        <span className="h-2 w-4/5 rounded-full bg-aqua/45" />
        <span className="h-2 w-3/5 rounded-full bg-aqua/45" />
      </div>
    </div>
  )
}

/** Products drop into the cart one by one and the badge counts them. */
function CartVisual({ start }: { start: boolean }) {
  const reduced = useReducedMotion()
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!start) return
    if (reduced) {
      setCount(3)
      return
    }
    const timers = [500, 1000, 1500].map((ms, i) => window.setTimeout(() => setCount(i + 1), ms))
    return () => timers.forEach(window.clearTimeout)
  }, [start, reduced])

  return (
    <div aria-hidden="true" className="mb-8 rounded-2xl border border-white/10 bg-carbon p-4">
      <div className="flex items-center justify-between">
        <span className="h-2 w-16 rounded-full bg-white/60" />
        <span className="relative">
          <ShoppingBag className="h-5 w-5 text-white/80" />
          <span
            key={count}
            className={`badge-pop absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-aqua px-1 text-[9px] font-bold text-ink ${count ? '' : 'opacity-0'}`}
          >
            {count}
          </span>
        </span>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2">
        {[0, 1, 2].map((i) => (
          <div key={i} className="rounded-xl bg-white/[0.04] p-2">
            <div className="aspect-square rounded-lg bg-gradient-to-br from-white/10 to-white/[0.02]" />
            <span className="mt-2 block h-1.5 w-4/5 rounded-full bg-white/20" />
            <span
              className={`mt-2 flex h-5 items-center justify-center rounded-md text-[9px] font-semibold transition-colors duration-300 ${
                i < count ? 'bg-aqua text-ink' : 'bg-white/10 text-white/60'
              }`}
            >
              {i < count ? <Check className="h-3 w-3" /> : '+'}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

/** A few lines of Python, then the posts it published ticking off. */
function CodeVisual({ published }: { published: string }) {
  return (
    <div aria-hidden="true" className="flex flex-col gap-3 self-center">
      <pre className="theme-dark overflow-hidden rounded-2xl border border-white/10 bg-carbon p-4 font-mono text-[11.5px] leading-[1.7] text-white/80 sm:text-[12px]">
        <span className="text-tide">for</span> post <span className="text-tide">in</span> calendar.today():{'\n'}
        {'    '}publish(post, to=[<span className="text-[#9fe7e8]">"instagram"</span>,{'\n'}
        {'                     '}<span className="text-[#9fe7e8]">"facebook"</span>])
        <span className="caret ml-0.5 inline-block h-3.5 w-1.5 translate-y-0.5 bg-aqua" />
      </pre>
      <ul className="flex flex-col gap-2">
        {[0, 1, 2].map((i) => (
          <li
            key={i}
            className="log-row flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.03] px-3 py-2.5"
            style={{ ['--i' as string]: i }}
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-aqua text-ink">
              <Check className="h-3 w-3" strokeWidth={3} />
            </span>
            <span className="text-[0.8rem] font-medium text-white/85">{published}</span>
            <span className="ml-auto h-1.5 w-16 rounded-full bg-white/15" />
          </li>
        ))}
      </ul>
    </div>
  )
}
