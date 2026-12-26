import { redirect } from 'next/navigation'

// Choosing the place is part of the table page now
export default function PickRestaurantPage() {
  redirect('/matches/date/reserve')
}
