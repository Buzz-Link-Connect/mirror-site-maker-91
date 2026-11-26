// South-east Melbourne suburb pages (Casey and Cardinia).
//
// Content rule for these pages: only business facts are used — licensed and
// insured, written fixed-price quote before work starts, same-day service for
// standard jobs, 24/7 emergency service, the site phone number and the
// call-out fee table. No landmarks, local claims, reviews or statistics.
import { SITE } from "./site";

export const SE_REGION = "South-East Melbourne (Casey and Cardinia)";

export const SE_SUBURBS = [
  "Berwick",
  "Cranbourne",
  "Clyde",
  "Clyde North",
  "Officer",
  "Hampton Park",
  "Narre Warren",
  "Pakenham",
] as const;

export type SeSuburbMeta = {
  name: string;
  council: "City of Casey" | "Cardinia Shire";
  description: string; // meta description, under 155 chars, unique
  intro: string; // hero paragraph
  about: string; // paragraph under "Plumbing in {suburb}"
  focus: { heading: string; body: string };
  faqs: { q: string; a: string }[]; // exactly 3
};

export const SE_CALL_OUT_FEES = `${SITE.callOutWeekdayDisplay} standard, ${SITE.callOutWeekendDisplay} weekend and ${SITE.callOutAfterHoursDisplay} after-hours and emergency`;

const P = SITE.phoneDisplay;

export const SE_SUBURB_META: Record<string, SeSuburbMeta> = {
  Berwick: {
    name: "Berwick",
    council: "City of Casey",
    description:
      "Plumber in Berwick for blocked drains, leaks, gas and burst pipes. Licensed and insured, written fixed-price quote first, 24/7 emergencies.",
    intro:
      "Looking for a plumber in Berwick? J.O. Plumbing is licensed and insured, puts a fixed price in writing before any work starts, and picks up the phone for emergencies around the clock.",
    about:
      "Whether it's a sink that won't drain, a toilet that keeps running or a pipe that has let go, a job in Berwick runs the same way: we look at the problem, write down a fixed price, and only start once you've agreed to it.",
    focus: {
      heading: "Blocked drain in Berwick? Start here",
      body: "A slow sink, a gurgling toilet or water sitting around an outside drain usually means a blockage is building. We clear blocked drains, and a CCTV drain inspection can find what is causing the problem. If the pipe itself is damaged, drain relining is one of the repair options we can quote.",
    },
    faqs: [
      {
        q: "Can you come out to a blocked drain in Berwick today?",
        a: `We offer same-day service for standard jobs in Berwick, and a typical blocked drain is a standard job. If sewage is backing up or water is flooding, call ${P} — emergencies are answered 24 hours a day, 7 days a week.`,
      },
      {
        q: "Will I know the price before work starts at my Berwick home?",
        a: "Yes. You get a written fixed-price quote before any work starts, so you can decide whether to go ahead knowing exactly what the job costs.",
      },
      {
        q: "What is the call-out fee for a plumber in Berwick?",
        a: `Our call-out fees are ${SE_CALL_OUT_FEES}. The full table is on our pricing page.`,
      },
    ],
  },
  Cranbourne: {
    name: "Cranbourne",
    council: "City of Casey",
    description:
      "Cranbourne plumber for burst pipes and plumbing emergencies, 24/7. Licensed, insured, and a written fixed-price quote before work starts.",
    intro:
      "When a pipe bursts in Cranbourne you need someone to answer. J.O. Plumbing runs a 24/7 emergency service, and every plumber we send is licensed and insured.",
    about:
      "Not every job is urgent. For standard plumbing work in Cranbourne we offer same-day service, and for both urgent and routine jobs you see a written fixed-price quote before we pick up a tool.",
    focus: {
      heading: "Burst pipe in Cranbourne: what to do first",
      body: `Turn the water off at the meter, keep clear of any water near power points, and call ${P}. Our emergency service runs 24 hours a day. Once the plumber has seen the damage you get a written fixed-price quote for the repair before it begins.`,
    },
    faqs: [
      {
        q: "Do you attend burst pipes in Cranbourne in the middle of the night?",
        a: `Yes. Our emergency service runs 24/7, so you can call ${P} at any hour for a burst pipe in Cranbourne.`,
      },
      {
        q: "How much is an after-hours call-out to Cranbourne?",
        a: `The after-hours and emergency call-out fee is ${SITE.callOutAfterHoursDisplay}. Standard call-outs are ${SITE.callOutWeekdayDisplay} and weekend call-outs are ${SITE.callOutWeekendDisplay}. The repair itself is quoted separately, in writing, before work starts.`,
      },
      {
        q: "Are the plumbers you send to Cranbourne licensed?",
        a: "Yes. J.O. Plumbing is licensed and insured, and that applies to every job we take in Cranbourne.",
      },
    ],
  },
  Clyde: {
    name: "Clyde",
    council: "City of Casey",
    description:
      "Plumber in Clyde for leaking taps, running toilets and everyday repairs. Same-day service for standard jobs and a fixed price in writing.",
    intro:
      "Dripping tap, running toilet or a cistern that won't stop filling? For everyday plumbing repairs in Clyde, J.O. Plumbing offers same-day service on standard jobs and a fixed price in writing.",
    about:
      "Small leaks are easy to put off. Our plumbers are licensed and insured, and for a job in Clyde you get a written fixed-price quote before any work starts — whether it's one tap or a list of repairs around the house.",
    focus: {
      heading: "Leaking taps and toilets in Clyde",
      body: "A tap that drips or a toilet that runs between flushes is a standard job, and we offer same-day service for standard jobs. Tell us what is leaking when you call so we can come prepared, and we'll confirm the fixed price in writing on site before starting.",
    },
    faqs: [
      {
        q: "Is a leaking tap in Clyde too small a job to call a plumber for?",
        a: "No. Leaking taps and toilets are one of our regular services. It's a standard job, so same-day service is available, and you get a written fixed-price quote before work starts.",
      },
      {
        q: "What does it cost to have a plumber come to Clyde on a weekend?",
        a: `The weekend call-out fee is ${SITE.callOutWeekendDisplay}. A standard call-out is ${SITE.callOutWeekdayDisplay}, and after-hours and emergency call-outs are ${SITE.callOutAfterHoursDisplay}.`,
      },
      {
        q: "Can I get several small repairs done in one visit in Clyde?",
        a: "Yes. Let us know everything that needs fixing and it will all be covered in the written fixed-price quote you receive before any work starts.",
      },
    ],
  },
  "Clyde North": {
    name: "Clyde North",
    council: "City of Casey",
    description:
      "Clyde North plumber for leak detection, blocked drains and gas work. Licensed and insured, written fixed-price quotes, 24/7 emergency service.",
    intro:
      "J.O. Plumbing takes plumbing jobs in Clyde North, from tracking down a hidden leak to fixing a blocked drain. We're licensed and insured, and nothing starts without a written fixed-price quote.",
    about:
      "If you suspect a leak but can't see where the water is coming from, leak detection is one of the services we offer in Clyde North. Standard jobs can be booked same-day, and emergencies are answered 24/7.",
    focus: {
      heading: "Think you have a hidden leak in Clyde North?",
      body: "A water bill that has jumped, a damp patch or the sound of running water when every tap is off are all worth checking. We offer leak detection to find where the water is escaping, then give you a written fixed-price quote for the repair before any work goes ahead.",
    },
    faqs: [
      {
        q: "Do you offer leak detection in Clyde North?",
        a: "Yes. Leak detection is one of our services, and it is available for homes in Clyde North. You receive a written fixed-price quote before any work starts.",
      },
      {
        q: "A leak has turned into flooding at my Clyde North home — who do I call?",
        a: `Call ${P}. Our emergency service runs 24 hours a day, 7 days a week.`,
      },
      {
        q: "Is the call-out fee different for Clyde North?",
        a: `No. The same call-out fees apply: ${SE_CALL_OUT_FEES}.`,
      },
    ],
  },
  Officer: {
    name: "Officer",
    council: "Cardinia Shire",
    description:
      "Plumber in Officer for gas installations, repairs and general plumbing. Licensed and insured, with a written fixed-price quote before we start.",
    intro:
      "Putting in a gas cooktop, a new hot water unit or an outdoor gas point in Officer? J.O. Plumbing is licensed and insured, and you'll have the fixed price in writing before the job begins.",
    about:
      "Alongside gas installations we handle the everyday plumbing too — drains, leaks, taps and toilets. Standard jobs in Officer can be booked same-day, and our emergency line is open 24/7.",
    focus: {
      heading: "Planning a gas installation in Officer",
      body: "Tell us which appliance you're installing and where it needs to go. We'll look at the job and give you a written fixed-price quote before any work starts, so the cost is settled up front. The work is carried out by a licensed and insured plumber.",
    },
    faqs: [
      {
        q: "Can you install a gas appliance at my home in Officer?",
        a: "Yes. Gas installations are one of our services. J.O. Plumbing is licensed and insured, and you get a written fixed-price quote before the installation starts.",
      },
      {
        q: "How do I book a plumber in Officer?",
        a: `Call ${P} or use the callback form on this page. For standard jobs we offer same-day service.`,
      },
      {
        q: "What will I pay for the call-out in Officer?",
        a: `Call-out fees are ${SE_CALL_OUT_FEES}. The price of the job itself is quoted in writing before work starts.`,
      },
    ],
  },
  "Hampton Park": {
    name: "Hampton Park",
    council: "City of Casey",
    description:
      "Hampton Park plumber for gas repairs, burst pipes and blocked drains. 24/7 emergency service, licensed and insured, fixed price in writing.",
    intro:
      "From a gas appliance that has stopped working to a drain that won't clear, J.O. Plumbing looks after plumbing and gas repairs in Hampton Park. We're licensed and insured, and available 24/7 for emergencies.",
    about:
      "You shouldn't have to guess what a repair will cost. For every job in Hampton Park we give a written fixed-price quote before work starts, and standard jobs can be attended same-day.",
    focus: {
      heading: "Gas problems in Hampton Park",
      body: `If you can smell gas, treat it as an emergency: leave the appliance off and call ${P} — our emergency service runs 24/7. For a gas appliance that simply isn't working properly, book a gas repair and we'll quote a fixed price in writing before starting.`,
    },
    faqs: [
      {
        q: "I can smell gas at my Hampton Park home after hours — can someone come?",
        a: `Yes. Call ${P}. Our emergency service operates 24 hours a day, 7 days a week.`,
      },
      {
        q: "Do you repair gas appliances in Hampton Park?",
        a: "Yes. Gas repairs are one of our services, carried out by a licensed and insured plumber, with a written fixed-price quote before work starts.",
      },
      {
        q: "What are the call-out fees for Hampton Park?",
        a: `They are ${SE_CALL_OUT_FEES}.`,
      },
    ],
  },
  "Narre Warren": {
    name: "Narre Warren",
    council: "City of Casey",
    description:
      "Plumber in Narre Warren for drain relining, CCTV drain inspections and blocked drains. Licensed, insured, written fixed-price quote up front.",
    intro:
      "A drain that keeps blocking needs more than another quick clear. In Narre Warren, J.O. Plumbing offers CCTV drain inspections and drain relining, with a fixed price in writing before any work starts.",
    about:
      "We also take the routine jobs in Narre Warren — leaking taps, toilets, gas work and burst pipes. Our plumbers are licensed and insured, standard jobs can be done same-day, and emergencies are covered 24/7.",
    focus: {
      heading: "Recurring blockages in Narre Warren",
      body: "When the same drain blocks again and again, the next step is to look inside the pipe. A CCTV drain inspection does that. If the pipe turns out to be damaged, drain relining is a repair that doesn't involve digging it up, and we'll set out the fixed price in writing first.",
    },
    faqs: [
      {
        q: "My drain in Narre Warren keeps blocking. What can be done?",
        a: "Book a CCTV drain inspection so the cause can be found. Depending on what it shows, the fix may be a clear-out or a repair such as drain relining. Either way you get a written fixed-price quote before work starts.",
      },
      {
        q: "Do you do drain relining in Narre Warren?",
        a: "Yes. Drain relining is one of our services and is available in Narre Warren. The price is fixed and given to you in writing before the job begins.",
      },
      {
        q: "How soon can a plumber get to Narre Warren?",
        a: `For standard jobs we offer same-day service. For emergencies, call ${P} at any time — the emergency service runs 24/7.`,
      },
    ],
  },
  Pakenham: {
    name: "Pakenham",
    council: "Cardinia Shire",
    description:
      "Pakenham plumber with clear call-out fees and written fixed-price quotes. Licensed and insured, same-day standard jobs, 24/7 emergencies.",
    intro:
      "Need a plumber in Pakenham and want to know the cost before you commit? J.O. Plumbing publishes its call-out fees and gives every customer a written fixed-price quote before work starts.",
    about:
      "We're licensed and insured, and we cover the full range of plumbing work in Pakenham: blocked drains, burst pipes, leak detection, gas repairs and installations, and leaking taps and toilets.",
    focus: {
      heading: "How pricing works for a Pakenham job",
      body: `There are two parts. The call-out fee is set: ${SE_CALL_OUT_FEES}. The job itself is quoted on site as a fixed price, in writing, before any work starts — so you can say yes or no with the full cost in front of you.`,
    },
    faqs: [
      {
        q: "Do I get a quote before the plumber starts work in Pakenham?",
        a: "Yes, always. You receive a written fixed-price quote before any work starts.",
      },
      {
        q: "Is there a different call-out fee for evenings and weekends in Pakenham?",
        a: `Yes. A standard call-out is ${SITE.callOutWeekdayDisplay}, a weekend call-out is ${SITE.callOutWeekendDisplay}, and an after-hours or emergency call-out is ${SITE.callOutAfterHoursDisplay}.`,
      },
      {
        q: "Can I get a plumber in Pakenham for an emergency on a public holiday or overnight?",
        a: `Our emergency service runs 24 hours a day, 7 days a week. Call ${P}.`,
      },
    ],
  },
};

export const seSuburbBySlug = (slug: string | undefined) =>
  SE_SUBURBS.find((s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-") === slug);

export const seSuburbTitle = (suburb: string) => `Plumber ${suburb} | ${SITE.shortName}`;
