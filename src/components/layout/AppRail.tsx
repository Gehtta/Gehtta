'use client'

import { usePathname } from 'next/navigation'
import { SidebarContent } from '@/components/home/Sidebar'

const APP_AREAS = ['/home', '/events', '/matches', '/circle', '/you', '/notifications']
// Nothing else on screen while you're listening or on a call
const FULL_FOCUS = ['/events/session', '/matches/call']

/** The menu, always open on wide screens. Phones keep the menu button. */
export default function AppRail() {
  const pathname = usePathname()
  const inside = (area: string) => pathname === area || pathname.startsWith(`${area}/`)

  if (!APP_AREAS.some(inside) || FULL_FOCUS.some(inside)) return null

  return (
    <aside
      data-app-rail
      className="fixed inset-y-0 left-0 z-30 hidden w-68 flex-col border-r border-accent-mid/50 bg-white px-5 py-6 lg:flex"
    >
      <SidebarContent />
    </aside>
  )
}
