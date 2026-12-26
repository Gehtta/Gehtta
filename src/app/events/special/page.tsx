import EligibilityCheck from '@/components/events/EligibilityCheck'

// Special's real rules weren't given, so these are an example. Confirm them
// before this goes live.
export default function SpecialPage() {
  return <EligibilityCheck eventId="special" minAge={21} />
}
