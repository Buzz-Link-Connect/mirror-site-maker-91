import { Phone } from "lucide-react";
import { SITE } from "@/lib/site";
import { Link } from "@/lib/router-compat";

export const StickyCallBar = () => (
  <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-primary text-primary-foreground border-t border-primary-foreground/10 shadow-[0_-4px_16px_rgba(0,0,0,0.15)]">
    <div className="grid grid-cols-2">
      <a
        href={`tel:${SITE.phone.replace(/\s/g, "")}`}
        className="flex items-center justify-center gap-2 py-3.5 bg-accent text-accent-foreground font-semibold text-sm"
      >
        <Phone className="h-4 w-4" /> Call Now
      </a>
      <Link
        to="/estimate"
        className="flex items-center justify-center gap-2 py-3.5 font-semibold text-sm hover:bg-primary-foreground/10"
      >
        60-sec Instant Estimate
      </Link>
    </div>
  </div>
);
