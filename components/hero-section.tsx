"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { SchedulerModal } from "@/components/scheduler-modal"
import { useLanguage, translations } from "@/hooks/use-language"
import { MessageCircle, Shield, Calendar, MapPin } from "lucide-react"

export function HeroSection() {
  const { language } = useLanguage()
  const t = translations[language]
  const [isSchedulerOpen, setIsSchedulerOpen] = useState(false)

  const handleWhatsAppClick = () => {
    const whatsappEvent = new CustomEvent("whatsapp_click", {
      detail: { location: "hero" },
    })
    window.dispatchEvent(whatsappEvent)

    window.open("https://wa.me/22300000000", "_blank")
  }

  const handleCTAClick = () => {
    const ctaEvent = new CustomEvent("cta_click", {
      detail: { location: "hero" },
    })
    window.dispatchEvent(ctaEvent)

    setIsSchedulerOpen(true)
  }

  return (
    <>
      <section className="bg-gradient-to-br from-orange-50 to-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            {/* Main headline */}
            <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">{t.heroHeadline}</h1>

            {/* Subline */}
            <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">{t.heroSubline}</p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button
                size="lg"
                onClick={handleCTAClick}
                className="bg-orange-primary hover:bg-orange-dark text-white px-8 py-4 text-lg"
                data-event="cta_click"
              >
                {t.bookAppointment}
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={handleWhatsAppClick}
                className="border-green-500 text-green-600 hover:bg-green-50 px-8 py-4 text-lg bg-transparent"
                data-event="whatsapp_click"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                {t.talkOnWhatsApp}
              </Button>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap justify-center gap-6 mb-8">
              <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm">
                <Shield className="w-5 h-5 text-orange-primary" />
                <span className="text-sm font-medium">{t.franchiseBadge}</span>
              </div>
              <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm">
                <Calendar className="w-5 h-5 text-orange-primary" />
                <span className="text-sm font-medium">{t.since2004}</span>
              </div>
              <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm">
                <MapPin className="w-5 h-5 text-orange-primary" />
                <span className="text-sm font-medium">{t.serviceInBamako}</span>
              </div>
            </div>

            {/* Social proof */}
            <p className="text-orange-primary font-semibold text-lg">{t.clientsServed}</p>
          </div>
        </div>
      </section>

      <SchedulerModal open={isSchedulerOpen} onOpenChange={setIsSchedulerOpen} />
    </>
  )
}
