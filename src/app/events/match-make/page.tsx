import EligibilityCheck from '@/components/events/EligibilityCheck'

export default function MatchMakePage() {
  return <EligibilityCheck eventId="match-make" minAge={21} needsIncome />
}
