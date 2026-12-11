import { useEffect, useState } from 'react'
import Logo from './Logo'
import { useLang } from '../i18n'
import { WHATSAPP, whatsappHref } from '../site'
import { track } from '../analytics'

/** Fixed bar. Clear over the hero, solid carbon once the page moves. */
export default function Header() {
  const { copy, toggle, lang } = useLang()
  const [solid, setSolid] = useState(false)

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const ctaHref = WHATSAPP ? whatsappHref(copy.contact.intro) : '#contacto'

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        solid
          ? 'border-b border-white/[0.06] bg-carbon/85 backdrop-blur-md'
          : 'theme-dark border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-page items-center gap-6 px-5 sm:px-8">
        <a href={lang === 'en' ? '/en/' : '/'} aria-label="Zima" className="shrink-0">
          <Logo />
        </a>

        <nav aria-label={lang === 'en' ? 'Main' : 'Principal'} className="ml-6 hidden md:block">
          <ul className="flex items-center gap-7 text-[0.9rem] font-normal">
            {copy.nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-growth transition-colors duration-200 hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={toggle}
            aria-label={copy.langLabel}
            className="press flex h-10 min-w-10 items-center justify-center rounded-full px-3 text-[0.8rem] font-medium text-growth hover:text-white"
          >
            {copy.langShort}
          </button>
          <a
            href={ctaHref}
            {...(WHATSAPP ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
            onClick={() => track('cta_click', { place: 'header' })}
            className="press rounded-full bg-aqua px-4 py-2.5 text-[0.85rem] font-semibold text-ink hover:bg-white hover:text-carbon sm:px-5"
          >
            {copy.navCta}
          </a>
        </div>
      </div>
    </header>
  )
}
