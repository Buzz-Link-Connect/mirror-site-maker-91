import { Seo } from "@/components/Seo";
import { CtaBand } from "@/components/CtaBand";
import { Shield, Heart, Award, Users } from "lucide-react";

const About = () => (
  <>
    <Seo
      title="About JO Plumbing Australia | Sydney's Local Plumbers"
      description="Learn about JO Plumbing Australia — a family-run, licensed plumbing company servicing Greater Sydney with honest pricing and quality workmanship."
      path="/about"
    />
    <section className="bg-[image:var(--gradient-hero)] text-primary-foreground">
      <div className="container-prose py-20 md:py-28">
        <p className="eyebrow text-accent">About us</p>
        <h1 className="text-primary-foreground max-w-3xl mb-4">Local plumbers Sydney can rely on</h1>
        <p className="text-lg text-primary-foreground/85 max-w-2xl">
          We've built our reputation on three things: showing up on time, doing the job right,
          and charging a fair price.
        </p>
      </div>
    </section>
    <section className="section">
      <div className="container-prose grid lg:grid-cols-2 gap-12">
        <div>
          <h2 className="mb-4">Plumbing the way it should be</h2>
          <p className="text-muted-foreground mb-4">
            JO Plumbing Australia was founded with a simple mission: to bring honesty and craftsmanship
            back to the plumbing industry. Every member of our team is a licensed tradesperson committed
            to delivering work we'd be happy to put our name on.
          </p>
          <p className="text-muted-foreground mb-4">
            Whether you've got a leaking tap, a blocked sewer, a failed hot water system or you're
            renovating a whole bathroom, you'll deal with the same friendly local team from your
            first call to the final invoice.
          </p>
          <p className="text-muted-foreground">
            We're available 24 hours a day for emergencies, and we back every job with a workmanship
            guarantee.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 gap-6">
          {[
            { icon: Shield, title: "Licensed & insured", text: "Fully licensed NSW plumbers and gas fitters with public liability cover." },
            { icon: Heart, title: "Family-run", text: "A local team that treats your home like our own." },
            { icon: Award, title: "Workmanship guarantee", text: "Every job is backed by our quality guarantee." },
            { icon: Users, title: "5-star service", text: "Hundreds of happy Sydney customers." },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title} className="bg-secondary p-6 rounded-xl">
              <Icon className="h-8 w-8 text-accent mb-3" />
              <h3 className="text-lg mb-2">{title}</h3>
              <p className="text-sm text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
    <CtaBand />
  </>
);

export default About;
