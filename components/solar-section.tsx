"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { SchedulerModal } from "@/components/scheduler-modal"
import { useLanguage, translations } from "@/hooks/use-language"
import { Sun, Search, Settings, CheckCircle } from "lucide-react"

export function SolarSection() {
  const { language } = useLanguage()
  const t = translations[language]
  const [isSchedulerOpen, setIsSchedulerOpen] = useState(false)

  const process = [
    {
      icon: Search,
      title: "Analyse du site",
      description: "Évaluation de votre consommation et de l'exposition solaire",
    },
    {
      icon: Settings,
      title: "Dimensionnement",
      description: "Calcul précis de la puissance et des composants nécessaires",
    },
    {
      icon: CheckCircle,
      title: "Installation & garantie",
      description: "Pose professionnelle avec garantie matériel et performance",
    },
  ]

  return (
    <>
      <section id="solar" className="py-16 bg-gradient-to-br from-yellow-50 to-orange-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sun className="w-8 h-8 text-yellow-600" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{t.solarSystems}</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-6">
                Solutions solaires sur mesure pour réduire vos factures d'électricité
              </p>
              <p className="text-orange-primary font-medium">{t.solarProcess}</p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-8">
              {process.map((step, index) => {
                const IconComponent = step.icon
                return (
                  <Card key={index} className="bg-white/80 backdrop-blur-sm">
                    <CardContent className="p-6 text-center">
                      <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                        <IconComponent className="w-6 h-6 text-yellow-600" />
                      </div>
                      <h3 className="font-semibold text-lg mb-2">{step.title}</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            <div className="text-center">
              <Button
                size="lg"
                onClick={() => setIsSchedulerOpen(true)}
                className="bg-yellow-600 hover:bg-yellow-700 text-white px-8"
              >
                {t.getSolarQuote}
              </Button>
            </div>
          </div>
        </div>
      </section>

      <SchedulerModal open={isSchedulerOpen} onOpenChange={setIsSchedulerOpen} preSelectedService="solar" />
    </>
  )
}
