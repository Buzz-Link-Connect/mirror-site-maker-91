import { ChevronDown } from "lucide-react";

/**
 * Accessible FAQ list. Uses native <details> so all answer text stays in the
 * DOM even when collapsed — required for Google rich-results extraction and
 * AI-search engines (ChatGPT, Perplexity, Gemini) to read and cite answers.
 */
export const Faq = ({ items }: { items: { q: string; a: string }[] }) => {
  return (
    <div className="space-y-3">
      {items.map((item, i) => (
        <details
          key={item.q}
          open={i === 0}
          className="group bg-card border border-border rounded-xl overflow-hidden open:border-accent"
        >
          <summary className="cursor-pointer list-none w-full flex items-center justify-between gap-4 p-5 text-left hover:bg-secondary/50 transition-colors">
            <span className="font-semibold text-primary">{item.q}</span>
            <ChevronDown className="h-5 w-5 text-accent flex-shrink-0 transition-transform group-open:rotate-180" />
          </summary>
          <div className="px-5 pb-5 text-muted-foreground leading-relaxed">{item.a}</div>
        </details>
      ))}
    </div>
  );
};
