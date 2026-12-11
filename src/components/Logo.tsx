/** Wordmark: ZIMA in carbon-white with the brand's cyan asterisk. */
export default function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`font-display text-[1.15rem] font-extrabold tracking-[-0.02em] text-white ${className}`}>
      ZIMA<span className="text-aqua">*</span>
    </span>
  )
}
