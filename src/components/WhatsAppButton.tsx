import { useCopy } from '../i18n'
import { WHATSAPP, whatsappHref } from '../site'
import { track } from '../analytics'

/**
 * The shortest path from interest to a conversation: one tap, message already
 * typed. Fixed bottom-right where thumbs reach on a phone. Renders nothing
 * until a number is set in site.ts.
 */
export default function WhatsAppButton() {
  const copy = useCopy()
  if (!WHATSAPP) return null

  return (
    <a
      href={whatsappHref(copy.contact.intro)}
      target="_blank"
      rel="noreferrer noopener"
      aria-label={copy.hero.ctaWhatsapp}
      onClick={() => track('whatsapp_click', { place: 'floating' })}
      className="wa-float fixed bottom-4 right-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-black shadow-[0_8px_30px_rgba(0,0,0,0.45)] sm:bottom-6 sm:right-6"
      style={{ marginBottom: 'env(safe-area-inset-bottom)' }}
    >
      <WhatsAppGlyph className="h-7 w-7" />
    </a>
  )
}

/** WhatsApp's speech-bubble mark, in the current text colour. */
export function WhatsAppGlyph({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className} fill="currentColor">
      <path d="M16.04 4C9.4 4 4 9.38 4 16c0 2.12.56 4.18 1.62 6L4 28l6.18-1.6A12 12 0 0 0 16.04 28C22.66 28 28 22.62 28 16S22.66 4 16.04 4Zm0 21.8c-1.8 0-3.56-.48-5.1-1.4l-.36-.22-3.66.96.98-3.56-.24-.38A9.76 9.76 0 0 1 6.2 16c0-5.4 4.42-9.8 9.84-9.8 5.4 0 9.8 4.4 9.8 9.8s-4.4 9.8-9.8 9.8Zm5.38-7.34c-.3-.14-1.74-.86-2-.96-.28-.1-.48-.14-.68.14-.2.3-.78.96-.96 1.16-.18.2-.36.22-.66.08-.3-.14-1.24-.46-2.36-1.46-.88-.78-1.46-1.74-1.64-2.04-.18-.3-.02-.46.12-.6.14-.14.3-.36.44-.54.14-.18.2-.3.3-.5.1-.2.04-.38-.02-.52-.08-.14-.68-1.62-.92-2.22-.24-.58-.5-.5-.68-.5h-.58c-.2 0-.52.08-.8.38-.28.3-1.04 1.02-1.04 2.48s1.06 2.88 1.22 3.08c.14.2 2.08 3.18 5.06 4.46.7.3 1.26.48 1.68.62.72.22 1.36.2 1.88.12.58-.08 1.74-.72 2-1.4.24-.7.24-1.28.16-1.4-.06-.14-.26-.22-.56-.36Z" />
    </svg>
  )
}
