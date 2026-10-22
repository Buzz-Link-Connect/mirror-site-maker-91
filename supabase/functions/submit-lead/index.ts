import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";
import { z } from "https://esm.sh/zod@3.23.8";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const LeadSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().min(6).max(30),
  suburb: z.string().trim().min(2).max(100),
  service: z.string().trim().max(100).optional().default(""),
  urgency: z.string().trim().max(50).optional().default(""),
  property: z.string().trim().max(50).optional().default(""),
  message: z.string().trim().max(4000).optional().default(""),
  answers: z.record(z.string(), z.union([z.string(), z.number(), z.boolean()])).optional().default({}),
  source: z.string().max(100).optional().default("estimate-funnel"),
  answers_readable: z.array(z.object({
    question: z.string().trim().max(300),
    answer: z.string().trim().max(300),
  })).max(20).optional(),
});

const BUZZLINK_BASE = "https://services.leadconnectorhq.com";
const BUZZLINK_VERSION = "2021-07-28";

type Lead = z.infer<typeof LeadSchema>;

const BASE_PRICING: Record<string, [number, number]> = {
  "Blocked drain": [220, 480],
  "CCTV inspection": [280, 450],
  "Drain relining": [2200, 6500],
  "Burst pipe": [320, 850],
  "Leak detection": [350, 650],
  "Gas repair": [240, 580],
  "Gas installation": [380, 1400],
  "Leaking tap/toilet": [180, 380],
  Other: [180, 550],
};

const URGENCY_LABELS: Record<string, string> = {
  emergency: "Emergency — now",
  today: "Today / same-day",
  week: "This week",
  quote: "Just a quote",
};

function calculateIndicativeRange(lead: Lead) {
  const base = BASE_PRICING[lead.service || "Other"];
  if (!base) return "";

  let [low, high] = base;
  const answers = lead.answers || {};

  if (lead.service === "Blocked drain") {
    if (answers.fixture === "Outside drain") { low *= 1.2; high *= 1.4; }
    if (answers.fixture === "Multiple") { low *= 1.5; high *= 1.6; }
    if (answers.water_backup === "Yes") { low *= 1.15; high *= 1.25; }
  }
  if (lead.service === "Drain relining") {
    if (answers.length === "5-15m") { low *= 1.4; high *= 1.5; }
    if (answers.length === "15m+") { low *= 1.8; high *= 2.2; }
  }
  if (lead.service === "Burst pipe") {
    if (answers.location === "Wall/Ceiling") { low *= 1.3; high *= 1.5; }
    if (answers.location === "Under floor") { low *= 1.4; high *= 1.7; }
  }
  if (lead.service === "Gas installation") {
    if (answers.appliance === "Gas hot water") { low *= 1.2; high *= 1.4; }
    if (answers.appliance === "New line") { low *= 1.5; high *= 1.8; }
  }

  if (lead.property === "Commercial") { low *= 1.25; high *= 1.35; }
  if (lead.property === "Apartment" || lead.property === "Strata") { low *= 1.05; high *= 1.15; }

  if (lead.urgency === "emergency") { low += 120; high += 180; }
  else if (lead.urgency === "today") { low += 40; high += 80; }

  const round = (n: number) => Math.round(n / 10) * 10;
  return `$${round(low).toLocaleString("en-AU")} – $${round(high).toLocaleString("en-AU")} AUD`;
}

function formatAnswers(answers: Lead["answers"]) {
  return Object.entries(answers || {})
    .map(([k, v]) => `${k.replace(/_/g, " ")}: ${v}`)
    .join("\n");
}

function buildAnswersSummary(lead: Lead) {
  const readable = (lead.answers_readable || []).filter((a) => a.question || a.answer);
  if (readable.length) return readable.map((a) => `${a.question} ${a.answer}`.trim()).join(" · ");
  const fallback = formatAnswers(lead.answers);
  if (fallback) return fallback;
  if (!lead.service || lead.service === "Other") return "No extra questions (Something else selected)";
  return "";
}

function normalizeFieldName(value = "") {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}

function findCustomFieldId(fields: any[], candidates: string[], usedIds: Set<string>) {
  const normalizedCandidates = candidates.map(normalizeFieldName);

  // Pass 0: exact fieldKey "contact.<candidate>"
  for (const candidate of candidates) {
    const want = `contact.${candidate}`.toLowerCase();
    for (const field of fields) {
      if (usedIds.has(field.id)) continue;
      if (String(field?.fieldKey || "").toLowerCase() === want) return field.id;
    }
  }


  // Pass 1: exact match on name/fieldKey/key/label/placeholder
  for (const candidate of normalizedCandidates) {
    for (const field of fields) {
      if (usedIds.has(field.id)) continue;
      const searchable = [field?.name, field?.fieldKey, field?.key, field?.label, field?.placeholder]
        .filter(Boolean)
        .map((v) => normalizeFieldName(String(v)));
      if (searchable.some((v) => v === candidate)) return field.id;
    }
  }

  // Pass 2: fieldKey endsWith candidate (e.g. "contact.service" ends with "service")
  for (const candidate of normalizedCandidates) {
    for (const field of fields) {
      if (usedIds.has(field.id)) continue;
      const keys = [field?.fieldKey, field?.key]
        .filter(Boolean)
        .map((v) => normalizeFieldName(String(v)));
      if (keys.some((v) => v.endsWith(candidate))) return field.id;
    }
  }

  return undefined;
}

async function buildBuzzLinkCustomFields(apiKey: string, locationId: string, lead: Lead) {
  const res = await fetch(`${BUZZLINK_BASE}/locations/${locationId}/customFields`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      Version: BUZZLINK_VERSION,
      Accept: "application/json",
    },
  });

  if (!res.ok) {
    console.error(`BuzzLink custom field lookup failed [${res.status}]: ${await res.text()}`);
    return [];
  }

  const json = await res.json();
  const fields = json?.customFields || json?.fields || [];
  const answersText = buildAnswersSummary(lead);
  const values = [
    { candidates: ["suburb", "estimator_postcode", "postcode"], value: lead.suburb },
    { candidates: ["service_label", "estimator_service", "service", "service_type", "job_type"], value: lead.service },
    { candidates: ["urgency", "estimator_urgency", "timeframe", "when"], value: URGENCY_LABELS[lead.urgency] || lead.urgency },
    { candidates: ["property_type", "estimator_property_type", "property"], value: lead.property },
    { candidates: ["price_range", "estimator_price_range", "indicative_range", "indicative range", "estimate", "estimated_price"], value: calculateIndicativeRange(lead) },
    { candidates: ["answers_summary", "estimator_issue_details", "estimator_job_notes", "answers", "issue_details", "job_notes", "details", "notes"], value: answersText },
    { candidates: ["inquiry_message", "customer_message", "message"], value: lead.message?.trim() || "None provided" },
    { candidates: ["estimate_submitted_at"], value: new Date().toLocaleDateString("en-CA", { timeZone: "Australia/Melbourne" }) },
  ];

  const usedIds = new Set<string>();
  const result: { id: string; field_value: string }[] = [];
  const mappingTrace: { candidates: string[]; matchedId?: string; matchedKey?: string; value: string }[] = [];
  for (const { candidates, value } of values) {
    if (!value) continue;
    const id = findCustomFieldId(fields, candidates, usedIds);
    if (!id) {
      console.warn(`No BuzzLink custom field matched for candidates: ${candidates.join(", ")}`);
      mappingTrace.push({ candidates, value });
      continue;
    }
    usedIds.add(id);
    const matchedKey = fields.find((f: any) => f.id === id)?.fieldKey || fields.find((f: any) => f.id === id)?.name;
    result.push({ id, field_value: value });
    mappingTrace.push({ candidates, matchedId: id, matchedKey, value });
  }

  // Log the available fields so we can verify mapping when something is missing
  console.log(`BuzzLink fields available: ${fields.map((f: any) => f?.fieldKey || f?.name).join(", ")}`);
  console.log(`BuzzLink mapped: ${result.map((r) => r.id).join(", ")}`);
  console.log(`[estimator-submission] buzzlink_field_mapping ${JSON.stringify(mappingTrace)}`);
  return result;
}

async function postToBuzzLink(lead: Lead) {
  const apiKey = Deno.env.get("BUZZLINK_API_KEY");
  const locationId = Deno.env.get("BUZZLINK_LOCATION_ID");
  const workflowId = Deno.env.get("BUZZLINK_WORKFLOW_ID"); // optional

  if (!apiKey || !locationId) {
    throw new Error("BuzzLink credentials not configured");
  }

  const [firstName, ...rest] = lead.name.split(" ");
  const lastName = rest.join(" ") || "-";

  // "estimate-new" is the trigger tag for the BuzzLink workflow
  const tags = ["website-lead", "pricing-estimator", "estimate-new"];
  if (lead.urgency === "emergency") tags.push("emergency");
  if (lead.service) tags.push(lead.service.toLowerCase().replace(/\s+/g, "-"));

  // Build a readable note from all answers
  const answersText = formatAnswers(lead.answers);
  const customFields = await buildBuzzLinkCustomFields(apiKey, locationId, lead);
  const fullNote = [
    `Service: ${lead.service}`,
    `Property: ${lead.property}`,
    `Urgency: ${URGENCY_LABELS[lead.urgency] || lead.urgency}`,
    `Suburb: ${lead.suburb}`,
    `Indicative range: ${calculateIndicativeRange(lead)}`,
    answersText ? `\nDetails:\n${answersText}` : "",
    lead.message ? `\nNotes:\n${lead.message}` : "",
  ].filter(Boolean).join("\n");

  // 1. Upsert contact
  const contactPayload = {
    firstName,
    lastName,
    name: lead.name,
    email: lead.email,
    phone: lead.phone,
    locationId,
    address1: lead.suburb,
    city: lead.suburb,
    state: "VIC",
    country: "AU",
    source: lead.source,
    tags,
    ...(customFields.length ? { customFields } : {}),
  };

  const upsertRes = await fetch(`${BUZZLINK_BASE}/contacts/upsert`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      Version: BUZZLINK_VERSION,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(contactPayload),
  });

  const upsertText = await upsertRes.text();
  if (!upsertRes.ok) {
    throw new Error(`BuzzLink upsert failed [${upsertRes.status}]: ${upsertText}`);
  }
  const upsertJson = JSON.parse(upsertText);
  const contactId = upsertJson?.contact?.id || upsertJson?.id;
  if (!contactId) throw new Error("No contact id returned from BuzzLink");

  console.log(`BuzzLink contact upserted: ${contactId}; custom fields sent: ${customFields.length}`);
  console.log(`[estimator-submission] buzzlink_payload ${JSON.stringify({
    contactId,
    service: lead.service,
    urgency: URGENCY_LABELS[lead.urgency] || lead.urgency,
    property: lead.property,
    customFields,
  })}`);

  // 2. Add a note with the full estimate details
  const noteRes = await fetch(`${BUZZLINK_BASE}/contacts/${contactId}/notes`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      Version: BUZZLINK_VERSION,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({ body: fullNote }),
  });
  if (!noteRes.ok) console.error(`Note add failed [${noteRes.status}]: ${await noteRes.text()}`);

  // Workflow is auto-triggered by the "estimate-new" tag added above.
  // No explicit workflow API call needed.

  return { contactId };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  try {
    const body = await req.json();
    const parsed = LeadSchema.safeParse(body);
    if (!parsed.success) {
      return new Response(
        JSON.stringify({ error: "Invalid input", details: parsed.error.flatten().fieldErrors }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }
    const lead = parsed.data;

    console.log(`[estimator-submission] received ${JSON.stringify({
      source: lead.source,
      service: lead.service,
      urgency: lead.urgency,
      urgency_label: URGENCY_LABELS[lead.urgency] || lead.urgency,
      property: lead.property,
      suburb: lead.suburb,
      indicative_range: calculateIndicativeRange(lead),
      answer_keys: Object.keys(lead.answers || {}),
    })}`);

    // Save to DB (backup, never lose a lead)
    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
    );

    const summary = [
      `Service: ${lead.service}`,
      `Property: ${lead.property}`,
      `Urgency: ${lead.urgency}`,
      Object.entries(lead.answers || {}).map(([k, v]) => `${k}: ${v}`).join("\n"),
      lead.message ? `\nNotes: ${lead.message}` : "",
    ].filter(Boolean).join("\n");

    const { error: dbError } = await supabase.from("contact_enquiries").insert({
      name: lead.name,
      email: lead.email,
      phone: lead.phone,
      suburb: lead.suburb,
      service: lead.service,
      message: summary,
      source: lead.source,
    });
    if (dbError) console.error("DB insert error:", dbError);

    // Push to BuzzLink
    let buzzlinkResult: { contactId?: string; error?: string } = {};
    try {
      buzzlinkResult = await postToBuzzLink(lead);
    } catch (e) {
      console.error("BuzzLink push failed:", e);
      buzzlinkResult = { error: e instanceof Error ? e.message : "Unknown error" };
      // Don't fail the request — lead is saved in DB
    }

    return new Response(
      JSON.stringify({ success: true, buzzlink: buzzlinkResult }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } },
    );
  } catch (e) {
    console.error("submit-lead error:", e);
    return new Response(
      JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } },
    );
  }
});
