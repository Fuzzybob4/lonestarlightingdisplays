import BookingForm from "@/components/booking-form"

export const metadata = {
  title: "Book Your Lighting Service | Lone Star Lighting Displays",
  description: "Request a free estimate for professional lighting installation. Book now for your home or business.",
}

export default function BookingPage() {

  return (
    <div className="container py-12 md:py-24">
      <div className="flex flex-col items-center text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl">
          Request Your Free Lighting Estimate
        </h1>
        <p className="mt-4 max-w-[700px] text-muted-foreground text-lg">
          Tell us about your permanent, landscape, commercial or Christmas lighting project. Our team will follow up to discuss the design, site and quote.
        </p>
      </div>
      <div className="mx-auto max-w-2xl">
        <BookingForm />
        <p className="mt-5 text-center text-sm text-muted-foreground">Prefer to talk? Call <a className="font-semibold text-primary underline" href="tel:+15127713091">(512) 771-3091</a>. A request is not an installation reservation.</p>
      </div>
    </div>
  )
}
