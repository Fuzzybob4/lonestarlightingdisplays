// Keep client sign-in on the CRM origin. Never forward marketing parameters.
export const dynamic = "force-dynamic"

export function GET() {
  return new Response(null, {
    status: 307,
    headers: {
      Location: "https://www.redfoxcrm.com/customer-portal/lone-star",
      "Cache-Control": "private, no-store",
      "Referrer-Policy": "no-referrer",
      "X-Robots-Tag": "noindex, nofollow",
    },
  })
}
