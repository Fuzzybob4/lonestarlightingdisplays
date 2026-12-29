import Link from "next/link"
import { SiteImage } from "@/components/site-image"
import type { Metadata } from "next"
import { ArrowRight, Building2, Check, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { JsonLd } from "@/components/json-ld"
import { breadcrumbSchema } from "@/lib/structured-data"
import { BUSINESS_INFO } from "@/lib/business-info"
import { COMMERCIAL_PAGES } from "@/lib/commercial"

export const metadata: Metadata = {
  title: "Commercial Exterior Lighting Austin TX | HOA, Apartments & Retail",
  description:
    "Commercial landscape, architectural, permanent and seasonal lighting for HOAs, apartments, retail, hotels and venues in Austin, Kyle, Buda and Central Texas. Request a proposal.",
  keywords:
    "commercial outdoor lighting Austin, commercial landscape lighting Kyle Buda San Marcos, apartment exterior lighting, HOA entrance lighting, architectural accent lighting, permanent commercial lighting, commercial Christmas lights Austin",
  alternates: { canonical: "/commercial" },
  openGraph: {
    title: "Commercial Exterior Lighting Austin TX | Lone Star Lighting Displays",
    description:
      "Year-round exterior lighting for HOAs, multifamily communities, retailers, hospitality and venues across Central Texas.",
    type: "website",
    url: "/commercial",
  },
}

const WHY = [
  "Fully insured",
  "Certificates of insurance provided",
  "Commercial-grade products",
  "Property-specific designs and proposals",
  "Installation scheduling coordinated with management",
  "Seasonal maintenance and removal options",
  "Year-round and seasonal project options",
  "Single point of contact",
]

export default function CommercialPage() {
  return (
    <main className="flex flex-col">
      <JsonLd
        id="json-ld-commercial"
        data={breadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Commercial", url: "/commercial" },
        ])}
      />

      {/* Hero */}
      <section className="relative">
        <div className="absolute inset-0">
          <SiteImage slot="commercial-hero"
            src="/images/premium-office-building.png"
            alt="Exterior lighting on a commercial building"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-background/80" />
        </div>
        <div className="container relative mx-auto px-4 py-20 md:py-28">
          <div className="max-w-2xl">
            <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-primary">
              <Building2 className="h-4 w-4" />
              Commercial & Property Lighting
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-balance sm:text-5xl">
              Commercial Exterior Lighting in Central Texas
            </h1>
            <p className="mt-4 text-lg text-muted-foreground text-pretty leading-relaxed">
              Architectural, landscape, permanent and seasonal lighting for property managers, HOAs, apartment communities, retail centers, restaurants, hotels and event venues in Austin, Kyle, Buda, San Marcos and nearby Central Texas communities.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link href="/booking">
                  Request a Proposal
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="bg-transparent">
                <Link href={`tel:${BUSINESS_INFO.telephone}`}>
                  <Phone className="mr-2 h-4 w-4" />
                  {BUSINESS_INFO.telephoneDisplay}
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-muted/20 py-12 md:py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold tracking-tight text-balance">Year-round lighting for commercial properties</h2>
          <p className="mt-3 max-w-3xl text-muted-foreground leading-relaxed">Make your property feel inviting after dark with a design that suits your architecture, existing landscape and operations. We can coordinate scope and installation with property management or your project team.</p>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {[
              { title: "Commercial landscape lighting", text: "Tree uplighting, entrances, pathways, planted areas and outdoor gathering spaces.", href: "/services/landscape-lighting" },
              { title: "Permanent architectural lighting", text: "Discreet roofline and exterior accents, with customizable lighting for everyday use and special occasions.", href: "/services/permanent-lighting" },
              { title: "Commercial holiday displays", text: "Dedicated seasonal designs and coordinated installation, maintenance and removal under your service agreement.", href: "/services/christmas-lighting" },
            ].map((service) => (
              <Card key={service.title}>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold">{service.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{service.text}</p>
                  <Button asChild variant="link" className="mt-4 h-auto p-0"><Link href={service.href}>Explore service <ArrowRight className="ml-1 h-4 w-4" /></Link></Button>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="mt-10 rounded-lg border border-border bg-background p-6 md:p-8">
            <h3 className="text-xl font-semibold">Property managers, HOA boards and facilities teams</h3>
            <p className="mt-3 leading-relaxed text-muted-foreground">Planning an exterior upgrade or building your preferred vendor list? Share the property location, scope, timing and required vendor documentation. We will discuss a site walkthrough and confirm the appropriate scope and qualifications before quoting.</p>
            <Button asChild className="mt-5"><Link href="/booking">Request a property walkthrough <ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
          </div>
        </div>
      </section>

      {/* Verticals */}
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-balance">Properties We Light</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              We work with commercial properties on year-round exterior improvements as well as dedicated seasonal displays. Explore our established holiday lighting programs below.
            </p>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {COMMERCIAL_PAGES.map((page) => (
              <Card key={page.slug} className="overflow-hidden">
                <div className="relative aspect-[16/10]">
                  <SiteImage slot={`commercial-${page.slug}-hero`}
                    src={page.heroImage || "/placeholder.svg"}
                    alt={page.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="font-semibold">{page.name}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {page.heroSubtitle}
                  </p>
                  <Button asChild variant="link" className="mt-3 h-auto p-0">
                    <Link href={`/commercial/${page.slug}`}>
                      Learn more
                      <ArrowRight className="ml-1 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="bg-muted/40 py-12 md:py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-balance">
              Why Property Managers Choose Lone Star
            </h2>
          </div>
          <ul className="mx-auto mt-10 grid max-w-3xl gap-3 sm:grid-cols-2">
            {WHY.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" />
                <span className="text-sm">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary py-14 text-primary-foreground md:py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-balance">
            Request a Commercial Lighting Proposal
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-pretty leading-relaxed opacity-90">
            Tell us about your property, project goals, vendor requirements and timeline. We will discuss the site and prepare an appropriate proposal.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild size="lg" variant="secondary">
              <Link href="/booking">
                Get Started
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10"
            >
              <Link href={`tel:${BUSINESS_INFO.telephone}`}>
                <Phone className="mr-2 h-4 w-4" />
                {BUSINESS_INFO.telephoneDisplay}
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  )
}
