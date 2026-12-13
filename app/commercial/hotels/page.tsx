import { PropertyPage } from "@/components/commercial/property"
export const metadata = { title: "Hotels & resorts | Holiday lighting in Central Texas | Lone Star", description: "Start with the drive up to the hotel. A lit canopy and a wreath above the doors guide guests to reception. Carry the same light color into courtyard trees, patios and rooftop railings.", alternates:{canonical:"/commercial/hotels"} }
export default function Page() {
  return <PropertyPage name="Hotels & resorts" image="holiday-resort.webp" title="Make check-in feel festive." description="Start with the drive up to the hotel. A lit canopy and a wreath above the doors guide guests to reception. Carry the same light color into courtyard trees, patios and rooftop railings." plan="Share valet hours, event dates and guest access needs. We can price the arrival area separately from the lobby and outdoor spaces." type="Hotel / resort" />
}
