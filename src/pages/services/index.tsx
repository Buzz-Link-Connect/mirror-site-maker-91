import { ServicePage } from "@/components/ServicePage";
import drains from "@/assets/service-drains.jpg";
import hotwater from "@/assets/service-hotwater.jpg";
import leak from "@/assets/service-leak.jpg";
import taps from "@/assets/service-taps.jpg";
import gas from "@/assets/service-gas.jpg";
import emergency from "@/assets/service-emergency.jpg";
import commercial from "@/assets/service-commercial.jpg";

export const BlockedDrains = () => (
  <ServicePage
    slug="blocked-drains"
    title="Blocked Drains"
    hero="Drain specialists"
    image={drains}
    metaTitle="Blocked Drains Sydney | Same-Day Drain Clearing | JO Plumbing"
    metaDescription="Blocked drain plumbers in Sydney. High-pressure water jetting, CCTV drain inspection and same-day clearing. 24/7 service across Greater Sydney."
    intro="Slow draining sinks, gurgling toilets and bad smells are signs of a blockage you don't want to ignore. Our drain specialists clear any blockage quickly and identify the cause so it doesn't come back."
    bullets={[
      "High-pressure water jetting clears tree roots, fats and debris",
      "CCTV drain camera inspection to pinpoint the exact issue",
      "Sewer, stormwater and kitchen drain blockages",
      "No-dig pipe relining options available",
    ]}
    body={[
      { heading: "What causes blocked drains?", text: "Tree roots, food waste, hair, wet wipes, grease build-up and broken or collapsed pipes are the most common culprits in Sydney homes." },
      { heading: "How we clear them", text: "We start with a CCTV inspection so you can see exactly what we see, then use the right tool — electric eel, water jetter or excavation — to fix the problem properly." },
    ]}
  />
);

export const HotWater = () => (
  <ServicePage
    slug="hot-water"
    title="Hot Water Systems"
    hero="Hot water specialists"
    image={hotwater}
    metaTitle="Hot Water System Repairs & Installation Sydney | JO Plumbing"
    metaDescription="Same-day hot water repairs, replacements and new installs across Sydney. Gas, electric, solar and heat pump systems from all major brands."
    intro="No hot water? We carry parts for all major brands and can repair or replace most systems same-day."
    bullets={[
      "Repairs to gas, electric, solar and heat pump systems",
      "New installations and emergency replacements",
      "All major brands: Rheem, Rinnai, Dux, Bosch and more",
      "Free advice on the most efficient system for your home",
    ]}
    body={[
      { heading: "Repair or replace?", text: "If your unit is over 10 years old, leaking from the cylinder or costing a fortune in energy, replacement is usually the smarter choice. We'll give you an honest recommendation." },
      { heading: "Energy-efficient upgrades", text: "Heat pump and solar hot water systems can dramatically cut your energy bills. We'll size and install the right system for your household." },
    ]}
  />
);

export const LeakDetection = () => (
  <ServicePage
    slug="leak-detection"
    title="Leak Detection"
    hero="Find hidden leaks"
    image={leak}
    metaTitle="Leak Detection Sydney | Non-Invasive Water Leak Finders | JO Plumbing"
    metaDescription="Non-invasive leak detection in Sydney using thermal imaging and acoustic equipment. Find hidden water leaks fast — without damaging walls or floors."
    intro="An unexplained water bill spike or damp patch usually means a hidden leak. We find them fast — without smashing walls or digging up floors."
    bullets={[
      "Thermal imaging and acoustic leak detection",
      "Concealed pipe, slab and shower leaks",
      "Insurance reports and documentation supplied",
      "Repairs carried out by the same licensed team",
    ]}
    body={[
      { heading: "Why early detection matters", text: "Even a small leak can waste thousands of litres and cause serious damage to walls, floors and structural timber. Acting fast saves you money and stress." },
      { heading: "How we find leaks", text: "We combine pressure testing, thermal imaging and acoustic listening equipment to locate leaks accurately, then repair them with minimal disruption." },
    ]}
  />
);

export const TapsToilets = () => (
  <ServicePage
    slug="taps-toilets"
    title="Taps & Toilets"
    hero="Bathroom & kitchen"
    image={taps}
    metaTitle="Tap & Toilet Repairs Sydney | JO Plumbing Australia"
    metaDescription="Fast tap and toilet repairs across Sydney. Dripping taps, running toilets, new tapware installations and full bathroom plumbing."
    intro="A dripping tap or running toilet wastes water and money. We fix them properly the first time and supply quality replacement tapware."
    bullets={[
      "Dripping, leaking and noisy taps",
      "Running, blocked or wobbly toilets",
      "New tapware and toilet suite installations",
      "Bathroom and kitchen renovations",
    ]}
    body={[
      { heading: "Quality parts", text: "We use trusted brands and quality components so the repair lasts. Cheap fixes only end up costing more." },
      { heading: "Renovations", text: "Planning a bathroom or kitchen update? Our licensed plumbers handle the rough-in and fit-off so everything runs smoothly with your tiler and cabinet maker." },
    ]}
  />
);

export const GasFitting = () => (
  <ServicePage
    slug="gas-fitting"
    title="Gas Fitting"
    hero="Licensed gas fitters"
    image={gas}
    metaTitle="Gas Fitter Sydney | Gas Installation & Leak Repair | JO Plumbing"
    metaDescription="Licensed Sydney gas fitters for gas installations, leak repairs, appliance connections and compliance certificates."
    intro="Gas work is dangerous in the wrong hands. Our fully licensed gas fitters install, repair and certify gas work to Australian standards."
    bullets={[
      "Gas leak detection and repair",
      "Cooktop, oven and BBQ connections",
      "New gas line installations",
      "Compliance certificates issued",
    ]}
    body={[
      { heading: "Suspect a gas leak?", text: "If you smell gas, turn off the meter, ventilate the area and call us immediately. We respond 24/7 to gas emergencies." },
      { heading: "Appliance installation", text: "From a new gas cooktop to a hot water unit or outdoor BBQ — we connect it safely and certify the work." },
    ]}
  />
);

export const Emergency = () => (
  <ServicePage
    slug="emergency"
    title="24/7 Emergency Plumbing"
    hero="Around the clock"
    image={emergency}
    metaTitle="24/7 Emergency Plumber Sydney | Burst Pipes, Blocked Toilets | JO Plumbing"
    metaDescription="Emergency plumber Sydney — available 24 hours, 7 days. Burst pipes, blocked toilets, no hot water, gas leaks. Fast response across Greater Sydney."
    intro="Plumbing emergencies don't wait — and neither do we. Our 24/7 emergency team is on the road around the clock, every day of the year."
    bullets={[
      "Burst and leaking pipes",
      "Blocked toilets and overflowing drains",
      "No hot water",
      "Gas leaks and gas appliance faults",
    ]}
    body={[
      { heading: "What to do first", text: "Turn off your water at the mains and, for gas issues, shut off the gas meter and ventilate the area. Then call us — we'll talk you through the next steps." },
      { heading: "Fast, fair pricing", text: "Even at 3am we charge fair, upfront pricing — no inflated emergency surcharges." },
    ]}
  />
);

export const Commercial = () => (
  <ServicePage
    slug="commercial"
    title="Commercial & Strata"
    hero="Business plumbing"
    image={commercial}
    metaTitle="Commercial Plumber Sydney | Strata, Office & Retail | JO Plumbing"
    metaDescription="Commercial and strata plumbing services across Sydney. Reliable scheduled maintenance and emergency response for offices, retail, hospitality and apartment buildings."
    intro="Reliable plumbing keeps your business running. We work with strata managers, facility managers and business owners across Sydney."
    bullets={[
      "Scheduled preventative maintenance",
      "Strata and apartment building plumbing",
      "Office, retail, café and restaurant fit-outs",
      "Priority emergency response with SLAs",
    ]}
    body={[
      { heading: "Built for business", text: "We work after-hours where needed, communicate clearly with tenants, and provide detailed reporting and invoicing for your records." },
      { heading: "Strata specialists", text: "From investigating tricky inter-tenancy leaks to managing major works, we've got the experience to keep your building running smoothly." },
    ]}
  />
);
