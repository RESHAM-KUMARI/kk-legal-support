'use client'
import Hero from '@/components/layout/Hero'
import Services from '@/components/sections/Services'
import Features from '@/components/sections/Features'
import Testimonials from '@/components/sections/Testimonials'
import Advocate from '@/components/Advocates/AdvocateCard'
import CTA from '@/components/sections/CTA'

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Features />
      <Testimonials />
      <Advocate/>
      <CTA />
    </>
  )
}