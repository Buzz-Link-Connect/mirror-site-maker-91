import { useMemo, useState } from "react";
import { AlertCircle, AlertTriangle, CheckCircle2, Info, ChevronDown, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Seo } from "@/components/Seo";
import { SERVICES } from "@/lib/site";
import { faqSchema, localBusinessSchema, serviceSchema } from "@/lib/seo";
import {
  validateJsonLd,
  type ValidationResult,
  type Finding,
} from "@/lib/schemaValidator";

// Build the same @graph shape that ServicePage injects.
const buildServiceGraph = (slug: string, title: string) => ({
  "@context": "https://schema.org",
  "@graph": [
    localBusinessSchema,
    serviceSchema(title, `Validation sample for ${title} (${slug}).`),
    faqSchema([
      { q: "Sample question?", a: "Sample answer used only for structured data validation." },
    ]),
  ],
});

const SeverityIcon = ({ s }: { s: Finding["severity"] }) => {
  if (s === "error") return <AlertCircle className="h-4 w-4 text-destructive flex-shrink-0 mt-0.5" />;
  if (s === "warning") return <AlertTriangle className="h-4 w-4 text-accent flex-shrink-0 mt-0.5" />;
  return <Info className="h-4 w-4 text-muted-foreground flex-shrink-0 mt-0.5" />;
};

const ResultCard = ({ result }: { result: ValidationResult }) => {
  const [open, setOpen] = useState(result.counts.error > 0);
  const ok = result.counts.error === 0;
  return (
    <div className="bg-card border border-border rounded-xl overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between gap-3 p-4 text-left hover:bg-secondary/50 transition-colors"
      >
        <div className="flex items-center gap-3 min-w-0">
          {ok ? (
            <CheckCircle2 className="h-5 w-5 text-success flex-shrink-0" />
          ) : (
            <AlertCircle className="h-5 w-5 text-destructive flex-shrink-0" />
          )}
          <div className="min-w-0">
            <p className="font-semibold text-primary truncate">{result.label}</p>
            <p className="text-xs text-muted-foreground">
              {result.counts.error} error{result.counts.error === 1 ? "" : "s"} ·{" "}
              {result.counts.warning} warning{result.counts.warning === 1 ? "" : "s"} ·{" "}
              {result.counts.info} info
            </p>
          </div>
        </div>
        {open ? <ChevronDown className="h-4 w-4 text-muted-foreground" /> : <ChevronRight className="h-4 w-4 text-muted-foreground" />}
      </button>

      {open && (
        <div className="border-t border-border p-4 space-y-3">
          {result.findings.length === 0 ? (
            <p className="text-sm text-success flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4" /> No issues detected. Eligible for review snippets.
            </p>
          ) : (
            <ul className="space-y-2">
              {result.findings.map((f, i) => (
                <li key={i} className="flex gap-2 text-sm">
                  <SeverityIcon s={f.severity} />
                  <div className="min-w-0">
                    <p className="text-primary">{f.message}</p>
                    <p className="text-xs text-muted-foreground font-mono truncate">
                      {f.path}{f.type ? ` · ${f.type}` : ""}
                    </p>
                    {f.docs && (
                      <a href={f.docs} target="_blank" rel="noreferrer" className="text-xs text-accent hover:underline">
                        Google docs ↗
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}

          <details className="text-xs">
            <summary className="cursor-pointer text-muted-foreground hover:text-primary">
              View JSON-LD payload
            </summary>
            <pre className="mt-2 p-3 bg-secondary rounded-lg overflow-x-auto text-[11px] leading-relaxed">
              {JSON.stringify(result.raw, null, 2)}
            </pre>
          </details>
        </div>
      )}
    </div>
  );
};

const SchemaValidator = () => {
  const builtIn = useMemo<ValidationResult[]>(
    () => [
      validateJsonLd("LocalBusiness (shared)", localBusinessSchema),
      ...SERVICES.map((s) =>
        validateJsonLd(`/services/${s.slug}`, buildServiceGraph(s.slug, s.title)),
      ),
    ],
    [],
  );

  const totals = useMemo(() => {
    return builtIn.reduce(
      (acc, r) => {
        acc.error += r.counts.error;
        acc.warning += r.counts.warning;
        acc.info += r.counts.info;
        return acc;
      },
      { error: 0, warning: 0, info: 0 },
    );
  }, [builtIn]);

  // Custom paste-in
  const [raw, setRaw] = useState("");
  const [custom, setCustom] = useState<ValidationResult | { error: string } | null>(null);

  const runCustom = () => {
    try {
      const parsed = JSON.parse(raw);
      setCustom(validateJsonLd("Pasted JSON-LD", parsed));
    } catch (e) {
      setCustom({ error: e instanceof Error ? e.message : "Invalid JSON" });
    }
  };

  return (
    <>
      <Seo
        title="Schema Validator (Internal) | J.O. Plumbing"
        description="Internal Rich Results-style validator for site JSON-LD. Surfaces Review and AggregateRating eligibility issues before publishing."
        path="/internal/schema-validator"
        robots="noindex, nofollow"
      />

      <section className="bg-[image:var(--gradient-hero)] text-primary-foreground">
        <div className="container-prose py-12">
          <p className="eyebrow text-primary-foreground/85">Internal tool</p>
          <h1 className="text-primary-foreground mb-3">Structured data validator</h1>
          <p className="text-primary-foreground/85 max-w-2xl">
            Mirrors Google's Rich Results Test rules for the schema we ship — Review,
            AggregateRating, LocalBusiness, FAQPage and Service. Run before publishing
            to catch eligibility issues that would silently suppress star snippets.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-prose space-y-8">
          {/* Summary */}
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="bg-card border border-border rounded-xl p-5">
              <p className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-1">Errors</p>
              <p className={`text-3xl font-bold ${totals.error ? "text-destructive" : "text-success"}`}>{totals.error}</p>
              <p className="text-xs text-muted-foreground mt-1">Block rich-result eligibility</p>
            </div>
            <div className="bg-card border border-border rounded-xl p-5">
              <p className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-1">Warnings</p>
              <p className={`text-3xl font-bold ${totals.warning ? "text-accent" : "text-success"}`}>{totals.warning}</p>
              <p className="text-xs text-muted-foreground mt-1">Recommended fields missing</p>
            </div>
            <div className="bg-card border border-border rounded-xl p-5">
              <p className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-1">Info</p>
              <p className="text-3xl font-bold text-primary">{totals.info}</p>
              <p className="text-xs text-muted-foreground mt-1">Nice-to-have improvements</p>
            </div>
          </div>

          {/* Built-in checks */}
          <div>
            <h2 className="mb-4">Site schema</h2>
            <div className="space-y-3">
              {builtIn.map((r) => <ResultCard key={r.label} result={r} />)}
            </div>
          </div>

          {/* Paste your own */}
          <div>
            <h2 className="mb-2">Validate custom JSON-LD</h2>
            <p className="text-muted-foreground text-sm mb-4">
              Paste a JSON-LD block (with or without <code className="text-xs">@graph</code>) to test it.
            </p>
            <Textarea
              value={raw}
              onChange={(e) => setRaw(e.target.value)}
              placeholder='{ "@context": "https://schema.org", "@type": "LocalBusiness", ... }'
              className="font-mono text-xs min-h-[180px]"
            />
            <div className="flex gap-2 mt-3">
              <Button onClick={runCustom} disabled={!raw.trim()}>Validate</Button>
              <Button variant="outline" onClick={() => { setRaw(""); setCustom(null); }}>Clear</Button>
            </div>
            {custom && "error" in custom && (
              <div className="mt-4 bg-destructive/10 border border-destructive/30 text-destructive rounded-xl p-4 text-sm flex items-center gap-2">
                <AlertCircle className="h-4 w-4" /> JSON parse error: {custom.error}
              </div>
            )}
            {custom && "findings" in custom && (
              <div className="mt-4">
                <ResultCard result={custom} />
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
};

export default SchemaValidator;
