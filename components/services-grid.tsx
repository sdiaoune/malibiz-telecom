"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { SchedulerModal } from "@/components/scheduler-modal"
import { useLanguage, translations } from "@/hooks/use-language"
import { CreditCard, Smartphone, Wifi, Building, Sun } from "lucide-react"

export function ServicesGrid() {
  const { language } = useLanguage()
  const t = translations[language]
  const [isSchedulerOpen, setIsSchedulerOpen] = useState(false)
  const [selectedService, setSelectedService] = useState<string>("")

  const services = [
    {
      id: "money",
      icon: CreditCard,
      title: t.moneyTransfers,
      benefit: t.moneyTransfersBenefit,
    },
    {
      id: "phones",
      icon: Smartphone,
      title: t.phones,
      benefit: t.phonesBenefit,
    },
    {
      id: "homeInternet",
      icon: Wifi,
      title: t.homeInternet,
      benefit: t.homeInternetBenefit,
    },
    {
      id: "businessInternet",
      icon: Building,
      title: t.businessInternet,
      benefit: t.businessInternetBenefit,
    },
    {
      id: "solar",
      icon: Sun,
      title: t.solarSystems,
      benefit: t.solarSystemsBenefit,
    },
  ]

  const handleServiceRequest = (serviceId: string) => {
    setSelectedService(serviceId)
    setIsSchedulerOpen(true)
  }

  return (
    <>
      <section id="services" className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Nos {t.services}</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Solutions complètes pour particuliers et entreprises
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => {
              const IconComponent = service.icon
              return (
                <Card key={service.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                        <IconComponent className="w-6 h-6 text-orange-primary" />
                      </div>
                      <h3 className="font-semibold text-lg">{service.title}</h3>
                    </div>
                    <p className="text-gray-600 mb-4 text-sm leading-relaxed">{service.benefit}</p>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleServiceRequest(service.id)}
                      className="w-full border-orange-primary text-orange-primary hover:bg-orange-50"
                    >
                      {t.requestService}
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      <SchedulerModal open={isSchedulerOpen} onOpenChange={setIsSchedulerOpen} preSelectedService={selectedService} />
    </>
  )
}
