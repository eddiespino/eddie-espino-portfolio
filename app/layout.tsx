import type React from "react"
import type { Metadata } from "next"
import "./globals.css"
import { LanguageProvider } from "@/contexts/language-context"
import { PersonStructuredData } from "@/components/structured-data"

export const metadata: Metadata = {
  metadataBase: new URL("https://eddiespino.com"),
  title: {
    default: "Eddie Espino — Technical Project Manager | Platform Operations | Remote",
    template: "%s | Eddie Espino",
  },
  description:
    "Technical Project Manager and Co-Founder with 5+ years rescuing, building, and scaling platforms. Expertise in video streaming, DevOps, open-source, and Web3. Available for remote roles.",
  keywords: [
    // Core identity
    "Eduardo Espino",
    "Eddie Espino",
    "Technical Project Manager",
    "Platform Operations Manager",
    "Infrastructure Project Manager",
    // Technical skills
    "DevOps Project Manager",
    "Release Manager",
    "Infrastructure Management",
    "CDN Architecture",
    "Linux System Administration",
    "Cost Optimization Expert",
    // Industries
    "Video Streaming Infrastructure",
    "High Availability Systems",
    "Platform Operations",
    "SaaS Infrastructure",
    // Work style
    "Remote Project Manager",
    "Distributed Team Leadership",
    "Async Team Management",
    // Location
    "Mexico Remote Work",
    "EU Citizen Project Manager",
    "Germany Eligible",
    // Languages
    "Bilingual Project Manager",
    "English Spanish Technical PM",
    // Results
    "Infrastructure Cost Reduction",
    "72% Cost Savings",
    "Zero Downtime Migrations",
    // Tools
    "Cloudflare",
    "Nginx",
    "Linux",
    "CDN",
    "GitHub",
    "Jira",
    "Notion",
  ],
  authors: [{ name: "Eddie Espino" }],
  creator: "Eddie Espino",
  publisher: "Eddie Espino",
  generator: "v0.app",
  alternates: {
    canonical: "/",
    languages: {
      es: "/",
      en: "/",
    },
  },
  openGraph: {
    type: "website",
    locale: "es_MX",
    alternateLocale: ["en_US"],
    url: "/",
    title: "Eddie Espino — Technical Project Manager | Platform Operations | Remote",
    description:
      "Technical Project Manager and Co-Founder with 5+ years rescuing, building, and scaling platforms. Expertise in video streaming, DevOps, open-source, and Web3. Available for remote roles.",
    siteName: "Eddie Espino Portfolio",
    images: [
      {
        url: "/images/profile.jpg",
        width: 1200,
        height: 630,
        alt: "Eddie Espino - Technical Project Manager",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Eddie Espino — Technical Project Manager | Platform Operations | Remote",
    description:
      "Technical Project Manager and Co-Founder with 5+ years rescuing, building, and scaling platforms. Expertise in video streaming, DevOps, open-source, and Web3. Available for remote roles.",
    creator: "@eddiespino",
    images: ["/images/profile.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/icon.png", sizes: "32x32", type: "image/png" },
      { url: "/icon.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
}

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [{ media: "(prefers-color-scheme: dark)", color: "#0a0f1e" }],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <head>
        <PersonStructuredData />
      </head>
      <body className="font-sans antialiased">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  )
}
