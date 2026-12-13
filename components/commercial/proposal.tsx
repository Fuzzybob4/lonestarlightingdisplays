"use client"

import {useEffect,useState,useRef,type FormEvent} from "react"
import { ArrowRight } from "lucide-react"
import { SiteImage } from "@/components/site-image"

const types=["HOA","Hotel / resort","Shopping center","Apartment community","Municipality","Corporate campus","Restaurant","Church","Other / mixed"]

// Keep HubSpot's own required fields, validation, consent and submission handling.
function ContactStep({summary,location}:{summary:string,location:string}){
  const mount=useRef<HTMLDivElement>(null)
  const [status,setStatus]=useState("loading")
  useEffect(()=>{
    const node=mount.current
    if(!node)return
    let active=true
    let started=false
    const timer=setTimeout(()=>{if(active)setStatus("fallback")},12000)
    // The legacy embed mounts an about:blank iframe. Its ready event may
    // precede field mounting and may supply a selector instead of a form.
    let attempts=0
    let pending:ReturnType<typeof setTimeout>
    function fill(){
      if(!active||!node)return
      const scope=node.querySelector("iframe")?.contentDocument || node
      const info=scope.querySelector<HTMLInputElement|HTMLTextAreaElement>('[name="additional_info"]')
      const type=scope.querySelector<HTMLSelectElement>('[name="type_of_location"]')
      if(!info || !type){
        if(++attempts<50)pending=setTimeout(fill,180)
        else setStatus("manual")
        return
      }
      clearTimeout(timer)
      function update(field:HTMLSelectElement|HTMLInputElement|HTMLTextAreaElement, text:string){
        // Use the field's own native setter so controlled inputs observe the edit.
        const setter=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(field),"value")?.set
        if(!setter)return
        setter.call(field,text)
        const EventClass=field.ownerDocument.defaultView?.Event || Event
        for(const kind of ["input","change"])field.dispatchEvent(new EventClass(kind,{bubbles:true}))
      }
      if(!type.value)update(type,location)
      if(!info.value.includes(summary))update(info,[summary,info.value].filter(Boolean).join("\n"))
      pending=setTimeout(()=>{
        if(active)setStatus(info.isConnected && info.value.includes(summary) && type.value===location?"ready":"manual")
      },350)
    }
    function onFormReady(){
      clearTimeout(pending)
      pending=setTimeout(fill,200)
    }
    function show(){
      if(!active||started||!window.hbspt||!node)return
      started=true
      const settings={portalId:"43556651",formId:"04e37b45-1b68-49cf-97e3-1ffaca55c8ce",region:"na1",target:"#ls-commercial-contact",onFormReady}
      window.hbspt.forms.create(settings)
      onFormReady()
    }
    let script=document.querySelector<HTMLScriptElement>('script[data-hubspot-forms="true"]')
    if(window.hbspt)show()
    else {
      const fresh=!script
      if(!script){
        script=document.createElement("script")
        script.src="https://js.hsforms.net/forms/embed/v2.js"
        script.async=true
        script.dataset.hubspotForms="true"
      }
      script.addEventListener("load",show)
      if(fresh)document.body.appendChild(script)
    }
    return ()=>{active=false; clearTimeout(timer);clearTimeout(pending);script?.removeEventListener("load",show);node.replaceChildren()}
  },[summary,location])
  return <>
    <p>Use the primary site address below. For multiple sites, list any additional addresses in Additional Info.</p>
    <div className="ls-summary">{summary}</div>
    <div role="status">
      {status==="loading"?"Loading the contact form…":status==="ready"?"Your site details have been added to Additional Info.":"Check Additional Info and paste the summary above if it’s missing."}
    </div>
    <div ref={mount} id="ls-commercial-contact"/>
    <p className="ls-fine">Trouble with the form? <a href={"mailto:lonestarlightingdisplays@outlook.com?subject=Commercial%20lighting%20inquiry&body="+encodeURIComponent(summary+"\n\nContact name and phone: ")}>Email these details</a> or <a href="tel:+15127713091">call our team</a>.</p>
  </>
}

export function Proposal({initial}:{initial?:string}){
  const [site,setSite]=useState({company:"",type:initial&&types.includes(initial)?initial:"HOA",count:"1",city:"",date:""})
  const [next,step]=useState(false)
  const heading=useRef<HTMLHeadingElement>(null)
  // Users and autofill can populate these fields before React attaches.
  // Read the submitted controls directly, including any early edits.
  function continueWithSites(event:FormEvent<HTMLFormElement>){
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const field=(key:string)=>String(fields.get(key)??"").trim()
    setSite({company:field("company"),type:field("type"),count:field("count"),city:field("city"),date:field("date")})
    change(true)
  }
  function change(forward:boolean){
    step(forward)
    requestAnimationFrame(()=>{heading.current?.focus({preventScroll:true});document.getElementById("proposal")?.scrollIntoView()})
  }
  const summary=["Commercial lighting / site walk",site.company.trim(),site.type,site.count+" "+(site.count==="1"?"property":"properties"),site.city.trim(),site.date&&"Board meeting "+site.date].filter(Boolean).join(" · ")
  return <section className="ls-partners">
    <div className="ls-photo">
      <SiteImage slot="commercial-shopping-centers-hero" src="/images/premium-commercial-storefront.png" alt="" fill priority className="object-cover"/>
      <div><p className="ls-tag">Property managers</p><h1>One contact.<br/>Every property.</h1>
      <p className="ls-lead">Get a separate proposal for each board and one schedule for your portfolio.</p>
      <p>Prefer to talk?<br/><a className="ls-link" href="tel:+15127713091">512-771-3091</a></p></div>
    </div>
    <div id="proposal" className="ls-form">
      <p className="ls-tag">Step {next?2:1} of 2</p>
      <div className="ls-track"><div style={{width:next?"100%":"50%"}}/></div>
      <h2 tabIndex={-1} ref={heading}>{next?"Contact details":"Tell us about your sites"}</h2>
      {!next?<form method="post" onSubmit={continueWithSites}>
        <label>Management company or property name<input required maxLength={100} autoComplete="organization" pattern=".*\S.*" name="company" defaultValue={site.company}/></label>
        <label>Property type<select name="type" defaultValue={site.type}>{types.map(type=><option value={type} key={type}>{type==="HOA"?"HOA / Community":type}</option>)}</select></label>
        <label>Number of properties<select name="count" defaultValue={site.count}>{["1","2–5","6–10","11–25","26+"].map(c=><option key={c}>{c}</option>)}</select></label>
        <label>Cities or ZIP codes<input required maxLength={220} pattern=".*\S.*" placeholder="Kyle, Buda, Austin" name="city" defaultValue={site.city}/></label>
        <label>Next board meeting (optional)<input type="date" name="date" defaultValue={site.date}/></label>
        <button className="ls-action" type="submit">Continue to contact details <ArrowRight size={18}/></button>
      </form>:<>
        <button className="ls-link" type="button" onClick={()=>change(false)}>Back to property details</button>
        <ContactStep summary={summary} location={site.type==="HOA"?"HOA":"Commercial"}/>
      </>}
    </div>
  </section>
}
