import { ArrowDown } from 'lucide-react'
import KineticLines from './KineticLines'
import { useCopy } from '../i18n'
import { WHATSAPP, whatsappHref } from '../site'
import { track } from '../analytics'

export default function Hero() {
  const copy = useCopy()
  const primaryHref = WHATSAPP ? whatsappHref(copy.contact.intro) : '#contacto'

  return (
    <section className="relative isolate flex min-h-[100svh] items-end overflow-hidden pb-16 pt-28 sm:pb-20 md:items-center md:pb-0">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(60% 55% at 78% 38%, rgba(0,206,209,0.10), transparent 70%)',
        }}
      />
      <div className="absolute inset-0 -z-10 opacity-70 md:opacity-100">
        <KineticLines />
      </div>

      <div className="mx-auto w-full max-w-page px-5 sm:px-8">
        <h1 className="max-w-[13ch] text-[clamp(2.25rem,7.6vw,6.4rem)] font-extrabold leading-[0.98] tracking-[-0.035em]">
          {copy.hero.titleLines.map((line, i) => (
            <span
              key={line}
              className="rise block"
              style={{ ['--d' as string]: `${i * 90}ms` }}
            >
              {line}
            </span>
          ))}
        </h1>

        <p
          className="rise mt-7 max-w-[34rem] text-[1.05rem] leading-relaxed sm:text-lg"
          style={{ ['--d' as string]: '420ms' }}
        >
          {copy.hero.body}
        </p>

        <div
          className="rise mt-9 flex flex-wrap items-center gap-3"
          style={{ ['--d' as string]: '520ms' }}
        >
          <a
            href={primaryHref}
            {...(WHATSAPP ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
            onClick={() => track('cta_click', { place: 'hero' })}
            className="press rounded-full bg-aqua px-7 py-4 text-[0.95rem] font-semibold text-carbon hover:bg-white"
          >
            {WHATSAPP ? copy.hero.ctaWhatsapp : copy.hero.cta}
          </a>
          <a
            href="#proyectos"
            className="press inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-4 text-[0.95rem] font-medium text-white hover:border-aqua/60"
          >
            {copy.hero.secondary}
            <ArrowDown aria-hidden="true" className="h-4 w-4 text-aqua" />
          </a>
        </div>
      </div>
    </section>
  )
}
