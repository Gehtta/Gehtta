'use client'

import { useSyncExternalStore } from 'react'

/**
 * Where someone is in Gehtta, kept in this browser until accounts are connected
 * to the backend. Never put a NIN, a real name or a password in here.
 *
 * `started` is false for anyone who hasn't signed up in this browser. They see
 * the example member, who has done everything already.
 */
export type Journey = {
  started: boolean
  email: string
  who: 'woman' | 'man'
  secretName: string
  dateOfBirth: string
  work: string
  city: string
  answers: Record<string, string>
  topicSet: number
  income: string
  nin: boolean
  voiceSeconds: number
  photo: boolean
  /** The evening being joined right now */
  joining: string | null
  places: string[]
  attended: boolean
  /** Agreed call times, by name */
  callTimes: Record<string, string>
  /** Times suggested and not answered yet, by name */
  sentTimes: Record<string, string[]>
  restaurant: string
  tablePaid: boolean
  justEnded: boolean
}

const EXAMPLE: Journey = {
  started: false,
  email: 'amara@example.com',
  who: 'woman',
  secretName: 'Lila',
  dateOfBirth: '1997-04-12',
  work: 'Architect',
  city: 'Lagos',
  answers: {},
  topicSet: 0,
  income: '',
  nin: true,
  voiceSeconds: 38,
  photo: true,
  joining: null,
  places: ['gehtta-classic'],
  attended: true,
  callTimes: {},
  sentTimes: {},
  restaurant: 'Ilé Garden',
  tablePaid: false,
  justEnded: false,
}

const NEW_MEMBER: Journey = {
  ...EXAMPLE,
  started: true,
  secretName: '',
  dateOfBirth: '',
  work: '',
  nin: false,
  voiceSeconds: 0,
  photo: false,
  places: [],
  attended: false,
}

const KEY = 'gehtta-journey'
const listeners = new Set<() => void>()
let current: Journey | null = null

function read(): Journey {
  if (current) return current
  try {
    const saved = localStorage.getItem(KEY)
    current = saved ? { ...EXAMPLE, ...JSON.parse(saved) } : EXAMPLE
  } catch {
    current = EXAMPLE
  }
  return current!
}

export function getJourney() {
  return read()
}

export function updateJourney(changes: Partial<Journey>) {
  current = { ...read(), ...changes }
  try {
    localStorage.setItem(KEY, JSON.stringify(current))
  } catch {
    // Private browsing can refuse storage. It still works until the tab closes.
  }
  listeners.forEach((listener) => listener())
}

export function startJourney(changes: Partial<Journey>) {
  updateJourney({ ...NEW_MEMBER, ...changes })
}

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export const useJourney = () => useSyncExternalStore(subscribe, read, () => EXAMPLE)

const never = () => () => {}

/** False while the page is still the server's copy, before this browser's data is in. */
export const useReady = () => useSyncExternalStore(never, () => true, () => false)

export function ageOf({ dateOfBirth }: Journey) {
  const born = new Date(dateOfBirth)
  const now = new Date()
  const hadBirthday =
    now.getMonth() > born.getMonth() ||
    (now.getMonth() === born.getMonth() && now.getDate() >= born.getDate())
  return now.getFullYear() - born.getFullYear() - (hadBirthday ? 0 : 1)
}

export const checksDone = (me: Journey) => me.nin && me.voiceSeconds > 0

/**
 * Where joining an evening goes next. The NIN check and voice intro come
 * first, then payment if it has a price, then the place is saved.
 */
export function continueJoining(eventId: string | null, isPaidEvent: boolean): string {
  updateJourney({ joining: eventId })
  if (!checksDone(read())) return '/events/ready'
  if (!eventId) return '/events'
  if (isPaidEvent) return `/events/${eventId}`
  return savePlace(eventId)
}

export function savePlace(eventId: string): string {
  const { places } = read()
  updateJourney({ joining: eventId, places: [...places.filter((id) => id !== eventId), eventId] })
  return '/events/booked'
}
