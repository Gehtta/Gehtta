import { redirect } from 'next/navigation'

// The profile is now part of the first screen after signing up
export default function ProfileSetupPage() {
  redirect('/onboarding')
}
