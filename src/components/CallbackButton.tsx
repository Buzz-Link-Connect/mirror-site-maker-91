import { useEffect, useState } from "react";
import { PhoneCall, X } from "lucide-react";

const FORM_SCRIPT_SRC = "https://link.joplumbing.com.au/js/form_embed.js";

export const CallbackButton = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    if (document.querySelector(`script[src="${FORM_SCRIPT_SRC}"]`)) return;
    const s = document.createElement("script");
    s.src = FORM_SCRIPT_SRC;
    s.async = true;
    document.body.appendChild(s);
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Request a call back"
        className="fixed bottom-20 left-4 lg:bottom-6 lg:left-6 z-40 flex items-center gap-2 rounded-full bg-accent text-accent-foreground px-4 py-3 shadow-lg shadow-accent/30 hover:scale-105 transition-transform font-semibold text-sm"
      >
        <PhoneCall className="h-5 w-5" />
        <span className="hidden sm:inline">Request a Call Back</span>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[60] bg-black/60 flex items-center justify-center p-4"
          onClick={() => setOpen(false)}
        >
          <div
            className="bg-card rounded-xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-hidden relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="absolute top-2 right-2 z-10 rounded-full bg-background/80 p-2 hover:bg-background"
            >
              <X className="h-5 w-5" />
            </button>
            <iframe
              src="https://link.joplumbing.com.au/widget/form/y6KhYQpg7bqcoPUwWWRm"
              style={{ width: "100%", height: "560px", border: "none", borderRadius: "4px" }}
              id="inline-y6KhYQpg7bqcoPUwWWRm"
              data-layout="{'id':'INLINE'}"
              data-trigger-type="alwaysShow"
              data-trigger-value=""
              data-activation-type="alwaysActivated"
              data-activation-value=""
              data-deactivation-type="neverDeactivate"
              data-deactivation-value=""
              data-form-name="B-006-CB. Request A Call Back From Sales (During Business Hours)"
              data-height="513"
              data-layout-iframe-id="inline-y6KhYQpg7bqcoPUwWWRm"
              data-form-id="y6KhYQpg7bqcoPUwWWRm"
              title="Request A Call Back"
            />
          </div>
        </div>
      )}
    </>
  );
};
