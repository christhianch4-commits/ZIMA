import { ArrowDown } from 'lucide-react'
import HeroScene from './HeroScene'
import SceneToggle from './SceneToggle'
import { useCopy } from '../i18n'
import { useScene } from '../useScene'
import { WHATSAPP, whatsappHref } from '../site'
import { track } from '../analytics'

/**
 * The clifftop from the original site: the girl on her laptop, at golden hour
 * or under the lamp at night. The scene cross-fades when the switch is pressed,
 * and the headline sits over the darkened bottom of the frame.
 */
export default function Hero() {
  const copy = useCopy()
  const { scene, toggle } = useScene()
  const primaryHref = WHATSAPP ? whatsappHref(copy.contact.intro) : '#contacto'

  return (
    <section className="h-[100svh] min-h-[640px] w-full p-2 sm:p-3 md:p-4">
      <div className="theme-dark no-swap relative isolate h-full w-full overflow-hidden rounded-[1.25rem] bg-ink md:rounded-[2rem]">
        <HeroScene scene={scene} />

        {/* A cyan breath along the bottom edge ties the photo to the brand. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2"
          style={{
            background:
              'radial-gradient(70% 60% at 15% 100%, rgba(0,206,209,0.16), transparent 70%)',
          }}
        />

        <div className="absolute right-3 top-20 z-10 sm:right-5 md:hidden">
          <SceneToggle scene={scene} onToggle={toggle} />
        </div>

        <div className="absolute inset-x-0 bottom-0 z-10">
          <div className="mx-auto flex max-w-page items-end justify-between gap-10 px-4 pb-7 sm:px-7 sm:pb-10 md:pb-12">
            <div>
              <h1 className="max-w-[13ch] text-[clamp(2.1rem,8.2vw,5.6rem)] font-extrabold leading-[0.98] tracking-[-0.035em] [text-shadow:0_2px_30px_rgba(0,0,0,0.35)]">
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
                className="rise mt-6 max-w-[34rem] text-[1rem] leading-relaxed text-white/80 sm:text-[1.08rem]"
                style={{ ['--d' as string]: '420ms' }}
              >
                {copy.hero.body}
              </p>

              <div
                className="rise mt-8 flex flex-wrap items-center gap-3"
                style={{ ['--d' as string]: '520ms' }}
              >
                <a
                  href={primaryHref}
                  {...(WHATSAPP ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
                  onClick={() => track('cta_click', { place: 'hero' })}
                  className="press rounded-full bg-aqua px-7 py-4 text-[0.95rem] font-semibold text-ink hover:bg-white hover:text-carbon"
                >
                  {WHATSAPP ? copy.hero.ctaWhatsapp : copy.hero.cta}
                </a>
                <a
                  href="#ejemplos"
                  className="press inline-flex items-center gap-2 rounded-full border border-white/20 bg-carbon/30 px-6 py-4 text-[0.95rem] font-medium text-white backdrop-blur-sm hover:border-aqua/60"
                >
                  {copy.hero.secondary}
                  <ArrowDown aria-hidden="true" className="h-4 w-4 text-aqua" />
                </a>
              </div>
            </div>

            <div className="rise hidden shrink-0 md:block" style={{ ['--d' as string]: '700ms' }}>
              <SceneToggle scene={scene} onToggle={toggle} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
