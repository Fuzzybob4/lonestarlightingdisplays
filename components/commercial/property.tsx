import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"

export function PropertyPage({name,image,title,description,plan,type}:Record<"name"|"image"|"title"|"description"|"plan"|"type",string>){
  return <>
    <section className="ls-split">
      <div>
        <p className="ls-tag"><Link href="/commercial">Commercial</Link> / {name}</p>
        <h1>{title}</h1>
        <p className="ls-lead">{description}</p>
        <Link className="ls-action" href={"/partners?property="+encodeURIComponent(type)+"#proposal"}>Request a proposal <ArrowUpRight size={18}/></Link>
      </div>
      <figure><Image src={"/images/"+image} alt={name+" holiday lighting concept"} fill priority className="object-cover"/></figure>
    </section>
    <section className="ls-night"><div className="ls-inner">
      <h2>Plan a site walk</h2><p className="ls-copy">{plan}</p>
      <p className="ls-copy">Our seasonal service includes the display materials, installation, maintenance, removal and storage.</p>
      <a className="ls-link" href="tel:+15127713091">Call 512-771-3091</a>
    </div></section>
  </>
}
