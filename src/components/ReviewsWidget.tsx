import { useEffect, useRef } from "react";
import { Star } from "lucide-react";

const WIDGET_SCRIPT_SRC = "https://link.joplumbing.com.au/reputation/assets/review-widget.js";
const WIDGET_IFRAME_SRC = "https://link.joplumbing.com.au/reputation/widgets/review_widget/w3gvuV3AYJHdUeF1kMre";

/**
 * Live Google/Facebook reviews — embedded from JO Plumbing's reputation widget
 * (joplumbing.com.au). The widget auto-refreshes as new reviews come in.
 */
export const ReviewsWidget = () => {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Only load the third-party review script once the section is close to the
  // viewport, so it never competes with first paint.
  useEffect(() => {
    const el = iframeRef.current;
    const load = () => {
      if (!document.querySelector(`script[src="${WIDGET_SCRIPT_SRC}"]`)) {
        const s = document.createElement("script");
        s.src = WIDGET_SCRIPT_SRC;
        s.async = true;
        document.body.appendChild(s);
      }
    };
    if (!el || !("IntersectionObserver" in window)) { load(); return; }
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { load(); io.disconnect(); }
    }, { rootMargin: "600px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className="bg-primary text-primary-foreground section">
      <div className="container-prose">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="flex justify-center gap-1 text-accent mb-4">
            {[0, 1, 2, 3, 4].map((i) => (
              <Star key={i} className="h-5 w-5 fill-current" />
            ))}
          </div>
          <p className="eyebrow text-primary-foreground/85">Verified reviews</p>
          <h2 className="text-primary-foreground mb-3">What Melbourne homeowners say</h2>
          <p className="text-primary-foreground/75">
            Live Google &amp; Facebook reviews — updated automatically as our customers post them.
          </p>
        </div>

        <div className="bg-card rounded-xl p-2 md:p-4 shadow-[var(--shadow-elevated)] max-w-5xl mx-auto">
          <iframe
            ref={iframeRef}
            className="lc_reviews_widget w-full"
            src={WIDGET_IFRAME_SRC}
            frameBorder={0}
            scrolling="no"
            loading="lazy"
            title="JO Plumbing customer reviews"
            style={{ minWidth: "100%", width: "100%", minHeight: 480 }}
          />
        </div>
      </div>
    </section>
  );
};
