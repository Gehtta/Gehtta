import { redirect } from 'next/navigation'

// Suggested times are answered on the matches page now
export default function ReviewSchedulePage() {
  redirect('/matches')
}
