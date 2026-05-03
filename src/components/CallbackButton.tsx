import { useEffect, useState } from "react";
import { PhoneCall, X, Clock, ShieldCheck } from "lucide-react";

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

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* Floating launcher */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Request a call back"
        className="group fixed bottom-20 left-4 lg:bottom-6 lg:left-6 z-40 flex items-center gap-2.5 rounded-full bg-gradient-to-br from-accent to-accent/80 text-accent-foreground pl-3 pr-4 py-3 shadow-xl shadow-accent/40 hover:shadow-2xl hover:shadow-accent/50 hover:-translate-y-0.5 transition-all font-semibold text-sm ring-2 ring-accent-foreground/10"
      >
        <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-accent-foreground/15">
          <span className="absolute inset-0 rounded-full bg-accent-foreground/20 animate-ping" />
          <PhoneCall className="h-4 w-4 relative" />
        </span>
        <span className="hidden sm:inline whitespace-nowrap">Request a Call Back</span>
      </button>

      {/* Modal */}
      {open && (
        <div
          className="fixed inset-0 z-[60] bg-primary/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="bg-card rounded-2xl shadow-2xl w-full max-w-md max-h-[95vh] overflow-hidden relative flex flex-col animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="relative bg-gradient-to-br from-primary to-primary/85 text-primary-foreground px-5 pt-5 pb-4">
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close"
                className="absolute top-3 right-3 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 p-1.5 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-accent text-accent-foreground shrink-0">
                  <PhoneCall className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-extrabold text-2xl leading-tight tracking-tight text-primary-foreground">Request a Call Back</h2>
                  <p className="text-sm text-primary-foreground/90 mt-0.5">A licensed plumber will call you back shortly.</p>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-primary-foreground/85">
                <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" /> Usually within 15 min</span>
                <span className="inline-flex items-center gap-1"><ShieldCheck className="h-3 w-3" /> Licensed &amp; insured</span>
              </div>
            </div>

            {/* Form */}
            <div className="flex-1 overflow-y-auto bg-card">
              <iframe
                src="https://link.joplumbing.com.au/widget/form/y6KhYQpg7bqcoPUwWWRm"
                style={{ width: "100%", height: "560px", border: "none", display: "block" }}
                id="inline-y6KhYQpg7bqcoPUwWWRm"
                data-layout="{'id':'INLINE'}"
                data-trigger-type="alwaysShow"
                data-trigger-value=""
                data-activation-type="alwaysActivated"
                data-activation-value=""
                data-deactivation-type="neverDeactivate"
                data-deactivation-value=""
                data-form-name="B-006-CB. Request A Call Back From Sales (During Business Hours)"
                data-height="560"
                data-layout-iframe-id="inline-y6KhYQpg7bqcoPUwWWRm"
                data-form-id="y6KhYQpg7bqcoPUwWWRm"
                title="Request A Call Back"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
};
