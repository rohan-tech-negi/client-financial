import type React from "react"
import type { Metadata } from "next"
import { Inter, Montserrat } from "next/font/google"
import "./globals.css"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import AccessibilityWidget from "@/components/AccessibilityWidget"
import { A11Y_INIT_SCRIPT } from "@/lib/accessibility"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
})

export const metadata: Metadata = {
  title: "Ashok Bhandari - SEBI Registered Research Analyst",
  description:
    "Empowering Individuals, HNIs, and Institutions with Time-Tested Strategies in Stock Trading & Investment. 26+ years of market experience.",
  keywords:
    "stock market analysis, SEBI registered research analyst, investment advisory, equity research, portfolio management, financial consulting",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: A11Y_INIT_SCRIPT }} />
      </head>
      <body className={`${inter.variable} ${montserrat.variable} font-sans`}>
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
        <AccessibilityWidget />
      </body>
    </html>
  )
}
