'use client'

import React from 'react'
import { usePathname } from 'next/navigation'

type Props = {
  /**
   * Route predicates to suppress children on.
   * - string: exact path match (e.g., "/signin")
   * - RegExp: pattern match (e.g., /^\/auth\//)
   */
  paths: (string | RegExp)[]
  children: React.ReactNode
}

/**
 * HideOnPath
 * -----------------------------------------------------------------------------
 * Client-side gate that prevents rendering its children on disallowed routes.
 *
 * Intent:
 * - Keep global chrome (e.g., navbar) out of authentication and other public
 *   routes without entangling route logic into the components themselves.
 *
 * Rationale:
 * - For chrome, it’s safer to decide visibility on the client using pathname
 *   to avoid SSR hydration drift stemming from conditional shells.
 *
 * Cost:
 * - O(n) over provided patterns; negligible at typical list sizes.
 */
export function HideOnPath({ paths, children }: Props) {
  const pathname = usePathname()

  const shouldHide = paths.some((p) =>
    typeof p === 'string' ? pathname === p : p.test(pathname)
  )

  // Fail closed on match — if a route is deemed public, suppress chrome.
  if (shouldHide) return null
  return <>{children}</>
}