import { Link } from "react-router-dom";
import { Phone, MessageSquare, Shield, Clock, Star, Wrench, Check, Download, ArrowRight, Calendar, AlertTriangle, HandHeart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Seo } from "@/components/Seo";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { ProblemSelector } from "@/components/ProblemSelector";
import { ReviewsStrip } from "@/components/Reviews";
import { SITE, SERVICES } from "@/lib/site";
import { faqSchema, localBusinessSchema } from "@/lib/seo";
import { POSTS } from "./Blog";
import hero from "@/assets/hero-plumber.jpg";

const FAQS = [
  {
    q: "Why do some plumbers seem cheaper than you?",
    a: "Because the number on the ad isn't the number on the invoice. A $0 or $49 call-out usually means the markup gets buried in 'parts', 'labour hours' or 'extras' once they're already in your house and you're not going to send them away. We quote the whole job in writing up front. If our number's higher than someone else's, ask them to put theirs in writing too — then compare. That's the only fair fight.",
  },
  {
    q: "Can the price actually change after you start?",
    a: "Only if something genuinely changes — and only after we've stopped, shown you, and you've said yes to a new fixed price. Example: we open a wall to fix one leaking joint and find the copper behind it is corroded through. We don't just keep going and add it to the bill. We pause, show you the pipe, give you a written variation, and you decide. If you say no, we put it back together and you only pay for what was originally quoted. No silent extras. Ever.",
  },
  {
    q: "What's the worst-case scenario with a blocked drain?",
    a: "Honestly? Tree roots through a collapsed clay pipe under a concrete driveway. That can mean camera inspection, hydro-jetting, then either pipe relining ($2.5k–$6k) or excavation and replacement (more again). The good news: 8 out of 10 blockages we see are nothing like that — they're hair, wipes, fat or roots in an accessible section, cleared in under an hour for $250–$420. We run a camera on anything that looks suspicious and show you the footage on the screen before we recommend a thing.",
  },
  {
    q: "Do I always need a plumber, or can I fix it myself?",
    a: "Plenty of stuff you can sort yourself — a running toilet flapper, a slow sink full of hair, a tap aerator clogged with sediment. We'd genuinely rather you tried that first than pay us $200 to do it. Where you need a licensed plumber: anything gas, anything hot water, anything behind a wall or under a slab, and anything you need a compliance certificate for (insurance won't cover unlicensed work if it floods later). If you're not sure, ring us — we'll tell you over the phone, free.",
  },
  {
    q: "What happens if you find a bigger problem than expected?",
    a: "We stop work and have a conversation. We show you what we've found — usually with the camera, or by literally pointing at it — explain your options (fix now, fix later, replace, leave it), and give you a written price for each. You're never locked in. If the bigger problem can wait safely, we'll tell you. If it can't, we'll tell you that too. Your call, every time.",
  },
  {
    q: "How quickly can you actually get here?",
    a: "Genuine emergencies in Melbourne's eastern suburbs — burst pipe, no water, sewage backing up — usually within the hour. Standard jobs are same-day or first thing next morning. If we're slammed and can't get to you fast enough, we'll say so straight up so you can ring someone else, instead of having you wait around all day.",
  },
  {
    q: "Do you charge a call-out fee?",
    a: "Yes — $55 weekdays, $165 after-hours, weekends and public holidays. It covers fuel, the van, and our plumber's time getting to you. If you go ahead with the job, that fee comes off the invoice. If you decide not to proceed after seeing the quote, you only pay the call-out and we leave. No pressure, no hard sell.",
  },
  {
    q: "Are you licensed and insured?",
    a: "Every plumber and gas fitter on the team is licensed by the Victorian Building Authority. Full public liability insurance. Every gas and hot water job comes with the compliance certificate it's legally meant to have. Ask to see the licence card on site — we'll show you, no awkwardness.",
  },
  {
    q: "Do you do payment plans?",
    a: "On bigger jobs (relining, hot water replacement, full gas installs), yes — we can split it across a few payments. Just ask when you're looking at the quote, before the work starts.",
  },
];

const Home = () => (
  <>
    <Seo
      title="Plumber Melbourne Eastern Suburbs | Honest Pricing | J.O. Plumbing"
      description="Straight-talking Melbourne plumbers. Fixed prices in writing before we start, same-day service, 24/7 emergencies. Blocked drains, burst pipes, gas, hot water across the eastern suburbs."
      path="/"
      jsonLd={{ "@context": "https://schema.org", "@graph": [localBusinessSchema, faqSchema(FAQS)] }}
    />

    {/* HERO */}
    <section className="relative overflow-hidden flex items-center">
      <img src={hero} alt="J.O. Plumbing Australia team standing in front of branded work van in Melbourne" width={1920} height={1440} className="absolute inset-0 w-full h-full object-cover object-[60%_30%] md:object-[55%_35%]" />
      <div className="absolute inset-0 bg-[image:var(--gradient-overlay)]" />
      <div className="container-prose relative py-12 md:py-20 text-primary-foreground w-full">
        <div className="grid lg:grid-cols-[1.15fr_1fr] gap-10 lg:gap-14 items-center">
          {/* LEFT — message + CTAs */}
          <div>
            <p className="eyebrow text-accent">Melbourne's eastern suburbs · 24/7 emergency</p>
            <h1 className="text-primary-foreground mb-4">
              Burst pipe at 11pm? Hot water gone cold before work? Breathe — a local plumber's already on the way.
            </h1>
            <p className="text-base md:text-lg text-primary-foreground/90 mb-3">
              Upfront pricing in writing <em>before</em> we touch a thing. Same-day service. No "while we're here" extras, no after-hours bill shock.
            </p>
            <p className="text-sm text-primary-foreground/80 mb-7">
              You'll know what it costs and what we're doing before any spanner comes out. No pressure, no sales script — just a real plumber telling you straight.
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap gap-4">
              {/* PRIMARY CTA */}
              <div className="flex flex-col">
                <Button asChild size="lg" className="bg-accent hover:bg-accent/90 shadow-[var(--shadow-cta)] text-base h-14 px-7">
                  <a href={`tel:${SITE.phone.replace(/\s/g,"")}`}><Phone className="mr-2 h-5 w-5" />Call Now — 24/7 Plumbing Help</a>
                </Button>
                <p className="text-xs text-primary-foreground/80 mt-2 sm:text-center">
                  Speak directly with a plumber · No call centres
                </p>
              </div>
              {/* SECONDARY CTA */}
              <div className="flex flex-col">
                <Button asChild size="lg" variant="outline" className="bg-transparent border-primary-foreground/50 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground h-14 px-7">
                  <Link to="/estimate"><MessageSquare className="mr-2 h-5 w-5" />Get a Quick Estimate</Link>
                </Button>
                <p className="text-xs text-primary-foreground/80 mt-2 sm:text-center">
                  Takes 30 seconds · No obligation · Just a rough guide
                </p>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl">
              {[
                { icon: Star, label: "4.9★ from local homeowners" },
                { icon: Shield, label: "Licensed & insured" },
                { icon: Wrench, label: "1,000+ jobs completed" },
                { icon: Clock, label: "Often there within the hour" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2 text-sm text-primary-foreground/90">
                  <Icon className="h-5 w-5 text-accent flex-shrink-0" /> {label}
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — mini estimate tool (seamless handoff to /estimate) */}
          <div className="bg-card text-foreground rounded-2xl shadow-[var(--shadow-elevated)] border border-border overflow-hidden">
            <div className="bg-secondary px-6 py-4 border-b border-border">
              <p className="text-sm font-semibold text-accent">Want an idea of cost before you call?</p>
              <p className="text-xs text-muted-foreground mt-1">Three quick questions. We'll pick up where you leave off.</p>
            </div>
            <form
              className="p-6 space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                const data = new FormData(e.currentTarget);
                const params = new URLSearchParams();
                data.forEach((v, k) => { if (v) params.set(k, String(v)); });
                window.location.href = `/estimate?${params.toString()}`;
              }}
            >
              <div>
                <label htmlFor="service" className="block text-sm font-medium mb-1.5">What's the problem?</label>
                <select id="service" name="service" required defaultValue="" className="w-full h-11 rounded-md border border-input bg-background px-3 text-sm">
                  <option value="" disabled>Select a problem…</option>
                  <option value="Blocked drain">Blocked drain or toilet</option>
                  <option value="Burst pipe">Burst pipe</option>
                  <option value="Leak detection">Hidden water leak</option>
                  <option value="Leaking tap/toilet">Leaking tap or toilet</option>
                  <option value="Gas repair">Gas repair / leak</option>
                  <option value="Gas installation">Gas installation</option>
                  <option value="CCTV inspection">CCTV camera inspection</option>
                  <option value="Drain relining">Drain relining</option>
                  <option value="Other">Something else</option>
                </select>
              </div>
              <div>
                <label htmlFor="urgency" className="block text-sm font-medium mb-1.5">How urgent?</label>
                <select id="urgency" name="urgency" required defaultValue="" className="w-full h-11 rounded-md border border-input bg-background px-3 text-sm">
                  <option value="" disabled>Select urgency…</option>
                  <option value="emergency">Emergency — now</option>
                  <option value="today">Today / same-day</option>
                  <option value="week">This week</option>
                  <option value="quote">Just a quote</option>
                </select>
              </div>
              <div>
                <label htmlFor="suburb" className="block text-sm font-medium mb-1.5">Suburb or postcode</label>
                <input id="suburb" name="suburb" type="text" placeholder="e.g. Box Hill or 3128" required className="w-full h-11 rounded-md border border-input bg-background px-3 text-sm" />
              </div>
              <Button type="submit" size="lg" className="w-full bg-accent hover:bg-accent/90 h-12 text-base">
                See Rough Pricing <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
              <p className="text-xs text-muted-foreground text-center leading-relaxed">
                Just a rough guide — we always confirm a fixed price in writing before any work starts.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>

    {/* REVIEWS STRIP */}
    <ReviewsStrip />

    {/* PRICING — radical transparency */}
    <section className="section">
      <div className="container-prose max-w-4xl">
        <div className="mb-10">
          <p className="eyebrow">Pricing, the honest version</p>
          <h2 className="mb-4">Fixed price in writing — before we touch a thing</h2>
          <p className="text-muted-foreground text-lg">
            Here's how it works at our place: we turn up, take a proper look, then hand you a written fixed-price quote. You read it. You decide. Nothing happens until you say go. If you don't want to proceed, you only pay the call-out and we leave — no pressure, no hard sell.
          </p>
        </div>

        <div className="bg-secondary border-l-4 border-accent rounded-r-xl p-6 mb-10">
          <p className="font-semibold mb-2">Our promise to you:</p>
          <ul className="space-y-2 text-muted-foreground">
            <li>✓ Written fixed price <strong>before</strong> any work begins</li>
            <li>✓ You approve the quote — nothing starts until you do</li>
            <li>✓ No hidden fees, no "emergency surcharge" tricks, no surprise line items</li>
            <li>✓ Call-out fee credited back to the invoice when you go ahead</li>
          </ul>
        </div>

        <div className="mb-10">
          <h3 className="mb-3">Here's when plumbing jobs can get more expensive</h3>
          <p className="text-muted-foreground mb-5">
            We'd rather tell you this up front than have you feel ambushed when the quote comes in. Real plumbing prices move around, and here's exactly why:
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              { t: "Hard-to-reach pipework", d: "Pipes behind tiles, under slabs, inside two-storey walls or up in roof cavities all take longer to access — and sometimes mean cutting and patching afterwards." },
              { t: "How bad the problem actually is", d: "A simple hair-clog blockage is one thing. Tree roots through a collapsed clay pipe is a completely different job — camera, hydro-jet, possibly relining." },
              { t: "After-hours and emergency call-outs", d: "11pm Saturday burst pipe costs more than 10am Tuesday. We're honest about it: weekend and after-hours rates are higher because we're paying our plumber to leave home." },
              { t: "Hidden damage we find on the job", d: "Sometimes we open a wall and find rotten pipework, a second leak, or DIY work that needs redoing. If that happens, we stop and re-quote — never silent extras." },
            ].map((it) => (
              <div key={it.t} className="bg-card border border-border rounded-xl p-5">
                <h4 className="font-semibold mb-2 flex items-start gap-2"><AlertTriangle className="h-4 w-4 text-accent flex-shrink-0 mt-1" /> {it.t}</h4>
                <p className="text-sm text-muted-foreground">{it.d}</p>
              </div>
            ))}
          </div>
          <p className="text-sm text-muted-foreground mt-5 italic">
            The rule: if anything changes mid-job, we stop, show you what we've found, and get your sign-off on a new fixed price. You stay in control of the bill from start to finish.
          </p>
        </div>

        <div>
          <h3 className="mb-3">Rough price ranges (so you're not guessing)</h3>
          <p className="text-muted-foreground mb-4">
            These are honest Victorian market averages — not a bait-and-switch low number. Your exact price gets locked in writing on site.
          </p>
          <div className="bg-card border border-border rounded-xl divide-y divide-border">
            {[
              ["Tap washer / mixer repair", "$130 – $250"],
              ["Toilet cistern repair", "$180 – $370"],
              ["Blocked drain (standard, accessible)", "$250 – $420"],
              ["Blocked drain with camera + jet", "$450 – $850"],
              ["Hot water service repair", "$180 – $550"],
              ["Burst pipe repair (accessible)", "$280 – $650"],
            ].map(([j, p]) => (
              <div key={j} className="flex justify-between items-center px-5 py-3">
                <span className="font-medium text-sm md:text-base">{j}</span>
                <span className="text-accent font-semibold whitespace-nowrap">{p}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>

    {/* SERVICES */}
    <section className="bg-secondary section">
      <div className="container-prose">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="eyebrow">What we fix</p>
          <h2 className="mb-4">The plumbing problems we sort every week</h2>
          <p className="text-muted-foreground text-lg">
            Real problems, real outcomes. Click through for honest pricing ranges and what to expect.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICES.map((s) => (
            <Link
              key={s.slug}
              to={`/services/${s.slug}`}
              className="group bg-card p-6 rounded-xl border border-border hover:border-accent shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elevated)] hover:-translate-y-0.5 transition-all"
            >
              <div className="h-11 w-11 rounded-lg bg-accent/10 text-accent flex items-center justify-center mb-4">
                <Wrench className="h-5 w-5" />
              </div>
              <h3 className="text-lg mb-2 group-hover:text-accent transition-colors">{s.title}</h3>
              <p className="text-muted-foreground text-sm mb-4">{s.short}</p>
              <span className="text-accent text-sm font-medium inline-flex items-center gap-1">See pricing & details <ArrowRight className="h-3 w-3" /></span>
            </Link>
          ))}
        </div>
      </div>
    </section>

    {/* PROBLEM SELECTOR */}
    <ProblemSelector />

    {/* WHEN YOU MIGHT NOT NEED A PLUMBER */}
    <section className="section">
      <div className="container-prose max-w-4xl">
        <div className="mb-10">
          <p className="eyebrow">Trust over upsell</p>
          <h2 className="mb-4">When you probably don't need to call us</h2>
          <p className="text-muted-foreground text-lg">
            We'd rather lose a $200 job than charge you for something you can fix in five minutes. Try these first — if it's still playing up, then give us a ring.
          </p>
        </div>

        <div className="space-y-4">
          {[
            {
              t: "A toilet that's running quietly after a flush",
              d: "Nine times out of ten it's the flapper or fill valve — a $15 part from Bunnings and a YouTube video. Only call a plumber if water is visibly leaking from the base or you've already replaced the parts.",
            },
            {
              t: "A slow-draining bathroom sink",
              d: "Try removing the pop-up plug and pulling out the hair trapped underneath. Then half a kettle of hot water (not boiling — it can crack porcelain). If that doesn't shift it, it's likely deeper in the line and worth a camera.",
            },
            {
              t: "Low water pressure at one tap only",
              d: "Unscrew the aerator on the end of the spout and clean out the sediment. If pressure's low everywhere in the house at the same time, that's when it's a real problem — call us.",
            },
          ].map((item) => (
            <div key={item.t} className="bg-card border border-border rounded-xl p-6 flex gap-4">
              <HandHeart className="h-6 w-6 text-accent flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="text-base mb-1">{item.t}</h3>
                <p className="text-muted-foreground text-sm">{item.d}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* PROCESS */}
    <section className="bg-secondary section">
      <div className="container-prose">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="eyebrow">How a job actually goes</p>
          <h2 className="mb-3">Call. Quote. Fix. Done.</h2>
          <p className="text-muted-foreground text-lg">No surprises at any step. Here's exactly what happens.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              n: "1",
              t: "You call (or get a 60-sec estimate)",
              d: "Tell us what's going on — even just over the phone we can usually narrow down what you're dealing with and ballpark a price. We'll book a window that suits, same-day if you need it.",
            },
            {
              n: "2",
              t: "We arrive, diagnose, quote in writing",
              d: "Our plumber turns up in a marked van, takes a proper look (camera if needed), and hands you a written fixed-price quote. If you don't want to proceed, you only pay the call-out. No pressure.",
            },
            {
              n: "3",
              t: "Job done, site clean, guaranteed",
              d: "We do the work, clean up properly (boots off, drop sheets down), and back it with a workmanship guarantee. You pay the quoted amount — not a dollar more.",
            },
          ].map((s) => (
            <div key={s.n} className="bg-card p-7 rounded-xl border border-border shadow-[var(--shadow-card)] relative">
              <div className="absolute -top-4 left-7 h-10 w-10 rounded-full bg-accent text-accent-foreground flex items-center justify-center font-bold shadow-[var(--shadow-cta)]">{s.n}</div>
              <h3 className="text-xl mt-3 mb-2">{s.t}</h3>
              <p className="text-muted-foreground">{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* WHY US + STATS + STORY */}
    <section className="section">
      <div className="container-prose grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <p className="eyebrow">Why locals stick with us</p>
          <h2 className="mb-6">Built on word-of-mouth, not Google ads</h2>
          <ul className="space-y-4 mb-8">
            {[
              "Fully licensed Victorian plumbers and gas fitters",
              "Written, fixed price before we start — every single job",
              "Same-day service and genuine 24/7 emergency response",
              "Workmanship guarantee in writing on every invoice",
              "A local crew who knows the quirks of eastern suburbs homes",
            ].map((p) => (
              <li key={p} className="flex gap-3">
                <Check className="h-6 w-6 text-success flex-shrink-0" />
                <span className="text-base">{p}</span>
              </li>
            ))}
          </ul>
          <div className="bg-secondary border-l-4 border-accent rounded-r-xl p-6">
            <p className="text-sm text-muted-foreground italic mb-2">A recent one:</p>
            <p className="text-base">
              "A Ringwood homeowner called us at 9pm — sewage was backing up into the laundry tub before her in-laws arrived the next morning. We were there in 40 minutes, cleared the line, ran the camera, and showed her the tree root we'd found. Quoted relining for two weeks later (she didn't want to deal with it that night), gave her a temporary fix, and she had a working bathroom by 10:30pm. Total bill: exactly what we'd quoted on the phone."
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {[
            { n: "10+", l: "Years on Melbourne's east" },
            { n: "5,000+", l: "Jobs completed locally" },
            { n: "24/7", l: "Real after-hours response" },
            { n: "4.9★", l: "From verified reviews" },
          ].map((s) => (
            <div key={s.l} className="bg-card p-6 rounded-xl text-center shadow-[var(--shadow-card)] border border-border">
              <p className="text-4xl font-bold text-accent mb-1">{s.n}</p>
              <p className="text-sm text-muted-foreground">{s.l}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* PRICING TEASER */}
    <section className="bg-secondary section">
      <div className="container-prose">
        <div className="grid md:grid-cols-2 gap-10 items-start">
          <div>
            <p className="eyebrow">Pricing</p>
            <h2 className="mb-4">Here's roughly what things cost</h2>
            <p className="text-muted-foreground text-lg mb-4">
              These are honest market ranges — not a bait-and-switch low number. Where you land in the range depends on access, parts, and how complex the job turns out to be.
            </p>
            <p className="text-muted-foreground mb-6">
              The important bit: <strong>you'll see the exact price for your job in writing before we start</strong>. If something changes mid-job, we stop and re-quote. You always say yes or no.
            </p>
            <ul className="space-y-3 mb-8">
              {[
                "No hidden 'emergency surcharge' tricks",
                "Call-out credited to the job when you proceed",
                "Payment plans available on larger jobs",
                "If a repair isn't worth it, we'll tell you",
              ].map((b) => (
                <li key={b} className="flex gap-3"><Check className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />{b}</li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90"><Link to="/pricing">View full pricing guide</Link></Button>
              <Button asChild size="lg" variant="outline"><Link to="/estimate">60-sec instant estimate</Link></Button>
            </div>
          </div>
          <div className="bg-card border border-border rounded-2xl p-8 shadow-[var(--shadow-elevated)]">
            <div className="flex items-baseline justify-between gap-3 mb-4">
              <h3 className="mb-0">Sample estimate prices</h3>
              <span className="text-xs text-muted-foreground whitespace-nowrap">VIC market avg.</span>
            </div>
            <ul className="divide-y divide-border">
              {[
                ["Tap washer replacement", "$130 – $250"],
                ["Toilet cistern repair", "$180 – $370"],
                ["Blocked drain (standard)", "$250 – $420"],
                ["Hot water service repair", "$180 – $550"],
                ["Dishwasher install", "$220 – $380"],
              ].map(([j, p]) => (
                <li key={j} className="flex justify-between py-3">
                  <span className="font-medium">{j}</span>
                  <span className="text-accent font-semibold">{p}</span>
                </li>
              ))}
            </ul>
            <p className="text-xs text-muted-foreground mt-4">
              Ranges based on the Victorian plumbing market average (Apr 2026). Your exact price is locked in writing on site before any work begins.
            </p>
          </div>
        </div>
      </div>
    </section>

    {/* LEAD MAGNET */}
    <section className="bg-primary text-primary-foreground section">
      <div className="container-prose grid md:grid-cols-[auto_1fr_auto] items-center gap-8">
        <div className="h-16 w-16 rounded-xl bg-accent/20 text-accent flex items-center justify-center">
          <Download className="h-8 w-8" />
        </div>
        <div>
          <p className="eyebrow text-accent">Free download</p>
          <h2 className="text-primary-foreground mb-2">The Melbourne homeowner's plumbing checklist</h2>
          <p className="text-primary-foreground/85">10 things to check every season to dodge burst pipes, blocked drains and the bills that come with them.</p>
        </div>
        <Button asChild size="lg" className="bg-accent hover:bg-accent/90 whitespace-nowrap"><Link to="/contact">Get the checklist</Link></Button>
      </div>
    </section>

    {/* BLOG PREVIEW */}
    <section className="section">
      <div className="container-prose">
        <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
          <div>
            <p className="eyebrow">Learning centre</p>
            <h2>Honest answers, not sales pitches</h2>
          </div>
          <Link to="/blog" className="text-accent font-semibold inline-flex items-center gap-1 hover:underline">All articles <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {POSTS.slice(0, 3).map((p) => (
            <Link key={p.slug} to={`/blog/${p.slug}`} className="group bg-card border border-border rounded-xl p-6 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elevated)] hover:border-accent transition-all">
              <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                <span className="px-2 py-0.5 rounded-full bg-accent/10 text-accent font-semibold">{p.category}</span>
                <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />{new Date(p.date).toLocaleDateString("en-AU", { day: "numeric", month: "short", year: "numeric" })}</span>
              </div>
              <h3 className="text-lg mb-2 group-hover:text-accent transition-colors">{p.title}</h3>
              <p className="text-sm text-muted-foreground">{p.excerpt}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>

    {/* FAQ */}
    <section className="bg-secondary section">
      <div className="container-prose max-w-3xl">
        <div className="text-center mb-10">
          <p className="eyebrow">The questions everyone asks</p>
          <h2 className="mb-3">Straight answers, no dodging</h2>
          <p className="text-muted-foreground">If you've got a question that's not here, just call. We'd rather talk it through than have you guess.</p>
        </div>
        <Faq items={FAQS} />
      </div>
    </section>

    <CtaBand
      title="Leaks don't fix themselves — and they get worse overnight."
      subtitle="One phone call, a fixed price you agree to before we start, and it's sorted today. Local plumbers on the road across Melbourne's eastern suburbs, 24/7."
    />
  </>
);

export default Home;
