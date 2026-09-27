import { useEffect, useRef, useState } from "react";
import { Mail, Phone, Clock, MapPin } from "lucide-react";
import { Seo } from "@/components/Seo";
import { SITE } from "@/lib/site";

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
    </>
  );
};

export default Contact;
