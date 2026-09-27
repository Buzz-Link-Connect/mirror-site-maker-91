import { Link } from "@/lib/router-compat";
import { MapPin, Wrench } from "lucide-react";
import { getBlogServiceLink, getBlogSuburbLinks } from "@/lib/blogLinks";

export const BlogServiceCallout = ({ slug, category }: { slug: string; category?: string }) => {
  const s = getBlogServiceLink(slug, category);
  return (
    <aside className="not-prose my-6 flex gap-3 rounded-xl border border-accent/30 bg-accent/5 p-5 text-base">
      <Wrench className="h-5 w-5 flex-shrink-0 text-accent mt-0.5" />
      <p className="m-0">
        <strong className="text-primary">Need a hand with this?</strong>{" "}
        {s.lead} <Link to={s.href} className="text-accent font-semibold underline underline-offset-2">{s.anchor}</Link> — licensed plumbers across Melbourne's eastern suburbs, with a fixed written quote before we start.
      </p>
    </aside>
  );
};

export const BlogSuburbLinks = ({ slug }: { slug: string }) => {
  const links = getBlogSuburbLinks(slug);
  return (
    <section className="mt-10 rounded-xl border border-border bg-secondary p-6">
      <p className="flex items-center gap-2 font-semibold text-primary text-lg mb-3">
        <MapPin className="h-5 w-5 text-accent" />Local plumbers near you
      </p>
      <ul className="grid sm:grid-cols-2 gap-2 text-base">
        {links.map((l) => (
          <li key={l.href}><Link to={l.href} className="text-accent hover:underline">{l.anchor}</Link></li>
        ))}
      </ul>
      <p className="mt-3 text-base">
        <Link to="/areas" className="text-accent font-semibold hover:underline">See all 42 suburbs we cover</Link>
      </p>
    </section>
  );
};
