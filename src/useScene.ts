import { useCallback, useEffect, useRef, useState } from 'react'

export type Scene = 'day' | 'night'

const STORAGE_KEY = 'zima-scene'

/** Browser bar colour for each theme, matching --bg in index.css. */
const THEME_COLOR: Record<Scene, string> = { day: '#F3F6F6', night: '#1A1A1B' }

function readStored(): Scene {
  if (typeof window === 'undefined') return 'day'
  try {
    return window.localStorage.getItem(STORAGE_KEY) === 'night' ? 'night' : 'day'
  } catch {
    return 'day'
  }
}

/**
 * Scene state for the hero, mirrored onto <html data-scene> and persisted.
 * The whole page themes off that attribute: day is light, night is carbon.
 * An inline script in index.html sets it before the first paint, so a visitor
 * who chose night never sees the light page flash first.
 */
export function useScene() {
  // Starts where the prerendered markup starts. Reading the stored choice here
  // would make the first client render disagree with the server's, and React
  // would throw the prerendered tree away and rebuild it from scratch.
  const [scene, setScene] = useState<Scene>('day')
  const mounted = useRef(false)

  useEffect(() => {
    const saved = readStored()
    if (saved !== 'day') setScene(saved)
  }, [])

  useEffect(() => {
    // The first pass still holds the server's 'day'. Writing it would undo the
    // inline script's night for a frame, so wait for the stored choice.
    if (!mounted.current) {
      mounted.current = true
      return
    }
    const root = document.documentElement
    root.dataset.scene = scene
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLOR[scene])
    try {
      window.localStorage.setItem(STORAGE_KEY, scene)
    } catch {
      // Private browsing — the choice just will not survive a reload.
    }
  }, [scene])

  const toggle = useCallback(() => {
    // Let the page colours cross-fade with the photo, then drop the rule so
    // ordinary hovers keep their own timing.
    const root = document.documentElement
    root.classList.add('scene-swap')
    window.setTimeout(() => root.classList.remove('scene-swap'), 650)
    setScene((current) => (current === 'day' ? 'night' : 'day'))
  }, [])

  return { scene, toggle }
}
