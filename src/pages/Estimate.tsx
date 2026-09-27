import { Seo } from "@/components/Seo";
import { EstimateFunnel } from "@/components/EstimateFunnel";
import { Link } from "@/lib/router-compat";
import { SITE } from "@/lib/site";

const Estimate = () => {
  return (
    <>
      <Seo
        title="Instant Plumbing Estimate Melbourne | J.O. Plumbing"
        description="Get a fast, no-obligation plumbing estimate online. Tell us your problem, property type and urgency — we'll get back to you in minutes."
        path="/estimate"
      />
      <section className="section">
        <div className="container-prose max-w-2xl">
          <div className="text-center mb-8">
            <p className="eyebrow">60-sec instant estimate</p>
            <h1 className="mb-3">Get your plumbing estimate</h1>
            <p className="text-muted-foreground">Takes 30 seconds. No obligation.</p>
          </div>
          <EstimateFunnel variant="page" />
        </div>
      </section>
      <section className="section bg-secondary">
        <div className="container-prose max-w-3xl space-y-8">
          <div>
            <h2 className="mb-3">How the 60-second estimate works</h2>
            <p className="text-muted-foreground">
              Pick the problem you've got — blocked drain, burst pipe, hidden leak, gas, leaking tap or toilet, and so on. Answer a couple of quick questions about it, then tell us your property type and how urgent it is. You'll see a price range straight away. Leave your details and we'll get back to you fast to confirm a time, and you can download a copy of your estimate as a PDF.
            </p>
          </div>
          <div>
            <h2 className="mb-3">Where the ranges come from</h2>
            <p className="text-muted-foreground">
              The ranges are based on VIC market averages for common plumbing jobs, adjusted for the kind of property and how quickly you need us. They're a genuine guide, not a bait price — but no one can quote a job properly without seeing it. See our <Link to="/pricing" className="text-accent font-medium">pricing page</Link> for typical job ranges.
            </p>
          </div>
          <div>
            <h2 className="mb-3">Your fixed price is confirmed on site</h2>
            <p className="text-muted-foreground">
              When we arrive, we take a proper look and give you a fixed price in writing before we touch a thing. You read it and decide. If something genuinely changes once we start, we stop, show you, and only continue once you've agreed to a new written price. No silent extras.
            </p>
          </div>
          <div>
            <h2 className="mb-3">Why we ask about property and urgency</h2>
            <p className="text-muted-foreground">
              A blocked drain in a single-storey house is a different job to the same problem in an apartment block with a shared sewer stack, so property type changes the range. Urgency matters because weekend and after-hours call-outs cost more than a weekday visit. If it can safely wait until a weekday, we'll tell you — it'll save you money. If it can't, we answer 24/7.
            </p>
          </div>
          <div>
            <h2 className="mb-3">Call-out fees</h2>
            <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
              <li>{SITE.callOutWeekdayDisplay} weekdays (Mon–Fri 7am–5pm) — comes off the invoice if you go ahead</li>
              <li>{SITE.callOutWeekendDisplay} weekends (Sat & Sun 7am–5pm)</li>
              <li>{SITE.callOutAfterHoursDisplay} after-hours and public holidays</li>
            </ul>
            <p className="text-muted-foreground mt-3">
              If you decide not to go ahead after seeing the quote, you only pay the call-out. In a hurry? Call {SITE.phoneDisplay} — we answer 24/7 across 42 suburbs in {"Melbourne's"} east.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default Estimate;
