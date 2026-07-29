import { Link } from "react-router-dom";
import { Check, Phone, AlertTriangle, ShieldCheck, HelpCircle, X, Download, FileText, ClipboardCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Seo } from "@/components/Seo";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { SITE } from "@/lib/site";

// "They Ask, You Answer" — Sheridan's Big 5: Cost is #1.
// We answer it directly, transparently, and with the reasons WHY prices vary.

const TIERS = [
  {
    name: "Standard call-out",
    price: "$55",
    when: "Mon–Fri, 7am–5pm",
    blurb: "Site Inspection, written quote, and fix-on-the-spot where possible. This $55 call-out is credited toward the job if you go ahead.",
    items: ["Licensed plumber on site", "Upfront fixed quote before work starts", "Workmanship guarantee", "No surprise fees"],
    featured: true,
  },
  {
    name: "Weekend call-out",
    price: "$185",
    when: "Saturday & Sunday, 7am–5pm",
    blurb: "Same Site Inspection and fixed written quote — booked for a Saturday or Sunday daytime slot.",
    items: ["Saturday & Sunday 7am–5pm", "Same hourly rate as a weekday job", "Fixed-price quote on arrival", "Site Inspection included"],
  },
  {
    name: "After-hours & emergency",
    price: "$275",
    when: "After 5pm weekdays & weekends",
    blurb: "Genuine 24/7 emergency response. One flat after-hours rate — no surprise surcharges at 2am.",
    items: ["After 5pm weekdays & weekends", "Fast response across Melbourne's eastern suburbs", "Fixed-price quote on arrival", "All major repairs covered"],
  },
];


// All figures below are estimate ranges based on the Victorian / Melbourne metro
// plumbing market average (verified Apr 2026 — sources: independent Australian
// trade pricing aggregators + ServiceSeeking VIC). Final price is always
// confirmed in a fixed written quote on site, before any work starts.
const COMMON = [
  { job: "Tap washer replacement", price: "$130 – $250", note: "Single tap, accessible · VIC market average" },
  { job: "Toilet cistern repair", price: "$180 – $370", note: "For standard toilet — concealed/wall-hung cisterns cost more · Inlet/outlet valve, flush mech · VIC market average" },
  { job: "Blocked drain (standard)", price: "$250 – $420", note: "Single fixture, electric eel or hand-snake · VIC market average" },
  { job: "Drain jetting + CCTV", price: "$370 – $945", note: "Mainline blockage with HD camera survey · VIC market average" },
  { job: "Hot water service repair", price: "$180 – $550", note: "Element, thermostat or valve · VIC market average" },
  { job: "Hot water unit replacement", price: "$1,900 – $4,800", note: "Gas storage / electric / continuous flow — heat pump up to ~$6,300 · VIC average" },
  { job: "Gas appliance connection", price: "$160 – $420", note: "Per gas point — cooktop, heater, BBQ · certificate included · VIC average" },
  { job: "Dishwasher install", price: "$220 – $380", note: "Standard kitchen, isolation tap fitted" },
  { job: "Leak detection (non-invasive)", price: "$330 – $660", note: "Thermal & acoustic, no wall damage · VIC market average" },
  { job: "Toilet suite replacement", price: "$420 – $945", note: "Like-for-like supply + install · VIC market average" },
  { job: "Burst pipe repair", price: "$210 – $840", note: "Standard repair (excludes major wall/floor reinstatement) · VIC average" },
  { job: "Drain relining (no-dig)", price: "$2,500 – $8,000", note: "Per section · vs $6,000–$15,000+ for excavation · VIC average" },
];

const PRICE_DRIVERS = [
  { t: "Access", d: "A tap under a vanity is quick. The same tap behind a tiled wall isn't. We always show you what we see before quoting." },
  { t: "Parts quality", d: "We fit parts with proper warranties (Caroma, Rheem, Reece). Cheap eBay parts fail in 12 months — we won't fit them." },
  { t: "Compliance", d: "Some work legally requires a certificate (gas, hot water, backflow). That paperwork costs us time, and protects your insurance." },
  { t: "What's behind the wall", d: "Old copper, lead joints, or non-standard pipework adds time. We'll show you photos and explain before any extra work." },
];

const RED_FLAGS = [
  "A 'free quote' over the phone without seeing the job",
  "A price that's 40%+ below everyone else (someone's cutting corners)",
  "No written quote before work starts",
  "No license number on the invoice or van",
  "Cash-only with no GST receipt",
  "Pressure to decide on the spot for a 'today only' discount",
];

const CALLOUT_FAQS = [
  {
    q: "What's the call-out fee for weekday jobs (Mon–Fri)?",
    a: "$55 flat between 7am and 5pm, Monday to Friday. That covers a licensed plumber to your door, a Site Inspection and a written fixed-price quote before any work starts. If you go ahead with the job, the $55 is credited toward the total — so you're not paying for it twice.",
  },
  {
    q: "What's the weekend call-out fee?",
    a: "$185 flat for Saturday and Sunday between 7am and 5pm. Same Site Inspection, same written fixed-price quote, same hourly rate and parts pricing as a weekday job — only the call-out portion changes.",
  },
  {
    q: "What about after-hours and public holidays?",
    a: "$275 flat after 5pm on weekdays and for weekend after-hours call-outs, including public holidays. One rate, no sliding scales, no 'late-night surcharge' added once we arrive.",
  },
  {
    q: "Is the emergency call-out a different price?",
    a: "No. Genuine 24/7 emergencies — burst pipes, gas leaks, sewer overflows, flooding — are dispatched at whichever of the three call-out rates applies at the time. We don't run a separate 'emergency tier' designed to gouge you because something failed at 2am.",
  },
  {
    q: "Is the call-out credited toward the job?",
    a: "Only the $55 weekday call-out is deducted from the final invoice if you proceed with the repair. The $185 weekend and $275 after-hours fees are not deducted — they cover the premium of getting a licensed plumber to you outside standard hours. If you decide not to go ahead, the call-out covers our travel, time on site and the written quote we leave with you.",
  },
  {
    q: "Do you charge extra to come out further into the eastern suburbs?",
    a: "No. The $55 / $185 / $275 fees apply across our full service area — Forest Hill, Box Hill, Glen Waverley, Ringwood, Croydon, Rowville, all the way out through Knox, Maroondah and the Yarra Ranges. No travel surcharges by suburb.",
  },
  {
    q: "How do I know which rate applies before I book?",
    a: "We'll tell you on the phone before we dispatch. Mon–Fri 7am–5pm is $55. Saturday and Sunday 7am–5pm is $185. Anything after 5pm on a weekday, weekend after-hours or a public holiday is $275. No grey areas, no fees added once we're on site.",
  },
];


const FAQS = [
  {
    q: "Why won't you give me an exact price over the phone?",
    a: "Because we'd be guessing — and a guess that's too low means we either lose money or hit you with extras later. Both are bad for you. We give you a tight range over the phone, then a fixed written price the moment we've seen the job. The Site Inspection is part of the call-out fee, and the $55 weekday call-out is credited if you go ahead.",
  },
  {
    q: "Is your call-out fee refunded if I don't go ahead?",
    a: "The call-out covers our travel, time on site and the written quote — that work has real value, so it isn't refunded. But if you DO go ahead with the repair, the $55 weekday call-out is credited toward the job. Most customers do.",
  },
  {
    q: "Why are your hot water replacements $1,900–$4,800?",
    a: "Honest answer: it depends on the unit. A standard electric storage is at the bottom end (~$1,900). A 6-star gas continuous-flow sits mid-range (~$2,400–$3,800). A heat pump is at the top (~$4,400–$6,300) but can pay itself back in 3–4 years on power bills and is eligible for VEU rebates. These ranges match the verified Victorian market average — we'll show you 2–3 options at different price points before you decide.",
  },
  {
    q: "Do you charge more on weekends?",
    a: "Yes — but only the call-out portion ($185 Saturday & Sunday 7am–5pm, $275 after-hours and public holidays, vs $55 Mon–Fri). The hourly rate and parts cost the same. Some plumbers double their hourly on weekends. We don't.",
  },
  {
    q: "Can I get it cheaper from someone else?",
    a: "Almost certainly yes. There are plumbers in Melbourne $50–$150 cheaper on most jobs. What you're paying us extra for: licensed tradespeople (not subcontracted backpackers), proper parts with warranties, written guarantees, and the fact that we'll come back and fix it for free if something goes wrong in the warranty period. If the price difference matters more than that, we totally understand — get three quotes.",
  },
  {
    q: "Do you offer payment plans?",
    a: "Yes — for jobs over $1,500 we can split into 2–4 payments interest-free, or connect you with Zip / Afterpay for longer terms. Just ask before we start.",
  },
];

// "What changes an estimate?" — surfaces the four real cost drivers and explains
// the on-site quote process. Each answer maps to a PRICE_DRIVER (access, parts,
// compliance, behind-the-wall) so the FAQ block reinforces the same trust signals.
const ESTIMATE_FAQS = [
  {
    q: "Why is the website only showing an estimate range — not a fixed price?",
    a: "Plumbing isn't like buying a coffee. Two jobs that sound identical on the phone — 'fix a blocked toilet' or 'replace a hot water unit' — can take 30 minutes or 3 hours depending on what we find on site. The ranges shown are based on the Victorian market average for a typical job, so you know roughly what to budget. The fixed price is locked in writing once we've physically seen the job — never before.",
  },
  {
    q: "How does access change the price?",
    a: "Access is the single biggest variable. A leaking tap under an open vanity is a 20-minute job. The same tap behind a tiled wall, in a second-storey ensuite, with no isolation valve fitted, can take 2 hours plus a tiler. Other access factors that move the estimate: parking distance from the job, narrow side gates for relining gear, ceiling/subfloor crawl space, and whether the water main shut-off is accessible. We always show you what we see and explain the access impact before we quote.",
  },
  {
    q: "Why does the parts brand affect my quote?",
    a: "We fit parts that have proper Australian warranties — Caroma, Rheem, Rinnai, Reece, Methven, Dorf. They cost more upfront but typically last 2–3× longer than the unbranded alternatives sold on eBay or by discount suppliers. On a hot water unit replacement, the parts choice alone can move the estimate by $1,000–$2,000. We'll always show you 2–3 options at different price points (budget / mid / premium) before you decide — never assume the cheapest is best, and never push the most expensive.",
  },
  {
    q: "What compliance costs are built into the estimate?",
    a: "Some work is legally required to come with a Compliance Certificate — gas fitting, hot water system installs, backflow prevention, and any work on the main sewer line. The certificate itself isn't free: it covers the licensed tradesperson's time, the VBA submission, and the audit liability we carry for 6 years under the Victorian Building Authority. It also protects your home insurance if anything ever fails. For non-compliant work, your insurer can refuse a claim — so this isn't optional, it's built into every applicable estimate.",
  },
  {
    q: "What does \"behind-the-wall\" mean and why does it matter?",
    a: "About 1 in 5 jobs reveals something we couldn't see from the outside — old lead-jointed copper, non-standard pipe sizes, previous DIY repairs, corrosion at the wall plate, or asbestos in older Eastern Suburbs homes (common in pre-1985 builds across Box Hill, Blackburn, Ringwood). When that happens, we stop, take photos, show you on the spot, and re-quote in writing. You always decide whether to continue before any extra work or extra cost happens. No surprises on the invoice — ever.",
  },
  {
    q: "How is the final quote confirmed on site?",
    a: "It's a 4-step process every time: (1) we arrive, isolate water/gas if needed, and inspect the actual job — not just the symptom. (2) We take photos of anything relevant (corrosion, access, existing parts) and show them to you. (3) We write a fixed-price quote on our tablet covering labour, parts brand options, compliance, and any access work — itemised so you can see exactly what you're paying for. (4) You sign (or decline) before we touch a single tool. If you decline, you only owe the call-out fee ($55 weekday / $185 weekend / $275 after-hours).",
  },
  {
    q: "What if the job turns out to be smaller than the estimate?",
    a: "You pay less. The fixed-price quote we sign on site is the maximum — if we open up the wall and find the leak is a 5-minute fix instead of an hour's work, we adjust the invoice down. We'd rather have you call us next time than save $80 by holding you to a higher number you'd already approved.",
  },
  {
    q: "Can I get the estimate confirmed before you arrive?",
    a: "For very simple jobs (tap washer, toilet flush valve, blocked basin) we'll often give a tighter range over the phone — but not a fixed price, because we still haven't seen it. For anything involving hot water, gas, drains beyond the fixture, or anything inside a wall, the only honest answer is: 'estimate now, fixed quote on arrival.' Anyone who locks in a fixed price sight-unseen is either inflating it to cover themselves, or about to hit you with extras.",
  },
];

const Pricing = () => (
  <>
    <Seo
      title="Plumbing Pricing Melbourne | Real Prices, No Surprises | JO Plumbing"
      description="Honest plumbing prices for Melbourne. See real call-out fees, common job ranges, why prices vary, and red flags to avoid. Fixed written quotes before any work starts."
      path="/pricing"
    />

    {/* HERO — direct answer */}
    <section className="bg-[image:var(--gradient-hero)] text-primary-foreground">
      <div className="container-prose py-20 md:py-28">
        <p className="eyebrow text-accent">Pricing — the honest version</p>
        <h1 className="text-primary-foreground max-w-3xl mb-4">What plumbing actually costs in Melbourne</h1>
        <p className="text-lg text-primary-foreground/85 max-w-2xl mb-2">
          Most plumbers won't publish their prices. We will. Below you'll see real call-out fees, real ranges for common jobs, why prices vary, and the red flags to watch for in cheap quotes.
        </p>
        <p className="text-primary-foreground/85 max-w-2xl">
          You get a fixed written quote before any work starts. Always.
        </p>
      </div>
    </section>

    {/* CALL-OUT TIERS */}
    <section className="section">
      <div className="container-prose">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="eyebrow">Step 1 — the call-out</p>
          <h2 className="mb-3">Our call-out fees</h2>
          <p className="text-muted-foreground">This is what gets a licensed plumber to your door, on time, with a fully-stocked van. The $55 weekday call-out is credited toward the job if you go ahead.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {TIERS.map((t) => (
            <div key={t.name} className={`bg-card rounded-2xl p-7 border ${t.featured ? "border-accent shadow-[var(--shadow-elevated)] ring-1 ring-accent" : "border-border shadow-[var(--shadow-card)]"}`}>
              {t.featured && <p className="eyebrow !mb-2">Most common</p>}
              <h3 className="mb-1">{t.name}</h3>
              <p className="text-3xl font-bold text-accent mb-1">{t.price}</p>
              <p className="text-xs text-muted-foreground mb-3">{t.when}</p>
              <p className="text-sm text-muted-foreground mb-5">{t.blurb}</p>
              <ul className="space-y-2 mb-6">
                {t.items.map((i) => (
                  <li key={i} className="flex gap-2 text-sm"><Check className="h-4 w-4 text-success flex-shrink-0 mt-0.5" />{i}</li>
                ))}
              </ul>
              <Button asChild className="w-full bg-accent hover:bg-accent/90"><Link to="/estimate">60-sec instant estimate</Link></Button>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* CALL-OUT FEE FAQ — dedicated block clarifying weekday vs after-hours/emergency */}
    <section className="section bg-secondary/40">
      <div className="container-prose max-w-3xl">
        <div className="text-center mb-10">
          <p className="eyebrow">Call-out fee FAQ</p>
          <h2 className="mb-3">$55 weekdays · $185 weekends · $275 after-hours</h2>
          <p className="text-muted-foreground">
            Three simple rates, depending on when you need us — and no separate 'emergency' markup. Here's exactly how it works, with no fine print.
          </p>
        </div>
        <Faq items={CALLOUT_FAQS} />
        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          <Button asChild size="lg" className="bg-accent hover:bg-accent/90">
            <a href={`tel:${SITE.phone.replace(/\s/g,"")}`}><Phone className="mr-2 h-4 w-4" />Call {SITE.phoneDisplay}</a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link to="/estimate">Book a $55 weekday call-out</Link>
          </Button>
        </div>
      </div>
    </section>

    {/* COMMON JOBS */}
    <section className="bg-secondary section">
      <div className="container-prose">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="eyebrow">Step 2 — estimate ranges for common jobs</p>
          <h2 className="mb-3">Estimate prices for common jobs</h2>
          <p className="text-muted-foreground">
            All figures below are <strong>estimate ranges</strong> based on the average Victorian /
            Melbourne plumbing market (verified April 2026). Your actual price is always confirmed in
            a fixed written quote on site, before any work starts.
          </p>
        </div>
        <div className="bg-card rounded-xl border border-border overflow-hidden max-w-3xl mx-auto">
          {COMMON.map((c, i) => (
            <div key={c.job} className={`flex items-start justify-between gap-4 p-4 ${i % 2 ? "bg-secondary/40" : ""}`}>
              <div>
                <div className="font-medium text-primary">{c.job}</div>
                <div className="text-xs text-muted-foreground mt-0.5">{c.note}</div>
              </div>
              <span className="text-accent font-semibold whitespace-nowrap pt-0.5">{c.price}</span>
            </div>
          ))}
        </div>
        <p className="text-center text-xs text-muted-foreground mt-4 max-w-3xl mx-auto px-4">
          <strong>Estimates only.</strong> Ranges reflect the Victorian residential plumbing market average (Apr 2026)
          and include GST, standard labour and parts. Final pricing depends on access, parts brand, compliance
          requirements and what's behind the wall — confirmed in a fixed written quote on site.
        </p>
        <p className="text-center text-sm text-muted-foreground mt-4">
          Need something specific? <Link to="/estimate" className="text-accent hover:underline">Get a 60-second instant estimate</Link> or call <a className="text-accent hover:underline" href={`tel:${SITE.phone.replace(/\s/g,"")}`}>{SITE.phoneDisplay}</a>.
        </p>
      </div>
    </section>

    {/* WHY PRICES VARY */}
    <section className="section">
      <div className="container-prose">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="eyebrow">The honest bit</p>
          <h2 className="mb-3">Why two quotes for "the same job" can be $400 apart</h2>
          <p className="text-muted-foreground">Four things move the price. Knowing them lets you compare quotes properly.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {PRICE_DRIVERS.map((b) => (
            <div key={b.t} className="p-6 bg-card border border-border rounded-xl">
              <div className="flex items-start gap-3">
                <div className="h-9 w-9 rounded-lg bg-accent/10 text-accent flex items-center justify-center flex-shrink-0">
                  <HelpCircle className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg mb-1">{b.t}</h3>
                  <p className="text-sm text-muted-foreground">{b.d}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* WHAT CHANGES AN ESTIMATE — deep-dive FAQ on the four cost drivers + how on-site quotes are confirmed */}
    <section className="section bg-secondary/40">
      <div className="container-prose max-w-3xl">
        <div className="text-center mb-10">
          <p className="eyebrow">From estimate to fixed quote</p>
          <h2 className="mb-3">What changes an estimate — and how we lock the price on site</h2>
          <p className="text-muted-foreground">
            The figures above are <strong>Victorian market estimates</strong>. Here's exactly what
            moves the number up or down once we're on site, and the 4-step process we use to confirm
            your fixed price <em>before</em> any work starts.
          </p>
        </div>
        <Faq items={ESTIMATE_FAQS} />
        <div className="mt-8 p-5 bg-card border border-border rounded-xl flex items-start gap-3">
          <ShieldCheck className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
          <p className="text-sm text-muted-foreground">
            <strong className="text-primary">Our promise:</strong> the number on your written quote is the maximum.
            If the job runs smaller, the invoice runs smaller. If we find something behind the wall, we stop and
            re-quote in writing — you decide before any extra work or extra cost happens.
          </p>
        </div>

        {/* Job readiness checklist download */}
        <div className="mt-8 p-6 md:p-7 bg-gradient-to-br from-primary to-primary/90 text-primary-foreground rounded-xl">
          <div className="flex flex-col md:flex-row md:items-center gap-5">
            <div className="flex-shrink-0 h-14 w-14 rounded-lg bg-accent/20 flex items-center justify-center">
              <ClipboardCheck className="h-7 w-7 text-accent" />
            </div>
            <div className="flex-1">
              <p className="eyebrow text-accent mb-1">Free download</p>
              <h3 className="text-xl md:text-2xl font-bold mb-2">Job readiness checklist (PDF)</h3>
              <p className="text-primary-foreground/85 text-sm md:text-base">
                Five minutes of prep keeps your call-out short and your quote accurate. Covers access points, appliance
                details, photos to take, and parking/gate access — everything we need to quote and finish in one visit.
              </p>
            </div>
            <div className="flex-shrink-0 flex flex-col sm:flex-row md:flex-col gap-2">
              <a
                href="/jo-plumbing-job-readiness-checklist.pdf"
                download
                className="inline-flex items-center justify-center gap-2 bg-accent text-accent-foreground hover:bg-accent/90 font-semibold rounded-md h-11 px-5 transition-colors"
              >
                <Download className="h-4 w-4" />
                Download PDF
              </a>
              <a
                href="/jo-plumbing-job-readiness-checklist.pdf"
                target="_blank"
                rel="noopener"
                className="inline-flex items-center justify-center gap-2 border border-primary-foreground/30 hover:bg-primary-foreground/10 font-medium rounded-md h-11 px-5 transition-colors text-sm"
              >
                <FileText className="h-4 w-4" />
                Preview
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* RED FLAGS — the part competitors won't write */}
    <section className="bg-secondary section">
      <div className="container-prose">
        <div className="grid md:grid-cols-2 gap-10 items-start">
          <div>
            <p className="eyebrow text-destructive">Buyer beware</p>
            <h2 className="mb-3">6 red flags in a "cheap" plumbing quote</h2>
            <p className="text-muted-foreground mb-4">
              We'd rather you hire a competitor who's honest than get burnt by someone who's cheap. Here's what to watch for — even if you don't end up calling us.
            </p>
            <p className="text-sm text-muted-foreground">
              The cheapest quote is often the most expensive one. Unlicensed work voids your home insurance, and a botched gas job can be fatal — not an exaggeration.
            </p>
          </div>
          <ul className="space-y-3">
            {RED_FLAGS.map((r) => (
              <li key={r} className="flex gap-3 p-4 bg-card rounded-lg border border-border">
                <X className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
                <span className="text-sm text-primary">{r}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>

    {/* OUR PROMISE */}
    <section className="section">
      <div className="container-prose">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="eyebrow">Our pricing promise</p>
          <h2 className="mb-3">What you'll never get from us</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { t: "Fixed written quotes", d: "Signed before any tools come out. The number we quote is the number on the invoice — full stop." },
            { t: "Call-out credited", d: "If you go ahead, the $55 weekday call-out fee is deducted from the job total. You're not paying twice." },
            { t: "No surprise extras", d: "If we find something behind the wall, we stop, show you photos, and re-quote. You decide before we continue." },
          ].map((b) => (
            <div key={b.t} className="p-6 bg-card border border-border rounded-xl">
              <ShieldCheck className="h-8 w-8 text-success mb-3" />
              <h3 className="text-lg mb-2">{b.t}</h3>
              <p className="text-sm text-muted-foreground">{b.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* FAQ */}
    <section className="bg-secondary section">
      <div className="container-prose max-w-3xl">
        <div className="text-center mb-10">
          <p className="eyebrow">Real questions, real answers</p>
          <h2 className="mb-3">Pricing FAQ</h2>
          <p className="text-muted-foreground">The questions customers actually ask us — answered without the spin.</p>
        </div>
        <Faq items={FAQS} />
      </div>
    </section>

    <CtaBand title="Ready for a fixed-price quote?" />
  </>
);

export default Pricing;
