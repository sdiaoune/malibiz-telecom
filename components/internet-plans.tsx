"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { SchedulerModal } from "@/components/scheduler-modal"
import { useLanguage, translations } from "@/hooks/use-language"
import { Wifi, Users, Building2, Zap } from "lucide-react"

export function InternetPlans() {
  const { language } = useLanguage()
  const t = translations[language]
  const [isSchedulerOpen, setIsSchedulerOpen] = useState(false)

  const plans = [
    {
      name: "Foyer Essentiel",
      speed: "20 Mbps",
      ideal: "Famille (3-4 personnes)",
      price: "25,000",
      icon: Users,
      features: ["Navigation web", "Streaming HD", "Réseaux sociaux"],
    },
    {
      name: "Foyer Premium",
      speed: "50 Mbps",
      ideal: "Grande famille (5+ personnes)",
      price: "45,000",
      icon: Wifi,
      features: ["Streaming 4K", "Gaming en ligne", "Télétravail"],
      popular: true,
    },
    {
      name: "Entreprise Pro",
      speed: "100 Mbps",
      ideal: "PME (10-20 employés)",
      price: "85,000",
      icon: Building2,
      features: ["IP fixe", "Support prioritaire", "SLA 99.5%"],
    },
    {
      name: "Entreprise Max",
      speed: "200 Mbps",
      ideal: "Grande entreprise (20+ employés)",
      price: "150,000",
      icon: Zap,
      features: ["Bande passante garantie", "Support 24/7", "Redondance"],
    },
  ]

  const handlePlanRequest = () => {
    setIsSchedulerOpen(true)
  }

  return (
    <>
      <section id="internet-plans" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{t.internetPlans}</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-2">Choisissez le forfait adapté à vos besoins</p>
            <p className="text-sm text-orange-primary font-medium">{t.eligibilityNote}</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {plans.map((plan, index) => {
              const IconComponent = plan.icon
              return (
                <Card key={index} className={`relative ${plan.popular ? "ring-2 ring-orange-primary" : ""}`}>
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                      <span className="bg-orange-primary text-white px-3 py-1 rounded-full text-xs font-medium">
                        Populaire
                      </span>
                    </div>
                  )}

                  <CardHeader className="text-center pb-4">
                    <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                      <IconComponent className="w-6 h-6 text-orange-primary" />
                    </div>
                    <CardTitle className="text-lg">{plan.name}</CardTitle>
                    <div className="text-2xl font-bold text-orange-primary">{plan.speed}</div>
                    <p className="text-sm text-gray-600">{plan.ideal}</p>
                  </CardHeader>

                  <CardContent className="pt-0">
                    <div className="text-center mb-4">
                      <div className="text-3xl font-bold text-gray-900">
                        {plan.price}
                        <span className="text-sm font-normal text-gray-600"> XOF/mois</span>
                      </div>
                    </div>

                    <ul className="space-y-2 mb-6">
                      {plan.features.map((feature, i) => (
                        <li key={i} className="text-sm text-gray-600 flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-orange-primary rounded-full"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <Button
                      onClick={handlePlanRequest}
                      className={`w-full ${
                        plan.popular
                          ? "bg-orange-primary hover:bg-orange-dark text-white"
                          : "border-orange-primary text-orange-primary hover:bg-orange-50"
                      }`}
                      variant={plan.popular ? "default" : "outline"}
                    >
                      {t.requestPlan}
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      <SchedulerModal open={isSchedulerOpen} onOpenChange={setIsSchedulerOpen} preSelectedService="homeInternet" />
    </>
  )
}
