import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useReducedMotion } from '../useReducedMotion'
import type { Scene } from '../useScene'

/**
 * The two matched takes of the same clifftop, stacked and cross-faded.
 *
 * Three movements sit on separate elements so their transforms never fight:
 *   1. parallax   — outer, driven by page scroll
 *   2. ken burns  — middle, a slow CSS scale that never stops
 *   3. cross-fade — inner, the day/night swap
 *
 * Anyone who asked their system for less motion gets the still frames instead
 * of the loops, and each layer keeps a gradient behind it that stands in while
 * the media loads, or entirely if it fails.
 */

const FADE_MS = 1600

// The takes are already slowed and interpolated to a real 24 fps on disk, so
// they play at their own speed. Dropping playbackRate below 1 would only hold
// each frame twice and hand back the judder that was just encoded out.
const PLAYBACK_RATE = 1

interface Layer {
  scene: Scene
  video: string
  poster: string
  /** Stands in while the video loads: golden hour, and the lamp's warm pool. */
  fallback: string
  /** Each take needs its own scrim: the day plate is far brighter. */
  scrim: string
  filter?: string
}

const LAYERS: Layer[] = [
  {
    scene: 'day',
    video: '/hero-day.mp4',
    poster: '/hero-day.jpg',
    fallback:
      'radial-gradient(120% 95% at 78% 32%, #ffdda6 0%, #e5b076 16%, #a89177 34%, #5d7484 56%, #23405a 80%, #0e1c29 100%)',
    scrim:
      'linear-gradient(to top, rgba(26,26,27,0.96) 0%, rgba(26,26,27,0.82) 14%, rgba(26,26,27,0.55) 30%, rgba(26,26,27,0.18) 52%, rgba(26,26,27,0.1) 76%, rgba(26,26,27,0.5) 100%)',
    filter: 'contrast(1.08) saturate(1.06)',
  },
  {
    scene: 'night',
    video: '/hero-night.mp4',
    poster: '/hero-night.jpg',
    fallback:
      'radial-gradient(100% 80% at 52% 26%, #ffc074 0%, #b07a4e 7%, #3d4d68 26%, #16263c 52%, #060c16 100%)',
    scrim:
      'linear-gradient(to top, rgba(26,26,27,0.94) 0%, rgba(26,26,27,0.6) 20%, rgba(26,26,27,0.18) 46%, rgba(26,26,27,0.08) 76%, rgba(26,26,27,0.5) 100%)',
  },
]

export default function HeroScene({ scene }: { scene: Scene }) {
  const ref = useRef<HTMLDivElement>(null)
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({})
  const [failed, setFailed] = useState<Partial<Record<Scene, boolean>>>({})
  // The off-screen take is not worth blocking the first paint for, so it only
  // mounts once the page has settled. Until then its layer shows the still.
  const [warmed, setWarmed] = useState(false)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const timer = window.setTimeout(() => setWarmed(true), 2500)
    return () => window.clearTimeout(timer)
  }, [])

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  // The plate trails the page as the hero scrolls away.
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '9%'])

  // Only the visible take decodes; the hidden one is parked once it has faded.
  useEffect(() => {
    if (reducedMotion) return

    const cleanups: Array<() => void> = []
    const outgoing = LAYERS.find((layer) => layer.scene !== scene)
    const outgoingEl = outgoing ? videoRefs.current[outgoing.scene] : null

    for (const layer of LAYERS) {
      const video = videoRefs.current[layer.scene]
      if (!video) continue

      video.playbackRate = PLAYBACK_RATE

      if (layer.scene !== scene) {
        const timer = window.setTimeout(() => video.pause(), FADE_MS + 120)
        cleanups.push(() => window.clearTimeout(timer))
        continue
      }

      // Both takes frame the same clifftop from the same locked-off camera, so
      // line the incoming one up with the outgoing one. Otherwise the dissolve
      // carries the clouds jumping to another position, and it reads as two
      // clips rather than one place changing light. Read the position inside
      // start(), so a deferred seek still lands on the current frame.
      const start = () => {
        if (outgoingEl && outgoingEl.readyState >= 2) {
          try {
            video.currentTime = outgoingEl.currentTime
          } catch {
            // Not seekable; it just starts wherever it is.
          }
        }
        void video.play().catch(() => {})
      }

      if (video.readyState >= 1) {
        start()
      } else {
        // The very first toggle can land before this take has its metadata,
        // which is exactly when a mismatched dissolve would be noticed.
        video.addEventListener('loadedmetadata', start, { once: true })
        cleanups.push(() => video.removeEventListener('loadedmetadata', start))
      }
    }

    return () => cleanups.forEach((undo) => undo())
  }, [scene, reducedMotion, warmed])

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden">
      <motion.div
        style={{ y }}
        className="absolute -top-[8%] left-0 h-[116%] w-full will-change-transform"
      >
        <div className="absolute inset-0">
          {LAYERS.map((layer) => (
            <div
              key={layer.scene}
              className="absolute inset-0 transition-opacity ease-[cubic-bezier(0.4,0,0.2,1)]"
              style={{
                opacity: scene === layer.scene ? 1 : 0,
                transitionDuration: `${FADE_MS}ms`,
                backgroundImage: layer.fallback,
              }}
            >
              {reducedMotion ||
              failed[layer.scene] ||
              !(layer.scene === scene || warmed) ? (
                <img
                  src={layer.poster}
                  alt=""
                  draggable={false}
                  className="h-full w-full select-none object-cover"
                  style={{ filter: layer.filter }}
                />
              ) : (
                <video
                  ref={(el) => {
                    videoRefs.current[layer.scene] = el
                    if (el) el.playbackRate = PLAYBACK_RATE
                  }}
                  src={layer.video}
                  poster={layer.poster}
                  autoPlay={layer.scene === scene}
                  loop
                  muted
                  playsInline
                  preload="auto"
                  aria-hidden="true"
                  onError={() =>
                    setFailed((current) => ({ ...current, [layer.scene]: true }))
                  }
                  className="h-full w-full select-none object-cover"
                  style={{ filter: layer.filter }}
                />
              )}
              <div
                className="pointer-events-none absolute inset-0"
                style={{ backgroundImage: layer.scrim }}
              />
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
