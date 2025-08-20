"use client"

import { create } from "zustand"

interface LanguageStore {
  language: "fr" | "en"
  setLanguage: (lang: "fr" | "en") => void
}

export const useLanguage = create<LanguageStore>((set) => ({
  language: "fr",
  setLanguage: (lang) => set({ language: lang }),
}))

export const translations = {
  fr: {
    // Header
    call: "Appeler",
    whatsapp: "WhatsApp",
    services: "Services",
    internetPricing: "Tarifs Internet",
    solar: "Solaire",
    faq: "FAQ",
    bookAppointment: "Prendre rendez-vous",

    // Hero
    heroHeadline: "Internet, Mobile & Solaire — Installez, payez, et avancez.",
    heroSubline:
      "Franchise Orange à Bamako depuis 2004. Transferts d'argent, téléphones, Internet (foyer & entreprise) et systèmes solaires.",
    talkOnWhatsApp: "Parler sur WhatsApp",
    franchiseBadge: "Franchise Orange",
    since2004: "Depuis 2004",
    serviceInBamako: "Service à Bamako",
    clientsServed: "+10,000 clients servis",

    // Services
    moneyTransfers: "Transferts d'argent Orange Money",
    moneyTransfersBenefit: "Envoyez et recevez en toute sécurité.",
    phones: "Téléphones & Accessoires",
    phonesBenefit: "Smartphones, accessoires, et configuration.",
    homeInternet: "Internet Foyer",
    homeInternetBenefit: "Fibre et 4G rapides, installation clé en main.",
    businessInternet: "Internet Entreprise",
    businessInternetBenefit: "Liaisons fiables, SLA et support prioritaire.",
    solarSystems: "Systèmes Solaires",
    solarSystemsBenefit: "Énergie fiable pour maison & PME, économies durables.",
    requestService: "Demander ce service",

    // Internet Plans
    internetPlans: "Forfaits Internet",
    eligibilityNote: "Vérification d'éligibilité requise par quartier.",
    requestPlan: "Demander ce plan",

    // Why Choose Us
    whyChooseUs: "Pourquoi Malibiz Telecom ?",
    orangeFranchise: "Franchise Orange depuis 2004",
    certifiedTechnicians: "Techniciens certifiés",
    localSupport: "Installation et support locaux",
    flexiblePayment: "Paiement flexible (mobile money)",
    seeAvailability: "Voir nos disponibilités",

    // Solar
    solarProcess: "Analyse du site → Dimensionnement → Installation & garantie",
    getSolarQuote: "Obtenir un devis solaire",

    // FAQ
    faqTitle: "Questions Fréquentes",
    documentsQuestion: "Quels documents pour une ligne Internet ?",
    documentsAnswer: "Une pièce d'identité valide et un justificatif de domicile récent sont requis.",
    coverageQuestion: "Couverture par quartier ?",
    coverageAnswer: "Nous couvrons la plupart des quartiers de Bamako. Contactez-nous pour vérifier l'éligibilité.",
    installationTimeQuestion: "Délais d'installation ?",
    installationTimeAnswer: "Installation sous 48-72h après validation technique et administrative.",
    paymentMethodsQuestion: "Quels modes de paiement ?",
    paymentMethodsAnswer: "Orange Money, espèces, virements bancaires et paiements échelonnés.",
    supportQuestion: "Garantie & support ?",
    supportAnswer: "Garantie matériel 1 an, support technique 7j/7 de 8h à 20h.",
    afterHoursQuestion: "Rendez-vous en dehors des heures ouvrables ?",
    afterHoursAnswer: "Oui, nous proposons des créneaux le samedi et sur demande en soirée.",

    // Scheduler
    whatService: "Quel service vous intéresse ?",
    howContact: "Comment préférez-vous être contacté ?",
    name: "Nom",
    phone: "Téléphone",
    whatsappSame: "WhatsApp identique ?",
    email: "Email",
    locationTiming: "Localisation & timing",
    commune: "Commune/Quartier",
    address: "Adresse",
    urgency: "Urgence",
    asap: "Dès que possible",
    thisWeek: "Cette semaine",
    nextWeek: "La semaine prochaine",
    chooseSlot: "Choisir un créneau",
    confirmation: "Confirmation",
    consentText: "J'accepte d'être contacté.",
    submit: "Envoyer",
    thankYou:
      "Merci ! Un conseiller Malibiz vous contactera sous peu. Un SMS/WhatsApp de confirmation vient d'être envoyé.",
    other: "Autre",

    // Footer
    businessHours: "Lun-Ven: 8h-18h, Sam: 9h-15h",
    legalNote: "Malibiz Telecom est une franchise autorisée Orange. Orange est une marque d'Orange S.A.",
  },
  en: {
    // Header
    call: "Call",
    whatsapp: "WhatsApp",
    services: "Services",
    internetPricing: "Internet Pricing",
    solar: "Solar",
    faq: "FAQ",
    bookAppointment: "Book Appointment",

    // Hero
    heroHeadline: "Internet, Mobile & Solar — Install, pay, and move forward.",
    heroSubline:
      "Orange franchise in Bamako since 2004. Money transfers, phones, Internet (home & business) and solar systems.",
    talkOnWhatsApp: "Talk on WhatsApp",
    franchiseBadge: "Orange Franchise",
    since2004: "Since 2004",
    serviceInBamako: "Service in Bamako",
    clientsServed: "+10,000 clients served",

    // Services
    moneyTransfers: "Orange Money Transfers",
    moneyTransfersBenefit: "Send and receive securely.",
    phones: "Phones & Accessories",
    phonesBenefit: "Smartphones, accessories, and setup.",
    homeInternet: "Home Internet",
    homeInternetBenefit: "Fast fiber and 4G, turnkey installation.",
    businessInternet: "Business Internet",
    businessInternetBenefit: "Reliable connections, SLA and priority support.",
    solarSystems: "Solar Systems",
    solarSystemsBenefit: "Reliable energy for homes & SMEs, lasting savings.",
    requestService: "Request this service",

    // Internet Plans
    internetPlans: "Internet Plans",
    eligibilityNote: "Eligibility check required by neighborhood.",
    requestPlan: "Request this plan",

    // Why Choose Us
    whyChooseUs: "Why Choose Malibiz Telecom?",
    orangeFranchise: "Orange franchise since 2004",
    certifiedTechnicians: "Certified technicians",
    localSupport: "Local installation and support",
    flexiblePayment: "Flexible payment (mobile money)",
    seeAvailability: "See our availability",

    // Solar
    solarProcess: "Site analysis → Sizing → Installation & warranty",
    getSolarQuote: "Get solar quote",

    // FAQ
    faqTitle: "Frequently Asked Questions",
    documentsQuestion: "What documents for an Internet line?",
    documentsAnswer: "A valid ID and recent proof of address are required.",
    coverageQuestion: "Coverage by neighborhood?",
    coverageAnswer: "We cover most neighborhoods in Bamako. Contact us to check eligibility.",
    installationTimeQuestion: "Installation timeframe?",
    installationTimeAnswer: "Installation within 48-72h after technical and administrative validation.",
    paymentMethodsQuestion: "What payment methods?",
    paymentMethodsAnswer: "Orange Money, cash, bank transfers and installment payments.",
    supportQuestion: "Warranty & support?",
    supportAnswer: "1-year hardware warranty, technical support 7/7 from 8am to 8pm.",
    afterHoursQuestion: "Appointments outside business hours?",
    afterHoursAnswer: "Yes, we offer Saturday slots and evening appointments on request.",

    // Scheduler
    whatService: "What service interests you?",
    howContact: "How do you prefer to be contacted?",
    name: "Name",
    phone: "Phone",
    whatsappSame: "Same WhatsApp?",
    email: "Email",
    locationTiming: "Location & timing",
    commune: "District/Neighborhood",
    address: "Address",
    urgency: "Urgency",
    asap: "ASAP",
    thisWeek: "This week",
    nextWeek: "Next week",
    chooseSlot: "Choose a slot",
    confirmation: "Confirmation",
    consentText: "I agree to be contacted.",
    submit: "Submit",
    thankYou: "Thank you! A Malibiz advisor will contact you shortly. A confirmation SMS/WhatsApp has been sent.",
    other: "Other",

    // Footer
    businessHours: "Mon-Fri: 8am-6pm, Sat: 9am-3pm",
    legalNote: "Malibiz Telecom is an authorized Orange franchise. Orange is a trademark of Orange S.A.",
  },
}
