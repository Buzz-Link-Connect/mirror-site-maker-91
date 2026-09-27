import { useEffect, useRef, useState } from "react";
import { Mail, Phone, Clock, MapPin } from "lucide-react";
import { Seo } from "@/components/Seo";
import { SITE } from "@/lib/site";
import { Link } from "@/lib/router-compat";
import { Faq } from "@/components/Faq";

const CONTACT_FAQS = [
  {
    q: "Do you charge a call-out fee?",
    a: "Yes — $55 weekdays (Mon–Fri 7am–5pm), $185 weekends (Sat & Sun 7am–5pm), and $275 after-hours and public holidays. It covers fuel, the van, and our plumber's time getting to you. Only the $55 weekday call-out comes off the invoice if you go ahead with the job. If you decide not to proceed after seeing the quote, you only pay the call-out and we leave. No pressure, no hard sell.",
  },
  {
    q: "How quickly can you actually get here?",
    a: "Genuine emergencies in Melbourne's eastern suburbs — burst pipe, no water, sewage backing up — usually within the hour. Standard jobs are same-day or first thing next morning. If we're slammed and can't get to you fast enough, we'll say so straight up so you can ring someone else, instead of having you wait around all day.",
  },
  {
    q: "Can the price actually change after you start?",
    a: "Only if something genuinely changes — and only after we've stopped, shown you, and you've said yes to a new fixed price. We don't just keep going and add it to the bill. We pause, show you the problem, give you a written variation, and you decide. If you say no, you only pay for what was originally quoted. No silent extras. Ever.",
  },
];

const FORM_SCRIPT_SRC = "https://link.joplumbing.com.au/js/form_embed.js";

const FORM_ID = "Qe2S6TCQyLxpx4CMeLRc";

const Contact = () => {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [iframeHeight, setIframeHeight] = useState<number>(932);

  useEffect(() => {
    if (!document.querySelector(`script[src="${FORM_SCRIPT_SRC}"]`)) {
      const s = document.createElement("script");
      s.src = FORM_SCRIPT_SRC;
      s.async = true;
      document.body.appendChild(s);
    }

    // Listen for height messages posted by the embedded form script
    const onMessage = (event: MessageEvent) => {
      const data: any = event.data;
      if (!data) return;
      // The embed script posts messages like { type: 'hsFormCallback' } or height updates;
      // common pattern: { type: 'form-resize', height } or { id, height }
      const candidateHeight =
        (typeof data === "object" && (data.height || data?.payload?.height)) ||
        (typeof data === "string" && data.startsWith("{") ? (() => { try { return JSON.parse(data).height; } catch { return null; } })() : null);

      const matchesForm =
        typeof data === "object" &&
        (data.id === FORM_ID || data?.payload?.id === FORM_ID || data?.formId === FORM_ID);

      if (candidateHeight && (matchesForm || !data.id)) {
        const h = Number(candidateHeight);
        if (!Number.isNaN(h) && h > 100 && h < 5000) {
          setIframeHeight(h);
        }
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return (
    <>
      <Seo
        title="Contact J.O. Plumbing Melbourne | Get a Quote 24/7"
        description="Get in touch with JO Plumbing. Call 24/7 for emergencies or request a free quote online. Servicing Melbourne's eastern suburbs."
        path="/contact"
      />
      <section className="bg-[image:var(--gradient-hero)] text-primary-foreground">
        <div className="container-prose py-20 md:py-28">
          <p className="eyebrow text-accent">Contact us</p>
          <h1 className="text-primary-foreground max-w-3xl mb-4">Get in touch — we're here 24/7</h1>
          <p className="text-lg text-primary-foreground/85 max-w-2xl">
            Call now for emergency plumbing or send us a quick message and we'll get back to you fast.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-prose grid lg:grid-cols-[1fr_1.2fr] gap-12">
          <div>
            <h2 className="mb-6">Talk to a plumber</h2>
            <ul className="space-y-5 mb-8">
              <li className="flex gap-4">
                <div className="h-11 w-11 rounded-lg bg-accent/10 text-accent flex items-center justify-center flex-shrink-0"><Phone className="h-5 w-5" /></div>
                <div>
                  <p className="text-sm text-muted-foreground">Phone</p>
                  <a href={`tel:${SITE.phone.replace(/\s/g,"")}`} className="text-lg font-semibold text-primary hover:text-accent">{SITE.phoneDisplay}</a>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="h-11 w-11 rounded-lg bg-accent/10 text-accent flex items-center justify-center flex-shrink-0"><Mail className="h-5 w-5" /></div>
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <a href={`mailto:${SITE.email}`} className="text-lg font-semibold text-primary hover:text-accent">{SITE.email}</a>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="h-11 w-11 rounded-lg bg-accent/10 text-accent flex items-center justify-center flex-shrink-0"><Clock className="h-5 w-5" /></div>
                <div>
                  <p className="text-sm text-muted-foreground">Hours</p>
                  <p className="text-lg font-semibold text-primary">{SITE.hours}</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="h-11 w-11 rounded-lg bg-accent/10 text-accent flex items-center justify-center flex-shrink-0"><MapPin className="h-5 w-5" /></div>
                <div>
                  <p className="text-sm text-muted-foreground">Service area</p>
                  <p className="text-lg font-semibold text-primary">{SITE.region}</p>
                </div>
              </li>
            </ul>

            <h3 className="text-xl mb-3">Emergencies, 24/7</h3>
            <p className="text-muted-foreground mb-6">
              Burst pipe, no water, sewage backing up or a gas smell? Call {SITE.phoneDisplay} any time, day or night. Genuine emergencies are usually reached within the hour. If you smell gas, leave the house first and call from outside.
            </p>

            <h3 className="text-xl mb-3">Where we work</h3>
            <p className="text-muted-foreground mb-6">
              We cover 42 suburbs across {"Melbourne's"} east — Whitehorse, Manningham, Boroondara, Maroondah, Knox and Monash. <Link to="/areas" className="text-accent font-medium">See every suburb we service →</Link>
            </p>

            <h3 className="text-xl mb-3">What to have ready when you call</h3>
            <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
              <li>Your address and suburb</li>
              <li>What's happening — where the problem is and when it started</li>
              <li>Whether water or gas is shut off (and where your mains are, if you know)</li>
              <li>A photo or short video, if you can safely take one</li>
              <li>Whether you're the owner, a tenant or a property manager</li>
            </ul>
          </div>

          <div className="bg-card p-2 sm:p-4 rounded-xl shadow-[var(--shadow-elevated)] border border-border">
            <iframe
              ref={iframeRef}
              src="https://link.joplumbing.com.au/widget/form/Qe2S6TCQyLxpx4CMeLRc"
              style={{ width: "100%", height: `${iframeHeight}px`, minHeight: "600px", border: "none", borderRadius: "4px", display: "block" }}
              id="inline-Qe2S6TCQyLxpx4CMeLRc"
              data-layout="{'id':'INLINE'}"
              data-trigger-type="alwaysShow"
              data-trigger-value=""
              data-activation-type="alwaysActivated"
              data-activation-value=""
              data-deactivation-type="neverDeactivate"
              data-deactivation-value=""
              data-form-name="B-008-CUF. Contact Us Form (on the website)"
              data-height="932"
              data-layout-iframe-id="inline-Qe2S6TCQyLxpx4CMeLRc"
              data-form-id="Qe2S6TCQyLxpx4CMeLRc"
              title="B-008-CUF. Contact Us Form (on the website)"
            />
          </div>
        </div>
      </section>

      <section className="section bg-secondary">
        <div className="container-prose max-w-3xl">
          <h2 className="mb-4">Before you call — quick answers</h2>
          <p className="text-muted-foreground text-lg mb-6">
            Every job gets a fixed price in writing before any work starts. Call-out fees are {SITE.callOutWeekdayDisplay} weekdays, {SITE.callOutWeekendDisplay} weekends and {SITE.callOutAfterHoursDisplay} after hours. Want a ballpark first? Try our <Link to="/estimate" className="text-accent font-medium">60-second estimate</Link>.
          </p>
          <Faq items={CONTACT_FAQS} />
        </div>
      </section>
    </>
  );
};

export default Contact;
