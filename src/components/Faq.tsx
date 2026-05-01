import { useState } from "react";
import { Plus, Minus } from "lucide-react";

export const Faq = ({ items }: { items: { q: string; a: string }[] }) => {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="space-y-3">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q} className="bg-card border border-border rounded-xl overflow-hidden">
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-4 p-5 text-left hover:bg-secondary/50 transition-colors"
            >
              <span className="font-semibold text-primary">{item.q}</span>
              {isOpen ? <Minus className="h-5 w-5 text-accent flex-shrink-0" /> : <Plus className="h-5 w-5 text-accent flex-shrink-0" />}
            </button>
            {isOpen && <div className="px-5 pb-5 text-muted-foreground">{item.a}</div>}
          </div>
        );
      })}
    </div>
  );
};
