"use client"

import Link from "next/link"
import Image from "next/image"
import { Menu, X } from "lucide-react"
import { useState } from "react"

export function CommercialNav({path}: {path:string}) {
  const [open,setOpen] = useState(false)
  const items = [["Residential","/services"],["Commercial","/commercial"],["Portfolio","/gallery"],["Partners","/partners"],["Client portal","/portal"]]
  return <header className="sticky top-0 z-50 bg-[#0c192b] text-white shadow-sm" onKeyDown={e=>{if(e.key==="Escape")setOpen(false)}}>
    <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-5 py-2 sm:px-10 lg:px-14">
      <Link href="/" aria-label="Lone Star Lighting Displays home" onClick={()=>setOpen(false)}>
        <Image priority src="/logo.png" width={80} height={80} alt="Lone Star Lighting Displays" className="h-14 w-14 rounded-full object-contain md:h-[76px] md:w-[76px]" />
      </Link>
      <nav id="commercial-nav" aria-label="Property services" className={(open?"flex":"hidden")+" absolute inset-x-0 top-full flex-col gap-1 bg-[#0c192b] px-6 pb-6 shadow-lg lg:static lg:flex lg:flex-row lg:items-center lg:gap-7 lg:p-0 lg:shadow-none xl:gap-12"}>
        {items.map(([name,url])=>{
          const active=path===url || (url==="/commercial" && path.startsWith("/commercial/"))
          const cls="border-b-2 py-3 text-base font-semibold hover:text-amber-200 "+(active?"border-[#f2c26f]":"border-transparent")
          return url==="/portal" ? <a key={url} href={url} className={cls}>{name}</a> :
            <Link key={url} href={url} className={cls} onClick={()=>setOpen(false)} aria-current={path===url?"page":undefined}>{name}</Link>
        })}
      </nav>
      <Link href="/partners#proposal" onClick={()=>setOpen(false)} className="ml-auto bg-[#c52234] px-4 py-3 text-sm font-semibold hover:bg-[#a81729] lg:ml-0 lg:px-6 lg:text-base">Request a proposal</Link>
      <button type="button" aria-label={open?"Close menu":"Open menu"} aria-controls="commercial-nav" aria-expanded={open} className="p-2 lg:hidden" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
    </div>
  </header>
}
