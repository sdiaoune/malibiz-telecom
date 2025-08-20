"use client"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { useLanguage, translations } from "@/hooks/use-language"

export function FAQSection() {
  const { language } = useLanguage()
  const t = translations[language]

  const faqs = [
    {
      question: t.documentsQuestion,
      answer: t.documentsAnswer,
    },
    {
      question: t.coverageQuestion,
      answer: t.coverageAnswer,
    },
    {
      question: t.installationTimeQuestion,
      answer: t.installationTimeAnswer,
    },
    {
      question: t.paymentMethodsQuestion,
      answer: t.paymentMethodsAnswer,
    },
    {
      question: t.supportQuestion,
      answer: t.supportAnswer,
    },
    {
      question: t.afterHoursQuestion,
      answer: t.afterHoursAnswer,
    },
  ]

  return (
    <section id="faq" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{t.faqTitle}</h2>
            <p className="text-lg text-gray-600">Réponses aux questions les plus fréquentes</p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="bg-white rounded-lg border px-6">
                <AccordionTrigger className="text-left font-medium hover:no-underline">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-gray-600 leading-relaxed">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
