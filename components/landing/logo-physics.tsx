'use client'

import { useEffect } from 'react'

/** Loads the physics once the hero has settled, because letters and windows are measured. */
export function LogoPhysics() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let stop: (() => void) | undefined
    let cancelled = false

    async function start() {
      const loaded = new Promise<void>((resolve) => {
        if (document.readyState === 'complete') resolve()
        else addEventListener('load', () => resolve(), { once: true })
      })
      const [{ startLogoPhysics }] = await Promise.all([import('@/lib/logo-physics'), loaded, document.fonts.ready])
      const entrance = document.querySelector('.hero')?.getAnimations({ subtree: true }) ?? []
      await Promise.allSettled(entrance.map((animation) => animation.finished))
      if (!cancelled) stop = startLogoPhysics()
    }

    void start()
    return () => {
      cancelled = true
      stop?.()
    }
  }, [])

  return null
}
