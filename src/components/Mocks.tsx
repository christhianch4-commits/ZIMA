import { motion, type Variants } from 'framer-motion'
import { CalendarDays, Search, ShoppingBag } from 'lucide-react'
import { useCopy } from '../i18n'
import { useReducedMotion } from '../useReducedMotion'
import type { MockKind } from '../copy'

/**
 * Abstract interfaces, one per kind of business. They are illustrations, so
 * they carry interface labels only: no prices, names or numbers that could be
 * read as a real client's data.
 */

const EASE = [0.23, 1, 0.32, 1] as const

function useVariants() {
  const reduced = useReducedMotion()
  const group: Variants = {
    hide: {},
    show: { transition: { staggerChildren: reduced ? 0 : 0.045, delayChildren: 0.08 } },
  }
  const item: Variants = {
    hide: { opacity: 0, y: reduced ? 0 : 10 },
    show: { opacity: 1, y: 0, transition: { duration: reduced ? 0.2 : 0.45, ease: EASE } },
  }
  return { group, item }
}

const Bar = ({ w, tone = 'bg-white/15', h = 'h-2' }: { w: string; tone?: string; h?: string }) => (
  <span className={`block rounded-full ${h} ${tone}`} style={{ width: w }} />
)

function Restaurant({ active }: { active: boolean }) {
  const t = useCopy().mocks.restaurant
  const { group, item } = useVariants()
  return (
    <motion.div variants={group} initial="hide" animate={active ? 'show' : 'hide'} className="flex h-full flex-col gap-3 p-4 sm:p-5">
      <motion.div variants={item} className="flex items-center justify-between">
        <Bar w="22%" tone="bg-white/70" h="h-2.5" />
        <span className="rounded-full bg-aqua px-3 py-1.5 text-[10px] font-semibold text-carbon">{t.reserve}</span>
      </motion.div>
      <motion.div
        variants={item}
        className="relative h-[34%] overflow-hidden rounded-lg"
        style={{ background: 'linear-gradient(120deg, #26363a 0%, #1d2324 55%, #2a2a2d 100%)' }}
      >
        <span className="absolute right-[12%] top-1/2 h-[120%] -translate-y-1/2 rounded-full border-[6px] border-white/10 bg-white/[0.06]" style={{ aspectRatio: '1' }} />
        <span className="absolute right-[18%] top-1/2 h-[70%] -translate-y-1/2 rounded-full bg-aqua/25" style={{ aspectRatio: '1' }} />
        <div className="absolute bottom-4 left-4 flex w-1/2 flex-col gap-2">
          <Bar w="80%" tone="bg-white/80" h="h-3" />
          <Bar w="55%" tone="bg-white/30" />
        </div>
      </motion.div>
      <motion.div variants={item} className="flex gap-4 border-b border-white/[0.07] text-[10px]">
        {t.tabs.map((tab, i) => (
          <span key={tab} className={`pb-2 ${i === 0 ? 'border-b-2 border-aqua text-white' : 'text-growth'}`}>
            {tab}
          </span>
        ))}
      </motion.div>
      {[0, 1, 2].map((row) => (
        <motion.div key={row} variants={item} className="flex items-center gap-3">
          <span className="h-9 w-9 shrink-0 rounded-md bg-white/[0.08]" />
          <div className="flex flex-1 flex-col gap-1.5">
            <Bar w={`${58 - row * 9}%`} tone="bg-white/55" />
            <Bar w={`${78 - row * 6}%`} tone="bg-white/[0.12]" h="h-1.5" />
          </div>
          <span className="rounded-full border border-white/15 px-2.5 py-1 text-[9px] text-white">{t.order}</span>
        </motion.div>
      ))}
    </motion.div>
  )
}

function Business({ active }: { active: boolean }) {
  const t = useCopy().mocks.business
  const { group, item } = useVariants()
  return (
    <motion.div variants={group} initial="hide" animate={active ? 'show' : 'hide'} className="flex h-full flex-col gap-4 p-4 sm:p-5">
      <motion.div variants={item} className="flex items-center gap-4">
        <Bar w="18%" tone="bg-white/70" h="h-2.5" />
        <span className="ml-auto flex gap-3">
          <Bar w="2.2rem" tone="bg-white/15" h="h-1.5" />
          <Bar w="2.2rem" tone="bg-white/15" h="h-1.5" />
          <Bar w="2.2rem" tone="bg-white/15" h="h-1.5" />
        </span>
      </motion.div>
      <div className="grid flex-1 grid-cols-[1.25fr_1fr] gap-4">
        <motion.div variants={item} className="flex flex-col justify-center gap-2.5">
          <Bar w="92%" tone="bg-white/85" h="h-3.5" />
          <Bar w="70%" tone="bg-white/85" h="h-3.5" />
          <span className="mt-1.5 flex flex-col gap-1.5">
            <Bar w="88%" tone="bg-white/15" h="h-1.5" />
            <Bar w="76%" tone="bg-white/15" h="h-1.5" />
          </span>
          <span className="mt-2 w-fit rounded-full bg-aqua px-3 py-1.5 text-[10px] font-semibold text-carbon">{t.quote}</span>
        </motion.div>
        <motion.div variants={item} className="flex flex-col gap-2 rounded-lg border border-white/[0.08] bg-white/[0.03] p-3">
          {[0, 1, 2].map((f) => (
            <span key={f} className="h-6 rounded-md border border-white/[0.08] bg-carbon" />
          ))}
          <span className="h-10 rounded-md border border-white/[0.08] bg-carbon" />
          <span className="mt-auto rounded-md bg-white/90 py-1.5 text-center text-[10px] font-semibold text-carbon">{t.send}</span>
        </motion.div>
      </div>
      <motion.p variants={item} className="text-[10px] text-growth">{t.services}</motion.p>
      <div className="grid grid-cols-3 gap-3">
        {[0, 1, 2].map((c) => (
          <motion.div key={c} variants={item} className="flex flex-col gap-2 rounded-lg bg-white/[0.04] p-3">
            <span className="h-4 w-4 rounded bg-aqua/30" />
            <Bar w="70%" tone="bg-white/50" h="h-1.5" />
            <Bar w="90%" tone="bg-white/[0.12]" h="h-1.5" />
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

// Slots per day: [startRow, span, tone]. Rows are half-hour steps.
const SLOTS: [number, number, 'aqua' | 'grey'][][] = [
  [[0, 2, 'aqua'], [3, 1, 'grey'], [5, 2, 'aqua']],
  [[1, 1, 'grey'], [2, 2, 'aqua'], [6, 1, 'grey']],
  [[0, 1, 'aqua'], [4, 2, 'aqua']],
  [[2, 1, 'grey'], [3, 2, 'aqua'], [6, 1, 'aqua']],
  [[1, 2, 'aqua'], [5, 1, 'grey']],
]

function Clinic({ active }: { active: boolean }) {
  const t = useCopy().mocks.clinic
  const { group, item } = useVariants()
  return (
    <motion.div variants={group} initial="hide" animate={active ? 'show' : 'hide'} className="flex h-full">
      <motion.div variants={item} className="flex w-11 shrink-0 flex-col items-center gap-3 border-r border-white/[0.06] py-4">
        <span className="h-5 w-5 rounded-md bg-aqua/80" />
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className="h-4 w-4 rounded bg-white/10" />
        ))}
      </motion.div>
      <div className="flex flex-1 flex-col gap-3 p-4 sm:p-5">
        <motion.div variants={item} className="flex items-center gap-2">
          <CalendarDays aria-hidden="true" className="h-3.5 w-3.5 text-aqua" />
          <span className="text-[11px] font-medium text-white">{t.title}</span>
          <span className="ml-auto rounded-full bg-aqua px-3 py-1.5 text-[10px] font-semibold text-carbon">{t.book}</span>
        </motion.div>
        <div className="grid flex-1 grid-cols-5 gap-2">
          {t.days.map((day, d) => (
            <div key={day} className="flex flex-col gap-1.5">
              <motion.span variants={item} className={`text-center text-[10px] ${d === 1 ? 'text-aqua' : 'text-growth'}`}>
                {day}
              </motion.span>
              <div className="relative grid flex-1 grid-rows-8 gap-1 rounded-md bg-white/[0.025] p-1">
                {SLOTS[d].map(([start, span, tone], s) => (
                  <motion.span
                    key={s}
                    variants={item}
                    className={`rounded ${tone === 'aqua' ? 'bg-aqua/70' : 'bg-white/15'}`}
                    style={{ gridRow: `${start + 1} / span ${span}` }}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

const TINTS = ['#2b3a3c', '#33302c', '#2c2f38', '#3a2f33', '#2e3530', '#30303a']

function Store({ active }: { active: boolean }) {
  const t = useCopy().mocks.store
  const { group, item } = useVariants()
  const reduced = useReducedMotion()
  return (
    <motion.div variants={group} initial="hide" animate={active ? 'show' : 'hide'} className="flex h-full flex-col gap-3 p-4 sm:p-5">
      <motion.div variants={item} className="flex items-center gap-3">
        <Bar w="14%" tone="bg-white/70" h="h-2.5" />
        <span className="ml-2 flex h-7 flex-1 items-center gap-2 rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 text-[10px] text-growth">
          <Search aria-hidden="true" className="h-3 w-3" />
          {t.search}
        </span>
        <span className="relative" aria-label={t.cart}>
          <ShoppingBag aria-hidden="true" className="h-4 w-4 text-white" />
          <motion.span
            key={active ? 'on' : 'off'}
            initial={reduced ? false : { scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: active ? 0.9 : 0, type: 'spring', stiffness: 520, damping: 22 }}
            className="absolute -right-2 -top-2 flex h-3.5 min-w-3.5 items-center justify-center rounded-full bg-aqua px-1 text-[8px] font-bold text-carbon"
          >
            {active ? 2 : 1}
          </motion.span>
        </span>
      </motion.div>
      <motion.div variants={item} className="flex gap-2 text-[10px]">
        {t.filters.map((f, i) => (
          <span key={f} className={`rounded-full px-2.5 py-1 ${i === 0 ? 'bg-white text-carbon' : 'border border-white/[0.12] text-growth'}`}>
            {f}
          </span>
        ))}
      </motion.div>
      <div className="grid flex-1 grid-cols-3 gap-3">
        {TINTS.map((tint, i) => (
          <motion.div key={tint} variants={item} className="flex flex-col gap-1.5">
            <span className="flex-1 rounded-md" style={{ background: tint, minHeight: '2.2rem' }} />
            <Bar w="75%" tone="bg-white/50" h="h-1.5" />
            <span className="flex items-center justify-between">
              <Bar w="30%" tone="bg-white/20" h="h-1.5" />
              <span className={`rounded px-1.5 py-0.5 text-[8px] ${i === 1 ? 'bg-aqua font-semibold text-carbon' : 'border border-white/[0.12] text-white'}`}>
                {t.add}
              </span>
            </span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

export const MOCK_ADDRESS: Record<MockKind, string> = {
  restaurant: 'turestaurante.com',
  business: 'tuempresa.com',
  clinic: 'app.tuclinica.com',
  store: 'tutienda.com',
}

export default function Mock({ kind, active }: { kind: MockKind; active: boolean }) {
  switch (kind) {
    case 'restaurant':
      return <Restaurant active={active} />
    case 'business':
      return <Business active={active} />
    case 'clinic':
      return <Clinic active={active} />
    case 'store':
      return <Store active={active} />
  }
}
