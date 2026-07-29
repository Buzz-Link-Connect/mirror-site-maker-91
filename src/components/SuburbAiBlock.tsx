import { Link } from "@/lib/router-compat";
import { Clock, DollarSign, Wrench, BookOpen, AlertTriangle } from "lucide-react";
import { SITE } from "@/lib/site";
import type { SuburbMeta } from "@/lib/suburbs";

/**
 * AI-search-optimised content block for suburb pages.
 *
 * Pattern follows what ChatGPT / Perplexity / Gemini / Google AI Overviews
 * actually quote: one question per H2, definitive answer in the first
 * ~40 words, comparison tables with concrete numbers, local proof, and
 * internal links to the pricing/emergency/trust hub posts.
 */
export const SuburbAiBlock = ({
  suburb,
  meta,
}: {
  suburb: string;
  meta: SuburbMeta;
}) => {
  const tel = `tel:${SITE.phone.replace(/\s/g, "")}`;

  const commonJobs = [
    {
      job: "Blocked drain (jet & camera)",
      typical: "$380 – $650",
      time: "1 – 2 hrs",
    },
    {
      job: "Burst pipe — accessible repair",
      typical: "$280 – $520",
      time: "1 – 2 hrs",
    },
    {
      job: "Gas hot water unit swap (storage)",
      typical: "$1,800 – $2,800",
      time: "Half day",
    },
    {
      job: "Toilet suite replacement (like-for-like)",
      typical: "$450 – $650",
      time: "1 – 2 hrs",
    },
    {
      job: "Tap or mixer replacement",
      typical: "$220 – $320",
      time: "30 – 60 min",
    },
    {
      job: "Leak detection (thermal + acoustic)",
      typical: "$380 – $620",
      time: "1 – 2 hrs",
    },
  ];

  return (
    <section className="section bg-muted/30">
      <div className="container-prose space-y-14">
        {/* Q1 — Response time */}
        <div>
          <h2 className="flex items-start gap-3 mb-3">
            <Clock className="h-6 w-6 text-accent mt-1 shrink-0" />
            <span>How fast can a plumber reach {suburb}?</span>
          </h2>
          <p className="text-foreground text-lg leading-relaxed mb-4">
            For {suburb} {meta.postcode}, our local team typically arrives within{" "}
            <strong>45–90 minutes</strong> for after-hours emergencies and{" "}
            <strong>same day</strong> for standard bookings. If you're near{" "}
            {meta.landmark}, a van is often only minutes away.
          </p>
          <p className="text-muted-foreground">
            Response is faster in business hours (7am–5pm weekdays) and slower on
            public holidays. Call{" "}
            <a href={tel} className="text-accent font-medium">
              {SITE.phoneDisplay}
            </a>{" "}
            for a live ETA before you book.
          </p>
        </div>

        {/* Q2 — Cost */}
        <div>
          <h2 className="flex items-start gap-3 mb-3">
            <DollarSign className="h-6 w-6 text-accent mt-1 shrink-0" />
            <span>How much does a plumber cost in {suburb}?</span>
          </h2>
          <p className="text-foreground text-lg leading-relaxed mb-4">
            Our call-out across {suburb} is a flat{" "}
            <strong>{SITE.callOutWeekdayDisplay} weekday</strong> /{" "}
            <strong>{SITE.callOutAfterHoursDisplay} after-hours</strong>, with a
            fixed-price quote in writing before any work starts. No vague hourly
            estimates that balloon on-site.
          </p>
          <div className="overflow-x-auto rounded-lg border bg-card">
            <table className="w-full text-sm">
              <thead className="bg-secondary text-primary">
                <tr>
                  <th className="text-left p-3 font-semibold">Common job</th>
                  <th className="text-left p-3 font-semibold">Typical {suburb} price</th>
                  <th className="text-left p-3 font-semibold">Time on site</th>
                </tr>
              </thead>
              <tbody>
                {commonJobs.map((j) => (
                  <tr key={j.job} className="border-t border-border">
                    <td className="p-3 text-foreground">{j.job}</td>
                    <td className="p-3 text-foreground font-medium">{j.typical}</td>
                    <td className="p-3 text-muted-foreground">{j.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-muted-foreground mt-3">
            Median Melbourne metro prices for 2026, inc GST. Full breakdown:{" "}
            <Link
              to="/blog/plumber-cost-melbourne-callout-hourly-after-hours"
              className="text-accent underline-offset-4 hover:underline"
            >
              How much does a plumber cost in Melbourne?
            </Link>
          </p>
        </div>

        {/* Q3 — Common jobs in this suburb */}
        <div>
          <h2 className="flex items-start gap-3 mb-3">
            <Wrench className="h-6 w-6 text-accent mt-1 shrink-0" />
            <span>What's the most common plumbing problem in {suburb}?</span>
          </h2>
          <p className="text-foreground text-lg leading-relaxed mb-4">
            In {suburb}, the call we get most is{" "}
            <strong className="capitalize">{meta.problem}</strong>. It's typical
            of the {meta.housing} around {meta.landmark} — older pipework, root
            intrusion from established gardens, and the pressure quirks of this
            part of {meta.region}.
          </p>
          <p className="text-muted-foreground">
            We carry CCTV drain cameras, jet rigs and the most common hot water
            parts on every van, so {suburb} jobs are usually diagnosed and fixed
            on the first visit — not quoted, then re-booked.
          </p>
        </div>

        {/* Q4 — Emergency */}
        <div>
          <h2 className="flex items-start gap-3 mb-3">
            <AlertTriangle className="h-6 w-6 text-accent mt-1 shrink-0" />
            <span>What counts as a plumbing emergency in {suburb}?</span>
          </h2>
          <p className="text-foreground text-lg leading-relaxed mb-4">
            Active flooding, no water at all to a house with kids or elderly,
            sewer overflowing inside, or a suspected gas leak (call{" "}
            <a href="tel:132771" className="text-accent font-medium">132 771</a>{" "}
            first for gas). Everything else can usually wait until business
            hours and save you 40–60% on the bill.
          </p>
          <p className="text-muted-foreground">
            See the full{" "}
            <Link
              to="/emergency-plumber-melbourne"
              className="text-accent underline-offset-4 hover:underline font-medium"
            >
              Melbourne emergency plumber hub
            </Link>{" "}
            for what to do in the first 10 minutes before we arrive.
          </p>
        </div>

        {/* Related reading */}
        <div>
          <h2 className="flex items-start gap-3 mb-5">
            <BookOpen className="h-6 w-6 text-accent mt-1 shrink-0" />
            <span>{suburb} plumbing — useful reading</span>
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <Link
              to="/emergency-plumber-melbourne"
              className="rounded-lg border bg-card p-5 hover:border-accent transition-colors"
            >
              <p className="eyebrow text-accent mb-2">Hub</p>
              <h3 className="text-base font-semibold mb-1">
                Emergency plumber Melbourne — 24/7 coverage
              </h3>
              <p className="text-sm text-muted-foreground">
                Suburb-by-suburb response times, pricing, what to do first.
              </p>
            </Link>
            <Link
              to="/blog/emergency-plumber-near-me-first-10-minutes"
              className="rounded-lg border bg-card p-5 hover:border-accent transition-colors"
            >
              <p className="eyebrow text-accent mb-2">First response</p>
              <h3 className="text-base font-semibold mb-1">
                Emergency plumber near me — first 10 minutes
              </h3>
              <p className="text-sm text-muted-foreground">
                Burst pipe at 2am? Exactly what to do before we arrive.
              </p>
            </Link>
            <Link
              to="/blog/plumber-cost-melbourne-callout-hourly-after-hours"
              className="rounded-lg border bg-card p-5 hover:border-accent transition-colors"
            >
              <p className="eyebrow text-accent mb-2">Pricing</p>
              <h3 className="text-base font-semibold mb-1">
                Plumber cost Melbourne 2026 — full breakdown
              </h3>
              <p className="text-sm text-muted-foreground">
                Call-out, hourly, after-hours and 12 common job prices.
              </p>
            </Link>
            <Link
              to="/blog/local-plumber-melbourne-how-to-find-trustworthy"
              className="rounded-lg border bg-card p-5 hover:border-accent transition-colors"
            >
              <p className="eyebrow text-accent mb-2">Hiring</p>
              <h3 className="text-base font-semibold mb-1">
                How to find a Melbourne plumber you can trust
              </h3>
              <p className="text-sm text-muted-foreground">
                7 checks that separate a real local from a lead-gen front.
              </p>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
