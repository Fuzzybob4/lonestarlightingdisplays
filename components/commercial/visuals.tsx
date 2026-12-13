"use client"

import { useState } from "react"
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronsLeftRight } from "lucide-react"
import Link from "next/link"
import { SiteImage } from "@/components/site-image"

const scenes = [
  ["commercial-hero","holiday-resort.webp","Warm white oaks framing a hotel entrance"],
  ["commercial-hoa-hero","premium-hoa-entrance.png","A community entrance at dusk"],
  ["commercial-shopping-centers-hero","premium-commercial-storefront.png","Holiday lights at a shopping center"],
]

export function Hero() {
  const [index,show]=useState(0)
  const [slot,src,alt]=scenes[index]
  return <section className="ls-hero" aria-label="Commercial lighting designs">
    <SiteImage key={slot} slot={slot} src={"/images/"+src} alt={alt} fill priority className="object-cover" />
    <div className="ls-inner">
      <p className="ls-tag">Commercial &nbsp; / &nbsp; Central Texas</p>
      <h1>Holiday lighting for<br/>remarkable places.</h1>
      <p className="ls-lead">One team for design, installation,<br/>service and takedown.</p>
      <div className="ls-buttons">
        <Link className="ls-action" href="/partners#proposal">Request a proposal <ArrowUpRight size={19}/></Link>
        <Link className="ls-link" href="/gallery">Explore our work</Link>
      </div>
    </div>
    <div className="ls-controls">
      <span aria-live="polite">0{index+1} &nbsp; / &nbsp; 03<span className="sr-only"> {alt}</span></span>
      <button type="button" aria-label="Previous design" onClick={()=>show((index+2)%3)}><ArrowLeft/></button>
      <button type="button" aria-label="Next design" onClick={()=>show((index+1)%3)}><ArrowRight/></button>
    </div>
  </section>
}

export function EntranceComparison(){
  const [value,set]=useState(39)
  return <section className="ls-night"><div className="ls-inner">
    <h2>See the entrance after dark</h2>
    <div className="ls-compare">
      <div className="ls-day" style={{clipPath:"inset(0 "+(100-value)+"% 0 0)"}}/>
      <span>Before</span><span>After</span>
      <div className="ls-grip" style={{left:value+"%"}}><ChevronsLeftRight/></div>
      <input aria-label="Compare daytime and holiday lighting concept" aria-valuetext={value+" percent daylight"} type="range" min="0" max="100" value={value} onChange={e=>set(Number(e.target.value))}/>
    </div>
    <p>Drag to compare the daytime entrance with an illustrative holiday design.</p>
  </div></section>
}
