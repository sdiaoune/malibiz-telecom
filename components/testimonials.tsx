"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"

export function Testimonials() {
  const testimonials = [
    {
      name: "Aminata Traoré",
      service: "Internet Entreprise",
      text: "Installation rapide et service client excellent. Notre PME est maintenant bien connectée.",
      rating: 5,
    },
    {
      name: "Ibrahim Koné",
      service: "Systèmes Solaires",
      text: "Système solaire installé parfaitement. Économies visibles dès le premier mois.",
      rating: 5,
    },
    {
      name: "Fatoumata Diallo",
      service: "Internet Foyer",
      text: "Fibre ultra-rapide à la maison. Toute la famille est satisfaite de la connexion.",
      rating: 5,
    },
  ]

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-white">
              <CardContent className="p-6">
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 text-sm leading-relaxed">"{testimonial.text}"</p>
                <div>
                  <p className="font-semibold text-sm">{testimonial.name}</p>
                  <p className="text-xs text-orange-primary bg-orange-50 px-2 py-1 rounded-full inline-block mt-1">
                    {testimonial.service}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
