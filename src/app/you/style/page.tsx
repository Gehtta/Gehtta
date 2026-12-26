import YourStyle from '@/components/onboarding/YourStyle'

export default function MyStylePage() {
  return (
    <main className="min-h-screen bg-accent-primary">
      <div className="max-w-md px-6 py-10 lg:px-0">
        <YourStyle nextHref="/you" nextLabel="Back to my profile" />
      </div>
    </main>
  )
}
