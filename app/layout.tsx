import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import "./globals.css"

export const metadata: Metadata = {
  title: "Malibiz Telecom – Franchise Orange à Bamako | Internet, Mobile, Solaire",
  description:
    "Depuis 2004 à Bamako : transferts d'argent, vente de téléphones, Internet foyers & entreprises, systèmes solaires. Prenez rendez-vous aujourd'hui.",
  generator: "v0.app",
  openGraph: {
    title: "Malibiz Telecom – Franchise Orange à Bamako",
    description: "Internet, Mobile & Solaire — Installez, payez, et avancez.",
    type: "website",
    locale: "fr_ML",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr">
      <head>
        <style>{`
html {
  font-family: ${GeistSans.style.fontFamily};
  --font-sans: ${GeistSans.variable};
  --font-mono: ${GeistMono.variable};
}
        `}</style>
      </head>
      <body>{children}</body>
    </html>
  )
}
