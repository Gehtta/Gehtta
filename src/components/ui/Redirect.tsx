'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

/** Sends someone on when a screen has moved or isn't theirs to see yet. */
export default function Redirect({ to }: { to: string }) {
  const router = useRouter()
  useEffect(() => router.replace(to), [router, to])
  return null
}
