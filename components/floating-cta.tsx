"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { SchedulerModal } from "@/components/scheduler-modal"
import { useLanguage, translations } from "@/hooks/use-language"
import { MessageCircle } from "lucide-react"

export function FloatingCTA() {
  const { language } = useLanguage()
  const t = translations[language]
  const [isSchedulerOpen, setIsSchedulerOpen] = useState(false)

  const handleWhatsAppClick = () => {
    const whatsappEvent = new CustomEvent("whatsapp_click", {
      detail: { location: "floating" },
    })
    window.dispatchEvent(whatsappEvent)

    window.open("https://wa.me/22300000000", "_blank")
  }

  const handleCTAClick = () => {
    const ctaEvent = new CustomEvent("cta_click", {
      detail: { location: "floating" },
    })
    window.dispatchEvent(ctaEvent)

    setIsSchedulerOpen(true)
  }

  return (
    <>
      <div className="floating-cta md:hidden">
        <div className="flex items-center gap-3">
          <Button
            onClick={handleCTAClick}
            className="flex-1 bg-orange-primary hover:bg-orange-dark text-white"
            data-event="cta_click"
          >
            {t.bookAppointment}
          </Button>
          <Button
            size="icon"
            onClick={handleWhatsAppClick}
            className="bg-green-500 hover:bg-green-600 text-white"
            data-event="whatsapp_click"
          >
            <MessageCircle className="w-5 h-5" />
          </Button>
        </div>
      </div>

      <SchedulerModal open={isSchedulerOpen} onOpenChange={setIsSchedulerOpen} />
    </>
  )
}
