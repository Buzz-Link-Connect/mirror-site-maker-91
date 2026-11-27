import { ChevronRight } from "lucide-react";
import { serviceGuides, suburbGuide } from "@/lib/plumbingTips";

// Plain same-tab links to the Plumbing Tips blog: no target, no rel.

export const ServiceGuides = ({ slug }: { slug: string }) => {
  const guides = serviceGuides(slug);
  if (guides.length === 0) return null;
  return (
    <section className="section">
      <div className="container-prose max-w-3xl">
        <p className="eyebrow">Plumbing Tips blog</p>
        <h2 className="mb-5">Helpful guides</h2>
        <ul className="space-y-3">
          {guides.map((g) => (
            <li key={g.label}>
              <a href={g.url} className="inline-flex items-center gap-1 font-semibold text-accent hover:underline">
                {g.label} <ChevronRight className="h-4 w-4" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export const SuburbGuideLink = ({ slug, suburb }: { slug: string; suburb: string }) => {
  const g = suburbGuide(slug, suburb);
  return (
    <p className="mt-8 text-center text-sm text-muted-foreground">
      More reading:{" "}
      <a href={g.url} className="font-semibold text-accent hover:underline">{g.label}</a>
    </p>
  );
};
