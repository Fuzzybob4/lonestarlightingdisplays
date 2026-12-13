import { notFound } from "next/navigation"
import Link from "next/link"
import { ArrowUpRight, Trees, Landmark, House, Wrench } from "lucide-react"
import { SiteImage } from "@/components/site-image"
import { JsonLd } from "@/components/json-ld"
import { breadcrumbSchema, serviceSchema, faqSchema } from "@/lib/structured-data"
import { EntranceComparison } from "@/components/commercial/visuals"
import { getCommercialBySlug, commercialMetadata } from "@/lib/commercial"

const data = getCommercialBySlug("hoa")
export const metadata = data ? commercialMetadata(data) : {}

export default function Page(){
  if (!data) notFound()
  const url="/commercial/hoa"
  return <>
    <JsonLd id="json-ld-service-hoa" data={[
      serviceSchema({name:data.name,description:data.metaDescription,serviceType:data.name,url,image:data.heroImage}),
      faqSchema(data.faqs),breadcrumbSchema([{name:"Home",url:"/"},{name:"Commercial",url:"/commercial"},{name:data.name,url}])
    ]}/>
    <section className="ls-split">
      <div><p className="ls-tag"><Link href="/commercial">Commercial</Link> &nbsp; / &nbsp; HOA</p>
        <h1>A brighter<br/>welcome home.</h1>
        <p className="ls-lead">Holiday lighting for entrances, common areas and clubhouses.</p>
        <Link className="ls-action" href="/partners?property=HOA#proposal">Schedule a site walk <ArrowUpRight size={18}/></Link>
      </div>
      <figure><SiteImage slot="commercial-hoa-hero" src={data.heroImage} alt="Community entrance with holiday lighting" priority fill className="object-cover"/></figure>
    </section>
    <EntranceComparison/>
    <div className="ls-inner ls-services"><div><Landmark/>Entrance monuments</div><div><Trees/>Tree wraps</div><div><House/>Clubhouses</div><div><Wrench/>Seasonal service</div></div>
    <section className="ls-inner ls-section">
      <p className="ls-tag">Central Texas communities</p><h2>For your next board meeting</h2>
      <p className="ls-copy">{data.intro}</p>
      {data.faqs.map(q=><details key={q.question}><summary>{q.question}</summary><p className="ls-copy">{q.answer}</p></details>)}
      <div className="ls-buttons"><Link className="ls-action" href="/partners?property=HOA#proposal">Request a board proposal <ArrowUpRight size={18}/></Link><a className="ls-link" href="tel:+15127713091">512-771-3091</a></div>
    </section>
  </>
}
