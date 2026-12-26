'use client'

import { CalendarPlus } from 'lucide-react'
import { nextStart, type EventListing } from '@/data/events'

const stamp = (date: Date) => date.toISOString().replace(/[-:]|\.\d{3}/g, '')

/** Downloads a small file that Google, Apple and Outlook calendars all open. */
export default function AddToCalendar({ event, className }: { event: EventListing; className?: string }) {
  if (!event.starts) return null
  const { starts, name } = event

  const handleClick = () => {
    const start = nextStart(starts)
    const file = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Gehtta//EN',
      'BEGIN:VEVENT',
      `UID:${event.id}-${stamp(start)}@gehtta`,
      `DTSTAMP:${stamp(new Date())}`,
      `DTSTART:${stamp(start)}`,
      `DTEND:${stamp(new Date(start.getTime() + 60 * 60 * 1000))}`,
      `SUMMARY:${name}`,
      `DESCRIPTION:Find a quiet spot and your earphones. ${window.location.origin}/home`,
      'BEGIN:VALARM',
      'TRIGGER:-PT30M',
      'ACTION:DISPLAY',
      `DESCRIPTION:${name} starts in 30 minutes`,
      'END:VALARM',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n')
    const url = URL.createObjectURL(new Blob([file], { type: 'text/calendar' }))
    const link = document.createElement('a')
    link.href = url
    link.download = `${event.id}.ics`
    link.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  return (
    <button type="button" onClick={handleClick} className={className}>
      <CalendarPlus size={20} /> Add to my calendar
    </button>
  )
}
