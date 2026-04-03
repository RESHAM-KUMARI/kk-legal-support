'use client'
import Hero from '@/components/layout/Hero'
import Services from '@/components/sections/Services'
import Features from '@/components/sections/Features'
import Testimonials from '@/components/sections/Testimonials'
import AdvocateSection from '@/components/sections/AdvocateSection'
import CTA from '@/components/sections/CTA'

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Features />
      <Testimonials />
      <AdvocateSection/>
      <CTA />
    </>
  )
}