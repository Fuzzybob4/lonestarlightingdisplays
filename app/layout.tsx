import type React from "react"
import type { Metadata } from "next"
import { Inter, DM_Sans } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { ScrollToTop } from "@/components/scroll-to-top"
import { MobileActionBar } from "@/components/mobile-action-bar"
import { HubSpotScript } from "@/components/hubspot-script"
import { JsonLd } from "@/components/json-ld"
import { localBusinessSchema, webSiteSchema } from "@/lib/structured-data"
import { BUSINESS_INFO } from "@/lib/business-info"
import { SiteImagesProvider } from "@/components/site-image"
import { getImageOverrides } from "@/lib/site-images/store"
import "./globals.css"

const inter = Inter({ subsets: ["latin"], variable: "--font-body" })
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-heading" })

export const viewport = { width: "device-width", initialScale: 1, maximumScale: 1, themeColor: "#ffffff" }

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS_INFO.url),
  title: "Outdoor Lighting Kyle, Buda & Austin TX | Lone Star Lighting Displays",
  description:
    "Permanent roofline, landscape, commercial and Christmas lighting installation in Kyle, Buda, San Marcos and Austin. Request a free estimate.",
  keywords:
    "permanent lighting Kyle TX, outdoor lighting Buda TX, landscape lighting Austin, permanent roofline lighting Central Texas, commercial exterior lighting, Christmas light installation Austin, Kyle Christmas lights, Buda Christmas lights, San Marcos landscape lighting, Dripping Springs lighting",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Lone Star Lighting Displays | Year-Round Outdoor Lighting",
    description:
      "Permanent, landscape, commercial and Christmas lighting serving Austin, Buda, Kyle, San Marcos and Dripping Springs. Texas-owned, locally operated.",
    type: "website",
    locale: "en_US",
    url: BUSINESS_INFO.url,
    siteName: BUSINESS_INFO.name,
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
    generator: 'v0.app'
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const imageOverrides = await getImageOverrides()
  return (
    <html lang="en" className="bg-background" suppressHydrationWarning>
      <body className={`${inter.variable} ${dmSans.variable} font-sans`}>
        <JsonLd id="json-ld-global" data={[localBusinessSchema(), webSiteSchema()]} />
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          <ScrollToTop />
          <SiteImagesProvider overrides={imageOverrides}>
            <div className="flex min-h-screen flex-col">
              <Header />
              <main className="flex-1">{children}</main>
              <Footer />
            </div>
          </SiteImagesProvider>
          <MobileActionBar />
        </ThemeProvider>

        {/* HubSpot tracking code loaded client-side to avoid SSR script tag warnings */}
        <HubSpotScript />
      </body>
    </html>
  )
}
