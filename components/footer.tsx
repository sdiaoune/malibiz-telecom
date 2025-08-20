"use client"

import { useLanguage, translations } from "@/hooks/use-language"
import { MapPin, Phone, MessageCircle, Clock } from "lucide-react"

export function Footer() {
  const { language } = useLanguage()
  const t = translations[language]

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-orange-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">M</span>
              </div>
              <div>
                <div className="font-bold text-lg">Malibiz Telecom</div>
                <div className="text-xs text-gray-400">Franchise Orange</div>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Votre partenaire télécoms de confiance à Bamako depuis 2004.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Contact</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-orange-primary" />
                <span className="text-sm text-gray-400">Quartier du Fleuve, Bamako, Mali</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-orange-primary" />
                <span className="text-sm text-gray-400">+223 XX XX XX XX</span>
              </div>
              <div className="flex items-center gap-3">
                <MessageCircle className="w-4 h-4 text-green-500" />
                <span className="text-sm text-gray-400">WhatsApp disponible</span>
              </div>
            </div>
          </div>

          {/* Hours */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Horaires</h3>
            <div className="flex items-start gap-3">
              <Clock className="w-4 h-4 text-orange-primary mt-0.5" />
              <div className="text-sm text-gray-400">
                <p>{t.businessHours}</p>
              </div>
            </div>
          </div>

          {/* Map */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Localisation</h3>
            <div className="bg-gray-800 rounded-lg p-4 text-center">
              <MapPin className="w-8 h-8 text-orange-primary mx-auto mb-2" />
              <p className="text-xs text-gray-400">Carte interactive Bamako</p>
              <p className="text-xs text-gray-500 mt-1">(Google Maps embed placeholder)</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-xs text-gray-400 leading-relaxed">{t.legalNote}</p>
          <p className="text-xs text-gray-500 mt-2">© 2024 Malibiz Telecom. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  )
}
