import { useCopy } from '../i18n'

export default function Services() {
  const copy = useCopy()
  return (
    <section id="servicios" className="border-t border-white/[0.06] py-24 md:py-32">
      <div className="mx-auto grid max-w-page gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="text-[clamp(1.9rem,4.2vw,3.25rem)] font-bold leading-[1.05] tracking-[-0.025em]">
            {copy.services.heading}
          </h2>
          <p className="mt-5 max-w-md text-[1.05rem] leading-relaxed">{copy.services.body}</p>
        </div>

        <ul className="border-t border-white/[0.08]">
          {copy.services.items.map((service) => (
            <li
              key={service.title}
              className="group relative grid gap-2 border-b border-white/[0.08] py-7 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] sm:gap-10 sm:py-8"
            >
              <span
                aria-hidden="true"
                className="absolute left-0 top-0 h-px w-full origin-left scale-x-0 bg-aqua transition-transform duration-500 ease-out group-hover:scale-x-100"
              />
              <h3 className="text-[1.2rem] font-bold leading-snug tracking-[-0.01em] sm:text-[1.3rem]">
                {service.title}
              </h3>
              <p className="text-[1rem] leading-relaxed">{service.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
