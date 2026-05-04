import { Seo } from "@/components/Seo";
import { EstimateFunnel } from "@/components/EstimateFunnel";

const Estimate = () => {
  return (
    <>
      <Seo
        title="Get an Instant Plumbing Estimate | JO Plumbing Melbourne"
        description="Get a fast, no-obligation plumbing estimate online. Tell us your problem, property type and urgency — we'll get back to you in minutes."
        path="/estimate"
      />
      <section className="section">
        <div className="container-prose max-w-2xl">
          <div className="text-center mb-8">
            <p className="eyebrow">60-sec instant estimate</p>
            <h1 className="mb-3">Get your plumbing estimate</h1>
            <p className="text-muted-foreground">Takes 30 seconds. No obligation.</p>
          </div>
          <EstimateFunnel variant="page" />
        </div>
      </section>
    </>
  );
};

export default Estimate;
