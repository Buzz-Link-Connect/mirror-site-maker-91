import { useEffect, useRef } from "react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";

type Item = { src: string; alt: string; caption: string };

export default function GalleryLightbox({
  items,
  index,
  onIndexChange,
}: {
  items: readonly Item[];
  index: number;
  onIndexChange: (i: number | null) => void;
}) {
  const lightbox = items[index];
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const showPrev = () => onIndexChange((index - 1 + items.length) % items.length);
  const showNext = () => onIndexChange((index + 1) % items.length);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });
  const GALLERY = items;
  return (
    <Dialog open onOpenChange={(o) => !o && onIndexChange(null)}>
      <DialogContent className="max-w-5xl p-0 bg-background border-border overflow-hidden">
        {lightbox && (
          <>
            <DialogTitle className="sr-only">{lightbox.caption}</DialogTitle>
            <DialogDescription className="sr-only">{lightbox.alt}</DialogDescription>
            <div
              className="relative select-none touch-pan-y"
              onTouchStart={(e) => {
                touchStartX.current = e.touches[0].clientX;
                touchStartY.current = e.touches[0].clientY;
              }}
              onTouchEnd={(e) => {
                if (touchStartX.current === null || touchStartY.current === null) return;
                const dx = e.changedTouches[0].clientX - touchStartX.current;
                const dy = e.changedTouches[0].clientY - touchStartY.current;
                if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
                  if (dx < 0) showNext();
                  else showPrev();
                }
                touchStartX.current = null;
                touchStartY.current = null;
              }}
            >
              <img
                src={lightbox.src}
                alt={lightbox.alt}
                draggable={false}
                className="w-full max-h-[80vh] object-contain bg-black"
              />
              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous photo"
                className="hidden md:flex absolute left-2 top-1/2 -translate-y-1/2 h-10 w-10 items-center justify-center rounded-full bg-background/80 hover:bg-background border border-border text-foreground"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={showNext}
                aria-label="Next photo"
                className="hidden md:flex absolute right-2 top-1/2 -translate-y-1/2 h-10 w-10 items-center justify-center rounded-full bg-background/80 hover:bg-background border border-border text-foreground"
              >
                ›
              </button>
            </div>
            <div className="p-4 text-sm md:text-base text-foreground flex items-center justify-between gap-4">
              <span>{lightbox.caption}</span>
              <span className="text-xs text-muted-foreground tabular-nums">
                {(index) + 1} / {GALLERY.length}
              </span>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
