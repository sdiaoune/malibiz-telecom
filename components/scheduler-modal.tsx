"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Progress } from "@/components/ui/progress"
import { useLanguage, translations } from "@/hooks/use-language"
import { ChevronLeft, ChevronRight, Check } from "lucide-react"

interface SchedulerModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  preSelectedService?: string
}

export function SchedulerModal({ open, onOpenChange, preSelectedService }: SchedulerModalProps) {
  const { language } = useLanguage()
  const t = translations[language]

  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    services: preSelectedService ? [preSelectedService] : [],
    name: "",
    phone: "",
    whatsappSame: true,
    email: "",
    commune: "",
    address: "",
    urgency: "thisWeek",
    consent: false,
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const services = [
    { id: "money", label: t.moneyTransfers },
    { id: "phones", label: t.phones },
    { id: "homeInternet", label: t.homeInternet },
    { id: "businessInternet", label: t.businessInternet },
    { id: "solar", label: t.solarSystems },
    { id: "other", label: t.other },
  ]

  const urgencyOptions = [
    { id: "asap", label: t.asap },
    { id: "thisWeek", label: t.thisWeek },
    { id: "nextWeek", label: t.nextWeek },
  ]

  const handleServiceToggle = (serviceId: string) => {
    setFormData((prev) => ({
      ...prev,
      services: prev.services.includes(serviceId)
        ? prev.services.filter((s) => s !== serviceId)
        : [...prev.services, serviceId],
    }))
  }

  const handleNext = () => {
    if (step < 5) setStep(step + 1)
  }

  const handlePrev = () => {
    if (step > 1) setStep(step - 1)
  }

  const handleSubmit = () => {
    // Fire analytics event
    const submitEvent = new CustomEvent("scheduler_submit", {
      detail: { formData },
    })
    window.dispatchEvent(submitEvent)

    setIsSubmitted(true)

    // Reset form after 3 seconds and close modal
    setTimeout(() => {
      setIsSubmitted(false)
      setStep(1)
      setFormData({
        services: [],
        name: "",
        phone: "",
        whatsappSame: true,
        email: "",
        commune: "",
        address: "",
        urgency: "thisWeek",
        consent: false,
      })
      onOpenChange(false)
    }, 3000)
  }

  const canProceed = () => {
    switch (step) {
      case 1:
        return formData.services.length > 0
      case 2:
        return formData.name && formData.phone
      case 3:
        return formData.commune
      case 4:
        return true // Calendar step
      case 5:
        return formData.consent
      default:
        return false
    }
  }

  if (isSubmitted) {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-md">
          <div className="text-center py-8">
            <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
              <Check className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Merci !</h3>
            <p className="text-gray-600 text-sm">{t.thankYou}</p>
          </div>
        </DialogContent>
      </Dialog>
    )
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{t.bookAppointment}</DialogTitle>
          <Progress value={(step / 5) * 100} className="mt-2" />
        </DialogHeader>

        <div className="py-4">
          {step === 1 && (
            <div className="space-y-4">
              <h3 className="font-medium">{t.whatService}</h3>
              <div className="grid grid-cols-1 gap-3">
                {services.map((service) => (
                  <div key={service.id} className="flex items-center space-x-2">
                    <Checkbox
                      id={service.id}
                      checked={formData.services.includes(service.id)}
                      onCheckedChange={() => handleServiceToggle(service.id)}
                    />
                    <Label htmlFor={service.id} className="text-sm">
                      {service.label}
                    </Label>
                  </div>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <h3 className="font-medium">{t.howContact}</h3>
              <div className="space-y-3">
                <div>
                  <Label htmlFor="name">{t.name} *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder="Votre nom complet"
                  />
                </div>
                <div>
                  <Label htmlFor="phone">{t.phone} *</Label>
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
                    placeholder="+223 XX XX XX XX"
                  />
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="whatsapp"
                    checked={formData.whatsappSame}
                    onCheckedChange={(checked) => setFormData((prev) => ({ ...prev, whatsappSame: !!checked }))}
                  />
                  <Label htmlFor="whatsapp" className="text-sm">
                    {t.whatsappSame}
                  </Label>
                </div>
                <div>
                  <Label htmlFor="email">{t.email}</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                    placeholder="votre@email.com"
                  />
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <h3 className="font-medium">{t.locationTiming}</h3>
              <div className="space-y-3">
                <div>
                  <Label htmlFor="commune">{t.commune} *</Label>
                  <Input
                    id="commune"
                    value={formData.commune}
                    onChange={(e) => setFormData((prev) => ({ ...prev, commune: e.target.value }))}
                    placeholder="Ex: Commune IV, Lafiabougou"
                  />
                </div>
                <div>
                  <Label htmlFor="address">{t.address}</Label>
                  <Input
                    id="address"
                    value={formData.address}
                    onChange={(e) => setFormData((prev) => ({ ...prev, address: e.target.value }))}
                    placeholder="Adresse complète (optionnel)"
                  />
                </div>
                <div>
                  <Label>{t.urgency}</Label>
                  <RadioGroup
                    value={formData.urgency}
                    onValueChange={(value) => setFormData((prev) => ({ ...prev, urgency: value }))}
                    className="mt-2"
                  >
                    {urgencyOptions.map((option) => (
                      <div key={option.id} className="flex items-center space-x-2">
                        <RadioGroupItem value={option.id} id={option.id} />
                        <Label htmlFor={option.id} className="text-sm">
                          {option.label}
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4">
              <h3 className="font-medium">{t.chooseSlot}</h3>
              <div className="bg-gray-50 p-4 rounded-lg text-center">
                <p className="text-sm text-gray-600 mb-2">Calendly Integration Placeholder</p>
                <div className="bg-white p-4 rounded border-2 border-dashed border-gray-300">
                  <p className="text-xs text-gray-500">Embed: https://calendly.com/YOUR-SLUG</p>
                  <p className="text-sm mt-2">📅 Sélectionnez votre créneau préféré</p>
                </div>
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="space-y-4">
              <h3 className="font-medium">{t.confirmation}</h3>
              <div className="bg-gray-50 p-4 rounded-lg space-y-2 text-sm">
                <p>
                  <strong>Services:</strong>{" "}
                  {formData.services.map((s) => services.find((srv) => srv.id === s)?.label).join(", ")}
                </p>
                <p>
                  <strong>Contact:</strong> {formData.name} - {formData.phone}
                </p>
                <p>
                  <strong>Localisation:</strong> {formData.commune}
                </p>
                <p>
                  <strong>Urgence:</strong> {urgencyOptions.find((u) => u.id === formData.urgency)?.label}
                </p>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="consent"
                  checked={formData.consent}
                  onCheckedChange={(checked) => setFormData((prev) => ({ ...prev, consent: !!checked }))}
                />
                <Label htmlFor="consent" className="text-sm">
                  {t.consentText}
                </Label>
              </div>
            </div>
          )}
        </div>

        <div className="flex justify-between pt-4 border-t">
          <Button
            variant="outline"
            onClick={handlePrev}
            disabled={step === 1}
            className="flex items-center gap-2 bg-transparent"
          >
            <ChevronLeft className="w-4 h-4" />
            Précédent
          </Button>

          {step < 5 ? (
            <Button
              onClick={handleNext}
              disabled={!canProceed()}
              className="flex items-center gap-2 bg-orange-primary hover:bg-orange-dark text-white"
            >
              Suivant
              <ChevronRight className="w-4 h-4" />
            </Button>
          ) : (
            <Button
              onClick={handleSubmit}
              disabled={!canProceed()}
              className="bg-orange-primary hover:bg-orange-dark text-white"
              data-event="form_submit"
            >
              {t.submit}
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
