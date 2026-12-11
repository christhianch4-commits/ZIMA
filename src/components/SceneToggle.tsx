import { Moon, Sun } from 'lucide-react'
import { useCopy } from '../i18n'
import type { Scene } from '../useScene'

interface SceneToggleProps {
  scene: Scene
  onToggle: () => void
}

/**
 * Day / night switch for the hero. A cyan pill slides under whichever half is
 * on, and the clifftop behind it changes light to match.
 */
export default function SceneToggle({ scene, onToggle }: SceneToggleProps) {
  const copy = useCopy()
  const isNight = scene === 'night'

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={isNight}
      aria-label={copy.hero.sceneLabel}
      className="press group relative grid h-11 grid-cols-2 items-center rounded-full border border-white/15 bg-carbon/60 p-1 text-[0.8rem] font-medium backdrop-blur-md hover:border-aqua/50"
    >
      <span
        aria-hidden="true"
        className="absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-aqua shadow-[0_0_18px_rgba(0,206,209,0.45)] transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{ transform: isNight ? 'translateX(100%)' : 'translateX(0)' }}
      />
      <span
        className={`relative z-10 flex items-center justify-center gap-1.5 px-3.5 transition-colors duration-500 ${
          isNight ? 'text-white/70' : 'text-carbon'
        }`}
      >
        <Sun aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={2.2} />
        {copy.hero.sceneDay}
      </span>
      <span
        className={`relative z-10 flex items-center justify-center gap-1.5 px-3.5 transition-colors duration-500 ${
          isNight ? 'text-carbon' : 'text-white/70'
        }`}
      >
        <Moon aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={2.2} />
        {copy.hero.sceneNight}
      </span>
    </button>
  )
}
