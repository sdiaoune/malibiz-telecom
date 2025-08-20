"use client"

import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { Testimonials } from "@/components/testimonials"
import { ServicesGrid } from "@/components/services-grid"
import { InternetPlans } from "@/components/internet-plans"
import { WhyChooseUs } from "@/components/why-choose-us"
import { SolarSection } from "@/components/solar-section"
import { FAQSection } from "@/components/faq-section"
import { FloatingCTA } from "@/components/floating-cta"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <Testimonials />
        <ServicesGrid />
        <InternetPlans />
        <WhyChooseUs />
        <SolarSection />
        <FAQSection />
      </main>
      <Footer />
      <FloatingCTA />
    </div>
  )
}
