import Hero from '@/components/landing/Hero'
import Statement from '@/components/landing/Statement'
import HowItWorks from '@/components/landing/HowItWorks'
import GoingSomewhere from '@/components/landing/GoingSomewhere'
import NotOnDisplay from '@/components/landing/NotOnDisplay'
import HostSection from '@/components/landing/HostSection'
import SafetySection from '@/components/landing/SafetySection'
import FinalCTA from '@/components/landing/FinalCTA'
import Footer from '@/components/landing/Footer'

export default function LandingPage() {
  return (
    <>
      <Hero />
      <main>
        <Statement />
        <HowItWorks />
        <GoingSomewhere />
        <NotOnDisplay />
        <HostSection />
        <SafetySection />
        <FinalCTA />
      </main>
      <Footer />
    </>
  )
}
