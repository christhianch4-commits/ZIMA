/**
 * The handful of real-world values that change when the business changes.
 * Everything else in the app reads from here.
 */

/**
 * The canonical origin, no trailing slash. Everything that has to be an
 * absolute URL derives from this: hreflang, canonical, the social card image,
 * robots.txt and the sitemap.
 *
 * It points at the Vercel address until Zima has a domain of its own. It used
 * to say zima.agency, which belongs to someone else: every canonical, hreflang
 * and sitemap entry was telling search engines to rank that site instead.
 * When the domain is bought, change it here (or set SITE_URL at build time).
 */
export const SITE_URL = 'https://zima-three.vercel.app'

/**
 * Where the mail links land. Empty hides them. Fill it with a mailbox Zima
 * actually reads: the old hola@zima.agency lived on a domain Zima does not own,
 * so every lead sent there was lost.
 */
export const EMAIL = ''

/**
 * WhatsApp number in international format, digits only (593 + number without
 * the leading 0, e.g. '593991234567'). Empty hides every WhatsApp button.
 */
export const WHATSAPP = '593968317392'

/** The same number written the way people read it aloud in Ecuador. */
export const WHATSAPP_DISPLAY = '+593 96 831 7392'

/**
 * POST target for the contact form. Any service that accepts a JSON POST
 * works (Formspree, Web3Forms, a Vercel function). Left empty, the form hands
 * the message to WhatsApp already written, or to the mail client if there is
 * no WhatsApp number.
 */
export const FORM_ENDPOINT = ''

/** Only real profiles. A link to linkedin.com's home page reads as unfinished. */
export const SOCIALS: { label: string; href: string }[] = []

/** wa.me link with an optional message already typed for the visitor. */
export function whatsappHref(text = ''): string {
  const query = text ? `?text=${encodeURIComponent(text)}` : ''
  return `https://wa.me/${WHATSAPP}${query}`
}
