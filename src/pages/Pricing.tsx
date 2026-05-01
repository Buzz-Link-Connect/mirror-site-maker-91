import { Link } from "react-router-dom";
import { Check, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Seo } from "@/components/Seo";
import { CtaBand } from "@/components/CtaBand";
import { SITE } from "@/lib/site";

const TIERS = [
  {
    name: "Standard call-out",
    price: "From $99",
    blurb: "Mon–Fri business hours. Includes diagnosis, written quote and fix-on-the-spot where possible.",
    items: ["Licensed plumber on site", "Upfront fixed quote before work starts", "Workmanship guaranteed", "No surprise fees"],
  },
  {
    name: "After-hours / Weekend",
    price: "From $149",
    blurb: "Evenings, weekends and public holidays. Same fair pricing, just outside standard hours.",
    items: ["Available evenings & weekends", "Fast response across south-east Melbourne", "Fixed-price quote on arrival", "All major repairs covered"],
    featured: true,
  },
  {
    name: "Emergency 24/7",
    price: "From $199",
    blurb: "Burst pipes, gas leaks, no hot water, flooding — we respond around the clock.",
    items: ["Available 24/7/365", "Priority dispatch", "On-the-spot temporary fixes if needed", "No inflated 'emergency' surcharges"],
  },
];

const COMMON = [
  { job: "Tap washer replacement", price: "$120 – $180" },
  { job: "Toilet cistern repair", price: "$180 – $320" },
  { job: "Blocked drain (basic)", price: "$220 – $440" },
  { job: "Drain jetting + CCTV", price: "$440 – $880" },
  { job: "Hot water service repair", price: "$180 – $550" },
  { job: "Hot water unit replacement", price: "$1,800 – $3,800" },
  { job: "Gas appliance connection", price: "$220 – $480" },
  { job: "Dishwasher install", price: "$220 – $380" },
  { job: "Leak detection (non-invasive)", price: "$330 – $660" },
  { job: "Toilet suite replacement", price: "$650 – $1,200" },
];

const Pricing = () => (
  <>
    <Seo
      title="Plumbing Pricing Guide Melbourne | Upfront Fixed Quotes | JO Plumbing"
      description="Transparent, upfront plumbing prices across Melbourne. See indicative call-out fees and common job prices — no surprises, fixed quotes before work starts."
      path="/pricing"
    />

    <section className="bg-[image:var(--gradient-hero)] text-primary-foreground">
      <div className="container-prose py-20 md:py-28">
        <p className="eyebrow text-accent">Pricing</p>
        <h1 className="text-primary-foreground max-w-3xl mb-4">Honest, upfront plumbing pricing</h1>
        <p className="text-lg text-primary-foreground/85 max-w-2xl">
          You get a fixed-price quote before any work starts — never a nasty surprise on the invoice. Here's what most jobs in Melbourne look like.
        </p>
      </div>
    </section>

    <section className="section">
      <div className="container-prose">
        <div className="grid md:grid-cols-3 gap-6">
          {TIERS.map((t) => (
            <div key={t.name} className={`bg-card rounded-2xl p-7 border ${t.featured ? "border-accent shadow-[var(--shadow-elevated)] ring-1 ring-accent" : "border-border shadow-[var(--shadow-card)]"}`}>
              {t.featured && <p className="eyebrow !mb-2">Most common</p>}
              <h3 className="mb-1">{t.name}</h3>
              <p className="text-3xl font-bold text-accent mb-3">{t.price}</p>
              <p className="text-sm text-muted-foreground mb-5">{t.blurb}</p>
              <ul className="space-y-2 mb-6">
                {t.items.map((i) => (
                  <li key={i} className="flex gap-2 text-sm"><Check className="h-4 w-4 text-success flex-shrink-0 mt-0.5" />{i}</li>
                ))}
              </ul>
              <Button asChild className="w-full bg-accent hover:bg-accent/90"><Link to="/estimate">Get my quote</Link></Button>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="bg-secondary section">
      <div className="container-prose">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="eyebrow">Common jobs</p>
          <h2 className="mb-3">Indicative pricing</h2>
          <p className="text-muted-foreground">These are typical price ranges. Your written quote is always fixed before work starts.</p>
        </div>
        <div className="bg-card rounded-xl border border-border overflow-hidden max-w-3xl mx-auto">
          {COMMON.map((c, i) => (
            <div key={c.job} className={`flex items-center justify-between gap-4 p-4 ${i % 2 ? "bg-secondary/40" : ""}`}>
              <span className="font-medium text-primary">{c.job}</span>
              <span className="text-accent font-semibold whitespace-nowrap">{c.price}</span>
            </div>
          ))}
        </div>
        <p className="text-center text-sm text-muted-foreground mt-6">Need something specific? <Link to="/estimate" className="text-accent hover:underline">Get an instant estimate</Link> or call <a className="text-accent hover:underline" href={`tel:${SITE.phone.replace(/\s/g,"")}`}>{SITE.phone}</a>.</p>
      </div>
    </section>

    <section className="section">
      <div className="container-prose grid md:grid-cols-3 gap-6 text-center">
        {[
          { t: "Fixed quotes", d: "Written before any work starts. The number we say is the number you pay." },
          { t: "No call-out hidden fees", d: "Call-out fee credited toward the job when you go ahead." },
          { t: "Payment plans", d: "Larger jobs can be split over several payments — ask us." },
        ].map((b) => (
          <div key={b.t} className="p-6 bg-card border border-border rounded-xl">
            <h3 className="text-lg mb-2">{b.t}</h3>
            <p className="text-sm text-muted-foreground">{b.d}</p>
          </div>
        ))}
      </div>
    </section>

    <CtaBand title="Ready for a fixed-price quote?" />
  </>
);

export default Pricing;
