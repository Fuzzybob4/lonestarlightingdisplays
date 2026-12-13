import { Proposal } from "@/components/commercial/proposal"
import "@/components/commercial/lighting.css"

export const metadata = {
  title:"Property manager lighting proposals | Lone Star Lighting Displays",
  description:"Request seasonal lighting proposals for one property or a portfolio in Central Texas.",
  alternates:{canonical:"/partners"}
}
export default function Partners({searchParams}:{searchParams:{property?:string}}){
  return <div className="ls-commercial"><Proposal initial={searchParams.property}/></div>
}
