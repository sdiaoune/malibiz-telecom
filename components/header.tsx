"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { LanguageToggle } from "@/components/language-toggle"
import { SchedulerModal } from "@/components/scheduler-modal"
import { useLanguage, translations } from "@/hooks/use-language"
import { Phone, MessageCircle, Menu, X } from "lucide-react"

export function Header() {
  const { language } = useLanguage()
  const t = translations[language]
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isSchedulerOpen, setIsSchedulerOpen] = useState(false)

  const handleWhatsAppClick = () => {
    // Fire analytics event
    const whatsappEvent = new CustomEvent("whatsapp_click", {
      detail: { location: "header" },
    })
    window.dispatchEvent(whatsappEvent)

    window.open("https://wa.me/22300000000", "_blank")
  }

  const handleCTAClick = (location: string) => {
    // Fire analytics event
    const ctaEvent = new CustomEvent("cta_click", {
      detail: { location },
    })
    window.dispatchEvent(ctaEvent)

    setIsSchedulerOpen(true)
  }

  return (
    <>
      <header className="sticky top-0 z-40 bg-white border-b">
        {/* Top strip */}
        <div className="bg-gray-50 border-b">
          <div className="container mx-auto px-4 py-2">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-4">
                <a href="tel:+22300000000" className="flex items-center gap-2 text-gray-700 hover:text-orange-primary">
                  <Phone className="w-4 h-4" />
                  {t.call}: +223 XX XX XX XX
                </a>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleWhatsAppClick}
                  className="flex items-center gap-2 text-green-600 hover:text-green-700"
                  data-event="whatsapp_click"
                >
                  <MessageCircle className="w-4 h-4" />
                  {t.whatsapp}
                </Button>
              </div>
              <LanguageToggle />
            </div>
          </div>
        </div>

        {/* Main navigation */}
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-orange-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">M</span>
              </div>
              <div>
                <div className="font-bold text-lg">Malibiz Telecom</div>
                <div className="text-xs text-gray-500">Franchise Orange</div>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-6">
              <a href="#services" className="text-gray-700 hover:text-orange-primary font-medium">
                {t.services}
              </a>
              <a href="#internet-plans" className="text-gray-700 hover:text-orange-primary font-medium">
                {t.internetPricing}
              </a>
              <a href="#solar" className="text-gray-700 hover:text-orange-primary font-medium">
                {t.solar}
              </a>
              <a href="#faq" className="text-gray-700 hover:text-orange-primary font-medium">
                {t.faq}
              </a>
            </nav>

            {/* CTA Button */}
            <div className="flex items-center gap-4">
              <Button
                onClick={() => handleCTAClick("header")}
                className="bg-orange-primary hover:bg-orange-dark text-white"
                data-event="cta_click"
              >
                {t.bookAppointment}
              </Button>

              {/* Mobile menu button */}
              <Button variant="ghost" size="sm" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </Button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <nav className="md:hidden mt-4 pb-4 border-t pt-4">
              <div className="flex flex-col gap-3">
                <a href="#services" className="text-gray-700 hover:text-orange-primary font-medium py-2">
                  {t.services}
                </a>
                <a href="#internet-plans" className="text-gray-700 hover:text-orange-primary font-medium py-2">
                  {t.internetPricing}
                </a>
                <a href="#solar" className="text-gray-700 hover:text-orange-primary font-medium py-2">
                  {t.solar}
                </a>
                <a href="#faq" className="text-gray-700 hover:text-orange-primary font-medium py-2">
                  {t.faq}
                </a>
              </div>
            </nav>
          )}
        </div>
      </header>

      <SchedulerModal open={isSchedulerOpen} onOpenChange={setIsSchedulerOpen} />
    </>
  )
}
