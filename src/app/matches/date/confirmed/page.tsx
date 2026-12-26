import { redirect } from 'next/navigation'

export default function DateMatchedPage() {
  redirect('/matches/date/reserve?new=1')
}
