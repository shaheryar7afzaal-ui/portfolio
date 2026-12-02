'use client'

import { useEffect } from 'react'

/**
 * Framer Motion's scroll tracking relies on ResizeObserver. When page height shifts
 * mid-frame the browser emits a benign "ResizeObserver loop" notice that the dev
 * overlay reports as an error. A capture-phase listener runs before the overlay's
 * bubble-phase listener at the window target, so it can swallow just this notice.
 */
export function ResizeObserverNoiseFilter() {
  useEffect(() => {
    const handleError = (event: ErrorEvent) => {
      if (event.message?.startsWith('ResizeObserver loop')) {
        event.stopImmediatePropagation()
        event.preventDefault()
      }
    }
    window.addEventListener('error', handleError, true)
    return () => window.removeEventListener('error', handleError, true)
  }, [])

  return null
}
