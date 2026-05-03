import { useEffect } from "react";
import { Star } from "lucide-react";

/**
 * Live Google/Facebook reviews widget.
 *
 * Uses Elfsight (free tier supports Google + Facebook reviews and auto-refreshes).
 * Setup:
 *   1. Create a free widget at https://elfsight.com/google-reviews-widget/
 *   2. Connect your Google Business / Facebook Page
 *   3. Copy the widget ID from the install snippet (looks like: "abc12345-1234-...")
 *   4. Paste it below into ELFSIGHT_WIDGET_ID
 *
 * Trustindex or Reviews.io can be swapped in by changing the script src
 * and the rendered class name — the structure stays the same.
 */
const ELFSIGHT_WIDGET_ID = ""; // ← paste your Elfsight widget ID here

declare global {
  interface Window {
    eapps?: unknown;
  }
}

export const ReviewsWidget = () => {
  useEffect(() => {
    if (!ELFSIGHT_WIDGET_ID) return;
    const existing = document.querySelector<HTMLScriptElement>(
      'script[src="https://static.elfsight.com/platform/platform.js"]'
    );
    if (existing) return;
    const script = document.createElement("script");
    script.src = "https://static.elfsight.com/platform/platform.js";
    script.async = true;
    document.body.appendChild(script);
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
          <p className="eyebrow text-primary-foreground/70">Verified reviews</p>
          <h2 className="text-primary-foreground mb-3">What Melbourne homeowners say</h2>
          <p className="text-primary-foreground/75">
            Live Google &amp; Facebook reviews — updated automatically as our customers post them.
          </p>
        </div>

        {ELFSIGHT_WIDGET_ID ? (
          <div className={`elfsight-app-${ELFSIGHT_WIDGET_ID}`} data-elfsight-app-lazy />
        ) : (
          <div className="bg-primary-foreground/5 border border-primary-foreground/15 rounded-xl p-8 text-center max-w-2xl mx-auto">
            <p className="text-primary-foreground font-semibold mb-2">Reviews widget ready to connect</p>
            <p className="text-sm text-primary-foreground/70">
              Add your free Elfsight (or Trustindex / Reviews.io) widget ID in
              <code className="mx-1 px-2 py-0.5 bg-primary-foreground/10 rounded text-xs">
                src/components/ReviewsWidget.tsx
              </code>
              to display live Google &amp; Facebook reviews here.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};
