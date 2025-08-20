"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { SchedulerModal } from "@/components/scheduler-modal"
import { useLanguage, translations } from "@/hooks/use-language"
import { Shield, Award, MapPin, CreditCard } from "lucide-react"

export function WhyChooseUs() {
  const { language } = useLanguage()
  const t = translations[language]
  const [isSchedulerOpen, setIsSchedulerOpen] = useState(false)

  const pillars = [
    {
      icon: Shield,
      title: t.orangeFranchise,
      description: "Partenaire officiel avec garantie de qualité Orange",
    },
    {
      icon: Award,
      title: t.certifiedTechnicians,
      description: "Équipe formée aux standards Orange pour installations expertes",
    },
    {
      icon: MapPin,
      title: t.localSupport,
      description: "Présence locale à Bamako pour un service de proximité",
    },
    {
      icon: CreditCard,
      title: t.flexiblePayment,
      description: "Orange Money, espèces, virements et paiements échelonnés",
    },
  ]

  return (
    <>
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{t.whyChooseUs}</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              20 ans d'expérience au service des particuliers et entreprises de Bamako
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {pillars.map((pillar, index) => {
              const IconComponent = pillar.icon
              return (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="w-8 h-8 text-orange-primary" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{pillar.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{pillar.description}</p>
                </div>
              )
            })}
          </div>

          <div className="text-center">
            <Button
              size="lg"
              onClick={() => setIsSchedulerOpen(true)}
              className="bg-orange-primary hover:bg-orange-dark text-white px-8"
            >
              {t.seeAvailability}
            </Button>
          </div>
        </div>
      </section>

      <SchedulerModal open={isSchedulerOpen} onOpenChange={setIsSchedulerOpen} />
    </>
  )
}
