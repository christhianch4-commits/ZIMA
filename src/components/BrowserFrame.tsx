import type { ReactNode } from 'react'

interface BrowserFrameProps {
  address: string
  children: ReactNode
  className?: string
}

/** A quiet browser chrome so mock-ups and screenshots read as real sites. */
export default function BrowserFrame({ address, children, className = '' }: BrowserFrameProps) {
  return (
    <div
      className={`overflow-hidden rounded-xl border border-white/[0.08] bg-[#141415] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)] ${className}`}
    >
      <div className="flex h-9 items-center gap-3 border-b border-white/[0.06] px-3.5">
        <div aria-hidden="true" className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        </div>
        <div className="mx-auto flex h-6 w-full max-w-[16rem] items-center justify-center rounded-md bg-white/[0.05] px-3 text-[11px] font-normal text-growth">
          <span className="truncate">{address}</span>
        </div>
        <span aria-hidden="true" className="w-[42px]" />
      </div>
      <div className="relative">{children}</div>
    </div>
  )
}
