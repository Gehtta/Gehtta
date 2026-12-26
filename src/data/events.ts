export type EventListing = {
  id: string
  name: string
  subtitle: string
  /** 0 is Sunday. Missing while the time is still to be confirmed. */
  starts?: { day: number; hour: number; minute: number }
  price: number
  seatsLeftMale: number
  seatsLeftFemale: number
  actionLabel: 'Join' | 'Apply'
  badgeColor: 'soft' | 'mid' | 'primary'
}

// Every evening is created with an even split of men and women. Places left
// drifts uneven as people join. Example data until the backend is connected.
export const eventListings: EventListing[] = [
  {
    id: 'gehtta-classic',
    name: 'Gehtta Classic',
    subtitle: 'Friday, 8:00 PM. Free',
    starts: { day: 5, hour: 20, minute: 0 },
    price: 0,
    seatsLeftMale: 6,
    seatsLeftFemale: 4,
    actionLabel: 'Join',
    badgeColor: 'soft',
  },
  {
    id: 'special',
    name: 'Special',
    subtitle: 'Saturday, 7:30 PM. ₦1,850',
    starts: { day: 6, hour: 19, minute: 30 },
    price: 1850,
    seatsLeftMale: 3,
    seatsLeftFemale: 2,
    actionLabel: 'Apply',
    badgeColor: 'mid',
  },
  {
    id: 'match-make',
    name: 'Match-Make',
    subtitle: 'We pick who you meet. ₦2,645',
    price: 2645,
    seatsLeftMale: 2,
    seatsLeftFemale: 3,
    actionLabel: 'Apply',
    badgeColor: 'primary',
  },
]

export const findEvent = (id: string | null) => eventListings.find((event) => event.id === id)

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

export const dayOf = (event: EventListing) => (event.starts ? DAYS[event.starts.day] : null)

/** The next time this evening happens. */
export function nextStart({ day, hour, minute }: NonNullable<EventListing['starts']>) {
  const date = new Date()
  date.setHours(hour, minute, 0, 0)
  date.setDate(date.getDate() + ((day - date.getDay() + 7) % 7))
  if (date <= new Date()) date.setDate(date.getDate() + 7)
  return date
}
