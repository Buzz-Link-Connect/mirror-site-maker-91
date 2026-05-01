import { ServicePage } from "@/components/ServicePage";
import drains from "@/assets/service-drains.jpg";
import cctv from "@/assets/service-cctv.jpg";
import relining from "@/assets/service-relining.jpg";
import burst from "@/assets/service-burst.jpg";
import leak from "@/assets/service-leak.jpg";
import gas from "@/assets/service-gas.jpg";
import taps from "@/assets/service-taps.jpg";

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
      "No-dig drain relining options available",
    ]}
    body={[
      { heading: "What causes blocked drains?", text: "Tree roots, food waste, hair, wet wipes, grease build-up and broken or collapsed pipes are the most common culprits in Melbourne homes — especially in older suburbs with clay pipes." },
      { heading: "How we clear them", text: "We start with a CCTV inspection so you can see exactly what we see, then use the right tool — electric eel, water jetter or excavation — to fix the problem properly." },
    ]}
    faqs={[
      { q: "How much does it cost to clear a blocked drain?", a: "Estimate range: most standard blockages are $250–$420. Tougher jobs needing jetting and CCTV are typically $370–$945. These figures match the Victorian market average (Apr 2026) — your final price is always confirmed in a fixed written quote before we start." },
      { q: "Can you come out today?", a: "Yes — we run same-day service across Melbourne's eastern suburbs and 24/7 for emergencies." },
      { q: "What if the pipe is broken?", a: "If our CCTV finds a collapsed or root-damaged pipe, we'll quote both no-dig drain relining and traditional excavation so you can choose." },
    ]}
  />
);

export const CCTVDrainInspections = () => (
  <ServicePage
    slug="cctv-drain-inspections"
    title="CCTV Camera Inspections"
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
      { q: "How much does a CCTV drain inspection cost?", a: "Estimate range: standard inspections are $200–$500. Combined inspection-and-jetting jobs are typically $370–$945. Aligned with the Victorian market average (Apr 2026)." },
      { q: "Can I see the footage?", a: "Yes — we show you on-screen as we go and can email you the recorded footage afterwards." },
    ]}
  />
);

export const DrainRelining = () => (
  <ServicePage
    slug="drain-relining"
    title="Drain Relining"
    hero="No-dig pipe repair"
    image={relining}
    metaTitle="Drain Relining Melbourne | No-Dig Pipe Repair | JO Plumbing"
    metaDescription="No-dig drain relining across Melbourne. Restore cracked, broken or root-damaged pipes without excavation. 50-year warranty on relined pipes."
    intro="Cracked or root-damaged drains used to mean digging up your garden, driveway or floors. Not anymore. Drain relining repairs the pipe from the inside — no excavation, no mess, half the cost."
    bullets={[
      "No digging — relined through existing access points",
      "Suitable for cracked, broken and root-damaged pipes",
      "Up to 50-year warranty on relined sections",
      "Faster, cleaner and usually cheaper than excavation",
    ]}
    body={[
      { heading: "How drain relining works", text: "We insert a flexible epoxy-resin liner into the damaged pipe, inflate it against the pipe walls, and let it cure. The result is a smooth, seamless new pipe inside the old one — stronger than the original and resistant to root intrusion." },
      { heading: "When relining is the right choice", text: "If CCTV shows cracks, fractures, displaced joints or root damage but the pipe alignment is intact, relining is almost always faster and cheaper than excavation. We'll show you the footage and explain both options before you decide." },
    ]}
    faqs={[
      { q: "How much does drain relining cost?", a: "Estimate range: most residential relining jobs are $2,500–$8,000 per section, depending on length, depth and pipe diameter — based on Victorian averages. Compare that to $6,000–$15,000+ for excavation and full replacement." },
      { q: "How long does a relined pipe last?", a: "We provide up to a 50-year warranty on relined sections. The cured-in-place liner is structurally stronger than the original pipe." },
      { q: "Will my garden or driveway be dug up?", a: "No — that's the whole point. We work through existing access points like inspection openings or gully traps." },
    ]}
  />
);

export const BurstPipes = () => (
  <ServicePage
    slug="burst-pipes"
    title="Burst Pipes"
    hero="24/7 emergency response"
    image={burst}
    metaTitle="Burst Pipe Repair Melbourne | 24/7 Emergency Plumber | JO Plumbing"
    metaDescription="Burst pipe emergency? Melbourne's 24/7 burst pipe repair team. Fast response, water mains shut-off guidance, on-the-spot repair. No inflated emergency surcharges."
    intro="A burst pipe can flood a house in minutes. The first thing to do is shut off your mains. Then call us — we run 24/7 across Melbourne's eastern suburbs with fully-stocked vans and same-hour response for genuine emergencies."
    bullets={[
      "24/7 response, every day of the year",
      "Burst, split, frozen and corroded pipes",
      "Copper, PEX, PVC and galvanised pipework",
      "Insurance-ready damage reports supplied",
    ]}
    body={[
      { heading: "What to do first", text: "Turn off your water at the mains shut-off valve (usually near your front fence or meter box). If water has reached electrical outlets or your switchboard, also turn off power at the meter. Then call us — we'll guide you through the rest." },
      { heading: "How we repair burst pipes", text: "For accessible pipes, most repairs are done within an hour of arrival. For pipes inside walls or under floors, we locate the burst with minimal damage, repair the pipe properly (not a temporary patch), and provide a written report you can send to your insurer." },
    ]}
    faqs={[
      { q: "How fast can you get here?", a: "For most Melbourne's eastern suburbs suburbs, within the hour for genuine burst-pipe emergencies — day or night." },
      { q: "Do you charge inflated emergency rates?", a: "No. Our after-hours/weekend/emergency call-out is a flat $165 — published openly. Standard Mon–Fri call-out is just $55. The hourly rate and parts are the same as standard jobs. We don't gouge you because it's 2am." },
      { q: "Will my insurance cover the damage?", a: "Most home insurance policies cover sudden burst-pipe damage. We provide written reports with photos to support your claim." },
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

export const GasRepairs = () => (
  <ServicePage
    slug="gas-repairs"
    title="Gas Repairs"
    hero="Licensed gas fitters"
    image={gas}
    metaTitle="Gas Repairs Melbourne | Gas Leak Detection & Appliance Repair | JO Plumbing"
    metaDescription="Licensed Melbourne gas fitters for gas leak detection, appliance fault repair and certified gas pipework repairs. 24/7 emergency response for suspected gas leaks."
    intro="Gas faults are dangerous in the wrong hands. Our fully licensed gas fitters detect leaks, repair faulty appliances and certify all work to Australian standards."
    bullets={[
      "Gas leak detection and certified repair",
      "Cooktop, oven, heater and hot water unit faults",
      "Pipework leak repairs and section replacement",
      "Compliance certificates issued for every job",
    ]}
    body={[
      { heading: "Suspect a gas leak?", text: "If you smell gas, turn off the meter, ventilate the area, avoid switches and naked flames, and call us immediately. We respond 24/7 to gas emergencies across Melbourne." },
      { heading: "Common gas appliance faults", text: "Pilot lights that won't stay lit, weak burner flames, ignition failures and unusual smells are all things we diagnose and repair daily — usually same day, with parts on the van." },
    ]}
    faqs={[
      { q: "Are you licensed gas fitters?", a: "Yes — every gas fitter is fully licensed by the Victorian Building Authority and provides compliance certificates on every job." },
      { q: "What does a gas leak repair cost?", a: "Estimate range: detection and minor repairs are usually $220–$550, in line with the Victorian market average. Larger pipework repairs vary — we'll always give you a fixed written quote before any work starts." },
    ]}
  />
);

export const GasInstallations = () => (
  <ServicePage
    slug="gas-installations"
    title="Gas Installations"
    hero="New gas, done right"
    image={gas}
    metaTitle="Gas Installations Melbourne | Cooktops, Hot Water, BBQs | JO Plumbing"
    metaDescription="Licensed gas installations across Melbourne. New gas lines, cooktop and oven connections, gas hot water units, outdoor BBQ runs. Compliance certificates included."
    intro="From a new gas cooktop to a full hot water replacement or an outdoor BBQ — we run, connect and certify it all. Every install includes a Victorian Building Authority compliance certificate."
    bullets={[
      "New gas line installations and extensions",
      "Cooktop, oven and gas heater installs",
      "Gas hot water unit replacements",
      "Outdoor BBQ and pizza-oven gas runs",
    ]}
    body={[
      { heading: "New appliance installations", text: "Bought a new gas cooktop, oven, heater or hot water unit? We'll connect it safely, pressure-test the line, and issue your compliance certificate. Most installs are completed in a single visit." },
      { heading: "Outdoor gas runs", text: "Adding a BBQ, pizza oven or outdoor heater? We'll run a dedicated, certified gas line from your meter — neatly routed and protected against weather and damage." },
    ]}
    faqs={[
      { q: "How much does a new gas appliance install cost?", a: "Estimate range: cooktop, BBQ or heater connections are typically $160–$420 per gas point (Victorian average, Apr 2026). New gas line runs vary based on distance and access — fixed written quote on site." },
      { q: "Do I get a compliance certificate?", a: "Yes — every gas installation includes the Victorian Building Authority compliance certificate, supplied to you within 7 days." },
    ]}
  />
);

export const LeakingTapsToilets = () => (
  <ServicePage
    slug="leaking-taps-toilets"
    title="Leaking Taps & Toilets"
    hero="The everyday fixes"
    image={taps}
    metaTitle="Leaking Tap & Toilet Repairs Melbourne | Same-Day Service | JO Plumbing"
    metaDescription="Dripping taps, running toilets, leaking cisterns — fixed properly the first time. Same-day Melbourne plumber service. Fixed quotes, no surprise fees."
    intro="A dripping tap can waste 20,000 litres a year. A running toilet can double your water bill. We fix both properly — not band-aid repairs that fail in three months."
    bullets={[
      "Dripping and seized taps — washers, cartridges, full replacement",
      "Running, ghost-flushing or constantly refilling toilets",
      "Leaking cisterns, seals and pan connectors",
      "Mixer tap replacements and upgrades",
    ]}
    body={[
      { heading: "The most common tap problems", text: "Worn washers, perished O-rings and damaged ceramic cartridges cause most drips. We carry parts for every major brand on the van — most jobs are fixed in a single visit." },
      { heading: "Why your toilet keeps running", text: "Almost always a faulty inlet valve, outlet valve or flush-button mechanism. Replacing the right part fixes it permanently — estimate $180–$370 including parts and labour (VIC market average)." },
    ]}
    faqs={[
      { q: "How much does a leaking tap repair cost?", a: "Estimate range (VIC market average): a standard tap washer replacement is $130–$250. Cartridge replacement on a mixer is $180–$320. Full tap replacement varies by fixture and brand." },
      { q: "Why does my toilet keep running?", a: "Usually a faulty flush valve or fill valve. Both are quick fixes — estimate $180–$370 including parts (VIC market average)." },
      { q: "Can you replace a leaking toilet entirely?", a: "Yes — we supply and install full toilet suites from leading brands. Like-for-like replacements are typically $420–$945 (VIC market average)." },
    ]}
  />
);
