import { ServicePage } from "@/components/ServicePage";
import drains from "@/assets/service-drains.jpg";
import hotwater from "@/assets/service-hotwater.jpg";
import leak from "@/assets/service-leak.jpg";
import gas from "@/assets/service-gas.jpg";
import emergency from "@/assets/service-emergency.jpg";
import toilet from "@/assets/service-toilet.jpg";
import cctv from "@/assets/service-cctv.jpg";
import dishwasher from "@/assets/service-dishwasher.jpg";

export const BlockedDrains = () => (
  <ServicePage
    slug="blocked-drains"
    title="Blocked Drains"
    hero="Drain specialists"
    image={drains}
    metaTitle="Blocked Drains Melbourne | Same-Day Drain Clearing | JO Plumbing"
    metaDescription="Blocked drain plumbers across Melbourne. High-pressure water jetting, CCTV drain inspection and same-day clearing. 24/7 emergency response."
    intro="Slow draining sinks, gurgling toilets and bad smells are signs of a blockage you don't want to ignore. Our drain specialists clear any blockage quickly and identify the cause so it doesn't come back."
    bullets={[
      "High-pressure water jetting clears tree roots, fats and debris",
      "CCTV drain camera inspection to pinpoint the exact issue",
      "Sewer, stormwater and kitchen drain blockages",
      "No-dig pipe relining options available",
    ]}
    body={[
      { heading: "What causes blocked drains?", text: "Tree roots, food waste, hair, wet wipes, grease build-up and broken or collapsed pipes are the most common culprits in Melbourne homes — especially in older suburbs with clay pipes." },
      { heading: "How we clear them", text: "We start with a CCTV inspection so you can see exactly what we see, then use the right tool — electric eel, water jetter or excavation — to fix the problem properly." },
    ]}
    faqs={[
      { q: "How much does it cost to clear a blocked drain?", a: "Most basic blockages are $220–$440. Tougher jobs needing jetting and CCTV are typically $440–$880. You'll always get a fixed quote before we start." },
      { q: "Can you come out today?", a: "Yes — we run same-day service across south-east Melbourne and 24/7 for emergencies." },
      { q: "What if the pipe is broken?", a: "If our CCTV finds a collapsed or root-damaged pipe, we'll quote both no-dig pipe relining and traditional excavation so you can choose." },
    ]}
  />
);

export const HotWater = () => (
  <ServicePage
    slug="hot-water"
    title="Hot Water Systems"
    hero="Hot water specialists"
    image={hotwater}
    metaTitle="Hot Water Repairs & Installation Melbourne | JO Plumbing"
    metaDescription="Same-day hot water repairs, replacements and new installs across Melbourne. Gas, electric, solar and heat pump systems from all major brands."
    intro="No hot water? We carry parts for all major brands and can repair or replace most systems same-day across Melbourne."
    bullets={[
      "Repairs to gas, electric, solar and heat pump systems",
      "New installations and emergency replacements",
      "All major brands: Rheem, Rinnai, Dux, Bosch and more",
      "VEU rebate-eligible heat pump installations",
    ]}
    body={[
      { heading: "Repair or replace?", text: "If your unit is over 10 years old, leaking from the cylinder or costing a fortune in energy, replacement is usually the smarter choice. We'll give you an honest recommendation." },
      { heading: "Energy-efficient upgrades", text: "Heat pump and solar hot water systems can dramatically cut your energy bills — and many qualify for Victorian Energy Upgrade rebates." },
    ]}
    faqs={[
      { q: "How long does a hot water replacement take?", a: "A like-for-like replacement is usually 2–4 hours. Heat pump or solar conversions take longer — we'll confirm timing in your quote." },
      { q: "Do you handle the VEU rebate?", a: "Yes, we manage eligible heat pump installations and the rebate paperwork so you only pay the discounted price." },
    ]}
  />
);

export const LeakDetection = () => (
  <ServicePage
    slug="leak-detection"
    title="Leak Detection"
    hero="Find hidden leaks"
    image={leak}
    metaTitle="Leak Detection Melbourne | Non-Invasive Water Leak Finders | JO Plumbing"
    metaDescription="Non-invasive leak detection in Melbourne using thermal imaging and acoustic equipment. Find hidden water leaks fast — without damaging walls or floors."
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
    faqs={[
      { q: "Will you have to break tiles or walls?", a: "Not to find the leak — our equipment is non-invasive. Repair access depends on where the leak is, but we keep disruption to a minimum." },
      { q: "Can you provide a report for insurance?", a: "Yes, we provide written reports with photos and thermal images suitable for insurance claims." },
    ]}
  />
);

export const GasFitting = () => (
  <ServicePage
    slug="gas-fitting"
    title="Gas Fitting"
    hero="Licensed gas fitters"
    image={gas}
    metaTitle="Gas Fitter Melbourne | Gas Installation & Leak Repair | JO Plumbing"
    metaDescription="Licensed Melbourne gas fitters for gas installations, leak repairs, appliance connections and compliance certificates."
    intro="Gas work is dangerous in the wrong hands. Our fully licensed gas fitters install, repair and certify gas work to Australian standards."
    bullets={[
      "Gas leak detection and repair",
      "Cooktop, oven and BBQ connections",
      "New gas line installations",
      "Compliance certificates issued",
    ]}
    body={[
      { heading: "Suspect a gas leak?", text: "If you smell gas, turn off the meter, ventilate the area and call us immediately. We respond 24/7 to gas emergencies across Melbourne." },
      { heading: "Appliance installation", text: "From a new gas cooktop to a hot water unit or outdoor BBQ — we connect it safely and certify the work." },
    ]}
    faqs={[
      { q: "Are you licensed gas fitters?", a: "Yes — every gas fitter is fully licensed by the Victorian Building Authority and provides compliance certificates." },
      { q: "Can you connect my new BBQ?", a: "Absolutely. Natural gas or LPG, we'll run the line and connect it safely." },
    ]}
  />
);

export const Emergency = () => (
  <ServicePage
    slug="emergency"
    title="Emergency Plumbing"
    hero="Around the clock"
    image={emergency}
    metaTitle="24/7 Emergency Plumber Melbourne | Burst Pipes & Blocked Drains | JO Plumbing"
    metaDescription="Emergency plumber Melbourne — available 24 hours, 7 days. Burst pipes, blocked toilets, no hot water, gas leaks. Fast response across south-east Melbourne."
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
    faqs={[
      { q: "How fast can you get here?", a: "For most south-east Melbourne suburbs, within the hour for genuine emergencies." },
      { q: "Do you charge extra at night?", a: "Our after-hours rate is published on our pricing page. We don't sting you with surprise emergency surcharges." },
    ]}
  />
);

export const ToiletRepairs = () => (
  <ServicePage
    slug="toilet-repairs"
    title="Toilet Repairs"
    hero="Toilet specialists"
    image={toilet}
    metaTitle="Toilet Repairs Melbourne | Same-Day Toilet Plumber | JO Plumbing"
    metaDescription="Fast toilet repairs across Melbourne. Running, blocked, leaking or wobbly toilets fixed today. New toilet suite installations and replacements."
    intro="A running, blocked or leaking toilet wastes water and gets old fast. We fix and replace toilets across Melbourne with same-day service."
    bullets={[
      "Running and continuously refilling toilets",
      "Blocked toilet clearing",
      "Leaking cisterns and seals",
      "New toilet suite supply and installation",
    ]}
    body={[
      { heading: "The most common toilet problems", text: "Worn flush valves, perished seals and dodgy fill valves cause most issues. Replacing the right part fixes the problem properly — not band-aid repairs." },
      { heading: "New toilet installation", text: "Upgrading? We supply and install full toilet suites from leading brands, including back-to-wall and wall-hung options." },
    ]}
    faqs={[
      { q: "Why does my toilet keep running?", a: "Usually a faulty flush valve or fill valve. Both are quick fixes — typically $180–$320 including parts." },
      { q: "Can you install a new toilet I bought?", a: "Yes — we'll install your supplied toilet, or supply and install a quality unit if you prefer." },
    ]}
  />
);

export const CCTVDrainInspections = () => (
  <ServicePage
    slug="cctv-drain-inspections"
    title="CCTV Drain Inspections"
    hero="See inside your pipes"
    image={cctv}
    metaTitle="CCTV Drain Inspection Melbourne | HD Camera Drain Survey | JO Plumbing"
    metaDescription="HD CCTV drain camera inspections across Melbourne. Pinpoint blockages, root intrusion, cracks and pipe damage — get a recorded survey for insurance or pre-purchase."
    intro="Stop guessing what's wrong with your drain. Our HD CCTV camera shows exactly what's inside your pipes, so we fix the right thing the first time."
    bullets={[
      "High-definition camera footage you can keep",
      "Locates blockages, roots, cracks and collapses",
      "Pre-purchase drain inspections for property buyers",
      "Insurance-ready reports with imagery",
    ]}
    body={[
      { heading: "When you need a CCTV inspection", text: "Recurring blockages, slow drains, suspected root intrusion, before you buy a property, or when you want to confirm relining is needed before paying for it." },
      { heading: "What you get", text: "A walkthrough of the footage on the spot, written findings, and an honest recommendation — no upselling repairs that aren't needed." },
    ]}
    faqs={[
      { q: "How much does a CCTV drain inspection cost?", a: "Standard inspections start from $330. Combined inspection-and-jetting jobs are typically $440–$880." },
      { q: "Can I see the footage?", a: "Yes — we show you on-screen as we go and can email you the recorded footage afterwards." },
    ]}
  />
);

export const DishwasherInstallation = () => (
  <ServicePage
    slug="dishwasher-installation"
    title="Dishwasher Installation"
    hero="Safe certified installs"
    image={dishwasher}
    metaTitle="Dishwasher Installation Melbourne | Licensed Plumber | JO Plumbing"
    metaDescription="Professional dishwasher installation across Melbourne. Safe water connection, drain hose, isolation tap and full leak test. Old dishwasher disconnection too."
    intro="Bought a new dishwasher? We'll install it safely and properly with the right isolation tap, drain connection and a full leak test before we leave."
    bullets={[
      "All major brands — freestanding and integrated",
      "Isolation tap fitted for easy future service",
      "Drain hose and waste connection done to standard",
      "Old dishwasher disconnection and removal optional",
    ]}
    body={[
      { heading: "Why use a licensed plumber?", text: "A bad dishwasher install is one of the most common causes of kitchen flooding we see. A proper isolation valve, secured drain hose and pressure-tested connection saves you years of headaches." },
      { heading: "Standard install timing", text: "Most dishwasher installs take 60–90 minutes including the leak test. We can usually book you in within a day or two." },
    ]}
    faqs={[
      { q: "How much does dishwasher installation cost?", a: "Typically $220–$380 depending on whether an isolation tap and drain connection already exist." },
      { q: "Can you take the old one away?", a: "Yes — we can disconnect and remove your old unit for an additional fee." },
    ]}
  />
);
