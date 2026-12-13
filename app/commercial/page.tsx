import Link from "next/link"
import type { Metadata } from "next"
import { ArrowUpRight } from "lucide-react"
import { JsonLd } from "@/components/json-ld"
import { breadcrumbSchema } from "@/lib/structured-data"
import { SiteImage } from "@/components/site-image"
import { Hero } from "@/components/commercial/visuals"

export const metadata: Metadata = {
  title: "Commercial Holiday Lighting Austin TX | HOA, Retail, Restaurant & Property Lighting",
  description:
    "Commercial Christmas light installation in Austin & Central Texas. HOAs, shopping centers, restaurants, apartments & churches. Fully insured, contract-ready. Free proposals.",
  keywords:
    "commercial Christmas lights Austin, commercial holiday lighting Austin TX, HOA Christmas lights, retail holiday lighting, restaurant Christmas lights, apartment holiday lighting, church Christmas lights Central Texas",
  alternates: { canonical: "/commercial" },
  openGraph: {
    title: "Commercial Holiday Lighting Austin TX | Lone Star Lighting Displays",
    description:
      "Fully insured, contract-ready commercial holiday lighting for HOAs, retail, restaurants, apartments, and churches across Central Texas.",
    type: "website",
    url: "/commercial",
  },
}

const properties = [
  ["hoa","HOAs & communities","premium-hoa-entrance.png"],
  ["hotels","Hotels & resorts","holiday-resort.webp"],
  ["shopping-centers","Shopping centers","premium-commercial-storefront.png"],
  ["apartments","Apartments","premium-apartment-clubhouse.png"],
  ["municipalities","Municipalities","premium-tower-tree.png"],
  ["corporate","Corporate campuses","premium-office-building.png"],
]

export default function CommercialPage(){
  return <>
    <JsonLd id="json-ld-commercial" data={breadcrumbSchema([{name:"Home",url:"/"},{name:"Commercial",url:"/commercial"}])}/>
    <Hero/>
    <section className="ls-inner ls-section">
      <p className="ls-tag">Our specialties</p>
      <h2>Find your property type</h2>
      <div className="ls-grid">
        {properties.map(([slug,name,src])=><Link href={"/commercial/"+slug} key={slug}>
          <SiteImage slot={"commercial-"+slug+"-hero"} src={"/images/"+src} alt="" fill className="object-cover"/>
          <span>{name}<ArrowUpRight aria-hidden="true"/></span>
        </Link>)}
      </div>
      <div className="ls-buttons"><Link className="ls-link" href="/commercial/restaurants">Restaurants & patios</Link><Link className="ls-link" href="/commercial/churches">Churches & places of worship</Link></div>
      <p className="ls-fine">Design concepts shown for inspiration. <Link href="/gallery">See our project gallery</Link></p>
    </section>
    <section className="ls-night"><div className="ls-inner">
      <p className="ls-tag">For property managers</p><h2>One schedule for every property</h2>
      <p className="ls-copy">Get a separate scope and price for each location. We coordinate installation around access hours and events, handle in-season maintenance, then remove and store the displays. Insurance certificates and multi-year options are available.</p>
      <div className="ls-buttons"><Link className="ls-action" href="/partners">Plan a portfolio <ArrowUpRight size={18}/></Link><a className="ls-link" href="/portal">Open client portal</a></div>
    </div></section>
  </>
}
