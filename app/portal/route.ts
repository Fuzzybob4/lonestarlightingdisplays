// A separate document keeps private portal links out of marketing and analytics scripts.
export const dynamic = "force-static"

export function GET() {
  return new Response(`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>My properties | Lone Star Lighting Displays</title>
<meta name="robots" content="noindex,nofollow"><link rel="icon" href="/favicon.ico">
<link rel="stylesheet" href="/property-access.css"><script defer src="/property-access.js"></script></head>
<body>
<aside><a href="/"><img src="/logo.png" alt="Lone Star Lighting Displays home" width="138" height="138"></a>
<nav aria-label="Property navigation">
<a aria-current="page" href="#properties">My properties</a>
<a href="/partners">Request a proposal</a>
<a href="#support">Service &amp; invoices</a>
<a href="/commercial">Commercial lighting</a>
</nav><small>Powered by RedFox CRM</small></aside>
<main><header>Client portal &nbsp; / &nbsp; Overview</header>
<div class="heading"><h1 id="properties">My properties</h1><a class="action" href="tel:+15127713091">Call for service</a></div>
<div class="notice">Use the private RedFox link we sent for each property. <a href="mailto:lonestarlightingdisplays@outlook.com?subject=Property%20portal%20access%20request">Request a link →</a></div>
<section aria-label="Added properties" id="list" hidden>
<div class="heading"><h2>In this tab</h2><button id="clear">Clear all</button></div>
<div id="rows"></div>
</section>
<section>
<h2>Add a property</h2>
<form id="access" autocomplete="off">
<label>Property name<input id="property" required maxlength="90" placeholder="Community or building" autocomplete="off"></label>
<label>Private portal link<input id="link" type="password" maxlength="300" required autocomplete="off" placeholder="Paste your RedFox link"></label>
<button class="action" type="submit">Add property</button>
</form>
<p id="message" role="status"></p>
<p>Links stay in this tab until you refresh, leave or clear the list. Open a property to continue in RedFox, where your link is verified. Keep it private.</p>
<noscript>Enable JavaScript or open your emailed RedFox link directly.</noscript>
</section>
<section id="support"><h2>Service &amp; invoices</h2>
<p>Open your property and select <b>Invoices</b> for billing, <b>Work Orders</b> to request a visit, or <b>Support Tickets</b> for help. For a replacement link or a schedule change, call <a href="tel:+15127713091">512-771-3091</a>.</p>
</section></main></body></html>`,{headers:{
    "Content-Type":"text/html; charset=utf-8",
    "Content-Security-Policy":"default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
    "Referrer-Policy":"no-referrer",
    "X-Robots-Tag":"noindex, nofollow"
  }})
}
