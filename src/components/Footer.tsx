import Logo from './Logo'
import { useCopy } from '../i18n'
import { EMAIL, SOCIALS, WHATSAPP, whatsappHref } from '../site'

export default function Footer() {
  const copy = useCopy()
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-white/[0.06] py-14">
      <div className="mx-auto flex max-w-page flex-col gap-10 px-5 sm:px-8 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <Logo className="text-[1.4rem]" />
          <p className="mt-4 text-[0.95rem] leading-relaxed">{copy.footer.tagline}</p>
          <p className="mt-2 text-[0.95rem] leading-relaxed">{copy.footer.founded}</p>
        </div>

        <nav aria-label="Footer" className="flex flex-col gap-2.5 text-[0.95rem]">
          {copy.nav.map((item) => (
            <a key={item.href} href={item.href} className="text-growth transition-colors hover:text-white">
              {item.label}
            </a>
          ))}
          <a href="#contacto" className="text-growth transition-colors hover:text-white">
            {copy.navCta}
          </a>
        </nav>

        {(WHATSAPP || EMAIL || SOCIALS.length > 0) && (
          <div className="flex flex-col gap-2.5 text-[0.95rem]">
            {WHATSAPP && (
              <a href={whatsappHref(copy.contact.intro)} target="_blank" rel="noreferrer noopener" className="text-white hover:text-tide">
                WhatsApp
              </a>
            )}
            {EMAIL && (
              <a href={`mailto:${EMAIL}`} className="text-white hover:text-tide">
                {EMAIL}
              </a>
            )}
            {SOCIALS.map((s) => (
              <a key={s.href} href={s.href} target="_blank" rel="noreferrer noopener" className="text-white hover:text-tide">
                {s.label}
              </a>
            ))}
          </div>
        )}
      </div>
      <p className="mx-auto mt-12 max-w-page px-5 text-[0.85rem] text-white/40 sm:px-8">
        © {year} Zima. {copy.footer.rights}
      </p>
    </footer>
  )
}
