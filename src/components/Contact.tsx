import { useState, type FormEvent } from 'react'
import { ArrowRight, Loader2 } from 'lucide-react'
import { useCopy } from '../i18n'
import { EMAIL, FORM_ENDPOINT, WHATSAPP, WHATSAPP_DISPLAY, whatsappHref } from '../site'
import { track } from '../analytics'

type Status = 'idle' | 'sending' | 'sent' | 'whatsapp' | 'error'

const FIELD =
  'w-full rounded-lg border border-white/10 bg-carbon px-4 py-3.5 text-[0.97rem] font-normal text-white outline-none transition-colors duration-200 placeholder:text-white/30 hover:border-white/20 focus:border-aqua'

const LABEL = 'mb-2 block text-[0.88rem] font-medium text-white/85'

export default function Contact() {
  const copy = useCopy()
  const c = copy.contact
  const [status, setStatus] = useState<Status>('idle')
  // WhatsApp is where clients answer fastest, so when there is a number and no
  // form backend the form becomes a pre-written WhatsApp message.
  const viaWhatsapp = !FORM_ENDPOINT && Boolean(WHATSAPP)
  const connected = Boolean(FORM_ENDPOINT || WHATSAPP || EMAIL)

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>
    track('contact_submit', { business: data.business || 'none' })
    setStatus('sending')

    if (!FORM_ENDPOINT) {
      const lines = [
        c.intro,
        '',
        `${c.business}: ${data.business}`,
        data.message,
        '',
        data.name,
        data.email,
      ]
        .filter((line) => line !== undefined)
        .join('\n')
        .trim()

      if (WHATSAPP) {
        track('whatsapp_click', { place: 'form' })
        window.open(whatsappHref(lines), '_blank', 'noopener')
        setStatus('whatsapp')
        return
      }
      if (EMAIL) {
        const subject = encodeURIComponent(`${data.business} · ${data.name}`)
        window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${encodeURIComponent(lines)}`
        setStatus('sent')
        return
      }
      setStatus('error')
      return
    }

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      })
      setStatus(response.ok ? 'sent' : 'error')
      if (response.ok) form.reset()
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contacto" className="relative overflow-hidden border-t border-white/[0.06] py-24 md:py-32">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{ background: 'radial-gradient(50% 60% at 15% 80%, rgba(0,206,209,0.09), transparent 70%)' }}
      />
      <div className="mx-auto grid max-w-page gap-14 px-5 sm:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
        <div>
          <h2 className="text-[clamp(2.1rem,5vw,3.9rem)] font-extrabold leading-[1.02] tracking-[-0.03em]">
            {c.heading}
          </h2>
          <p className="mt-6 max-w-md text-[1.05rem] leading-relaxed">
            {viaWhatsapp ? c.bodyWhatsapp : c.body}
          </p>

          {(WHATSAPP || EMAIL) && (
            <div className="mt-10">
              <p className="text-[0.9rem] text-growth">{c.direct}</p>
              <ul className="mt-3 flex flex-col gap-2 text-[1.05rem] font-medium text-white">
                {WHATSAPP && (
                  <li>
                    <a
                      href={whatsappHref(c.intro)}
                      target="_blank"
                      rel="noreferrer noopener"
                      onClick={() => track('whatsapp_click', { place: 'contact' })}
                      className="underline decoration-tide/50 underline-offset-4 hover:decoration-tide"
                    >
                      WhatsApp {WHATSAPP_DISPLAY}
                    </a>
                  </li>
                )}
                {EMAIL && (
                  <li>
                    <a href={`mailto:${EMAIL}`} className="underline decoration-tide/50 underline-offset-4 hover:decoration-tide">
                      {EMAIL}
                    </a>
                  </li>
                )}
              </ul>
            </div>
          )}
        </div>

        <form
          onSubmit={onSubmit}
          className="flex flex-col gap-5 rounded-2xl border border-white/[0.08] bg-surface p-6 sm:p-8"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="zc-name" className={LABEL}>{c.name}</label>
              <input id="zc-name" name="name" required autoComplete="name" className={FIELD} />
            </div>
            <div>
              <label htmlFor="zc-business" className={LABEL}>{c.business}</label>
              <select id="zc-business" name="business" required defaultValue="" className={`${FIELD} appearance-none bg-[length:14px] bg-[right_1rem_center] bg-no-repeat pr-10`}
                style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2300CED1' stroke-width='2.5'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")" }}
              >
                <option value="" disabled>
                  {c.businessPlaceholder}
                </option>
                {c.businessOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="zc-message" className={LABEL}>{c.message}</label>
            <textarea
              id="zc-message"
              name="message"
              required
              rows={4}
              placeholder={c.messageHint}
              className={`${FIELD} resize-none`}
            />
          </div>

          <div>
            <label htmlFor="zc-email" className={LABEL}>{viaWhatsapp ? c.emailOptional : c.email}</label>
            <input
              id="zc-email"
              name="email"
              type="email"
              required={!viaWhatsapp}
              autoComplete="email"
              spellCheck={false}
              className={FIELD}
            />
          </div>

          <button
            type="submit"
            disabled={status === 'sending'}
            className="press group mt-1 inline-flex w-full items-center justify-center gap-2 rounded-full bg-aqua px-7 py-4 text-[0.98rem] font-semibold text-ink hover:bg-white hover:text-carbon disabled:opacity-60 sm:w-fit"
          >
            {status === 'sending' ? c.sending : viaWhatsapp ? c.sendWhatsapp : c.send}
            {status === 'sending' ? (
              <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
            ) : (
              <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            )}
          </button>

          <p aria-live="polite" className="min-h-[1.25rem] text-[0.92rem] text-white/80">
            {status === 'sent' && c.sent}
            {status === 'whatsapp' && c.openedWhatsapp}
            {status === 'error' &&
              (connected ? (
                <>
                  {c.failed}{' '}
                  {EMAIL ? (
                    <a href={`mailto:${EMAIL}`} className="text-tide underline">{EMAIL}</a>
                  ) : (
                    <a href={whatsappHref(c.intro)} target="_blank" rel="noreferrer noopener" className="text-tide underline">
                      WhatsApp
                    </a>
                  )}
                </>
              ) : (
                c.unavailable
              ))}
          </p>
        </form>
      </div>
    </section>
  )
}
