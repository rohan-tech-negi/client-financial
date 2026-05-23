import type { Metadata } from "next"
import ContactPageClient from "./ContactPageClient"

export const metadata: Metadata = {
  title: "Contact Us - Get in Touch with Masala Veda",
  description:
    "Contact Masala Veda for wholesale inquiries, product information, or wellness consultations. We're here to help with all your Ayurvedic spice needs.",
  keywords: [
    "contact Masala Veda",
    "wholesale spices",
    "bulk orders",
    "Ayurvedic consultation",
    "spice export inquiry",
    "customer support",
  ],
  openGraph: {
    title: "Contact Us - Get in Touch with Masala Veda",
    description: "Contact Masala Veda for wholesale inquiries, product information, or wellness consultations.",
    url: "https://masalaveda.com/contact",
    images: [
      {
        url: "/placeholder.svg?height=630&width=1200&text=Contact+Masala+Veda",
        width: 1200,
        height: 630,
        alt: "Contact Masala Veda - Customer Support",
      },
    ],
  },
  alternates: {
    canonical: "https://masalaveda.com/contact",
  },
}

export default function ContactPage() {
  return <ContactPageClient />
}
