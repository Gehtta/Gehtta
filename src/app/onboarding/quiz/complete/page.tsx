import YourStyle from '@/components/onboarding/YourStyle'

export default function StyleResultPage() {
  return (
    <main className="min-h-screen bg-accent-primary">
      <div className="mx-auto max-w-md px-6 py-10">
        <YourStyle nextHref="/home" nextLabel="See this week's events" />
      </div>
    </main>
  )
}
