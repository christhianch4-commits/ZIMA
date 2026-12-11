import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import BrowserFrame from './BrowserFrame'
import { useCopy } from '../i18n'
import { useReducedMotion } from '../useReducedMotion'
import { track } from '../analytics'
import type { Project } from '../copy'

export default function Work() {
  const copy = useCopy()
  return (
    <section id="proyectos" className="border-t border-white/[0.06] py-24 md:py-32">
      <div className="mx-auto max-w-page px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 className="text-[clamp(1.9rem,4.2vw,3.25rem)] font-bold leading-[1.05] tracking-[-0.025em]">
            {copy.work.heading}
          </h2>
          <p className="mt-5 max-w-xl text-[1.05rem] leading-relaxed">{copy.work.body}</p>
        </div>

        <div className="mt-16 flex flex-col gap-24 md:mt-20 md:gap-32">
          {copy.work.items.map((project, i) => (
            <ProjectRow key={project.host} project={project} flip={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectRow({ project, flip }: { project: Project; flip: boolean }) {
  const copy = useCopy()
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] })
  const scale = useTransform(scrollYProgress, [0, 1], [reduced ? 1 : 0.92, 1])
  const y = useTransform(scrollYProgress, [0, 1], [reduced ? 0 : 48, 0])

  return (
    <article
      ref={ref}
      className="grid items-center gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16"
    >
      <motion.a
        href={project.url}
        target="_blank"
        rel="noreferrer noopener"
        style={{ scale, y }}
        onClick={() => track('project_click', { project: project.host, place: 'image' })}
        className={`block ${flip ? 'lg:order-2' : ''}`}
        aria-label={`${project.name} ${copy.work.newTab}`}
      >
        <BrowserFrame address={project.host}>
          <img
            src={project.image}
            alt=""
            width={1280}
            height={800}
            loading="lazy"
            decoding="async"
            className="block aspect-[16/10] w-full object-cover object-top"
          />
        </BrowserFrame>
      </motion.a>

      <div className={flip ? 'lg:order-1' : ''}>
        <p className="text-[0.9rem] text-aqua">{project.kind}</p>
        <h3 className="mt-2 text-[clamp(1.7rem,3vw,2.4rem)] font-bold leading-tight tracking-[-0.02em]">
          {project.name}
        </h3>
        <p className="mt-4 max-w-md text-[1.02rem] leading-relaxed">{project.body}</p>
        <ul className="mt-6 flex flex-col gap-3">
          {project.features.map((feature) => (
            <li key={feature} className="flex items-center gap-3 text-[0.97rem] text-white/90">
              <span aria-hidden="true" className="h-0.5 w-4 shrink-0 rounded-full bg-aqua" />
              {feature}
            </li>
          ))}
        </ul>
        <a
          href={project.url}
          target="_blank"
          rel="noreferrer noopener"
          onClick={() => track('project_click', { project: project.host, place: 'link' })}
          className="press group mt-8 inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-[0.92rem] font-medium text-white hover:border-aqua/60"
        >
          {copy.work.visit}: {project.host}
          <span className="sr-only">{copy.work.newTab}</span>
          <ArrowUpRight
            aria-hidden="true"
            className="h-4 w-4 text-aqua transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </a>
      </div>
    </article>
  )
}
