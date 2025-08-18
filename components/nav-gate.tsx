'use client'

import { useEffect, useState } from 'react'
import supabase from '@/supabase/supabase.setup/db'

type Props = { children: React.ReactNode }

/**
 * NavGate
 * Gate rendering behind an authenticated Supabase session.
 *
 * Rationale:
 * - Client-only to avoid SSR/CSR hydration drift for conditional chrome.
 * - Subscribes to auth transitions to keep UI state in lockstep with session.
 * - Fails closed (returns null) while resolving or when unauthenticated.
 */
export function NavGate({ children }: Props) {
  const [authed, setAuthed] = useState<boolean | null>(null)

  useEffect(() => {
    let mounted = true

    supabase.auth
      .getUser()
      .then(({ data: { user } }) => {
        if (!mounted) return
        setAuthed(Boolean(user))
      })
      .catch(() => {
        if (!mounted) return
        setAuthed(false)
      })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!mounted) return
      setAuthed(Boolean(session?.user))
    })

    return () => {
      mounted = false
      subscription?.unsubscribe()
    }
  }, [])

  if (!authed) return null
  return <>{children}</>
}