"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const TARGET_RATE = 35

export function PermanentEstimatePlanner() {
  const [feetInput, setFeetInput] = useState("")
  const feet = Number(feetInput)
  const valid = feetInput.trim() !== "" && Number.isFinite(feet) && Number.isInteger(feet) && feet > 0 && feet <= 2000
  const estimate = valid ? feet * TARGET_RATE : null

  return (
    <section id="estimate-planner" className="scroll-mt-24 border-y bg-surface px-4 py-12 md:py-16">
      <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2 md:items-center">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-primary">Plan your permanent lighting project</h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Have a rough idea of the roofline you want lit? Enter an approximate length to see an illustrative project budget using our current target rate of $35 per linear foot.
          </p>
          <p className="mt-3 text-sm text-muted-foreground">
            This tool does not measure your home. No address, personal information or payment is collected here. Actual price depends on the measured footage, access, design and installation requirements.
          </p>
        </div>
        <div className="border border-border bg-background p-6 sm:p-8">
          <label htmlFor="roofline-feet" className="block text-sm font-semibold text-primary">Approximate roofline length (feet)</label>
          <input id="roofline-feet" type="number" min="1" max="2000" step="1" inputMode="numeric"
            value={feetInput} onChange={(e) => setFeetInput(e.target.value)} placeholder="e.g. 150"
            aria-describedby="planner-help"
            className="mt-2 min-h-12 w-full rounded-md border border-border bg-background px-3 text-lg text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary" />
          <p id="planner-help" className="mt-2 text-xs text-muted-foreground">Use whole feet, 1–2,000. You can measure just the areas you want included.</p>
          <div role="status" aria-live="polite" className="mt-5 border-t border-border pt-5">
            <p className="text-sm text-muted-foreground">Illustrative project budget</p>
            <p className="mt-1 text-4xl font-bold tracking-tight text-primary">
              {estimate === null ? "—" : new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(estimate)}
            </p>
            {feetInput && !valid && <p className="mt-2 text-sm text-muted-foreground">Please enter a whole number between 1 and 2,000.</p>}
            <p className="mt-2 text-xs text-muted-foreground">Planning estimate only, not a binding quote or guarantee. Final pricing is confirmed after a site assessment.</p>
          </div>
          <Button asChild size="lg" className="mt-6 w-full"><Link href="/booking">Request my free estimate</Link></Button>
        </div>
      </div>
    </section>
  )
}
