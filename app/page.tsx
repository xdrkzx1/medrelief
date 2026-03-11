import type { Metadata } from 'next'
import HeroSection from '@/components/home/HeroSection'
import GlobalSearchBar from '@/components/home/GlobalSearchBar'
import QuickActions from '@/components/home/QuickActions'
import PopularTests from '@/components/home/PopularTests'
import WhyMedRelief from '@/components/home/WhyMedRelief'
import HowItWorks from '@/components/home/HowItWorks'
import Testimonials from '@/components/home/Testimonials'
import WhatsAppButton from '@/components/shared/WhatsAppButton'

export const metadata: Metadata = {
  title: 'MedRelief Diagnostic – Accurate Diagnostics in Bihar Sharif & Madhubani',
  description: 'Book blood tests, health packages, and home sample collection online. Download reports instantly. Serving Bihar Sharif and Madhubani at affordable prices.',
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <GlobalSearchBar />
      <QuickActions />
      <PopularTests />
      <WhyMedRelief />
      <HowItWorks />
      <Testimonials />
      <WhatsAppButton />
    </>
  )
}
