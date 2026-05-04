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
});

const BUZZLINK_BASE = "https://services.leadconnectorhq.com";
const BUZZLINK_VERSION = "2021-07-28";

async function postToBuzzLink(lead: z.infer<typeof LeadSchema>) {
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
  const answersText = Object.entries(lead.answers || {})
    .map(([k, v]) => `${k}: ${v}`)
    .join("\n");
  const fullNote = [
    `Service: ${lead.service}`,
    `Property: ${lead.property}`,
    `Urgency: ${lead.urgency}`,
    `Suburb: ${lead.suburb}`,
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

  // 2. Add a note with the full estimate details
  await fetch(`${BUZZLINK_BASE}/contacts/${contactId}/notes`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      Version: BUZZLINK_VERSION,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({ body: fullNote, userId: contactId }),
  }).catch((e) => console.error("Note add failed:", e));

  // 3. Trigger workflow (Pricing Estimator) if configured
  if (workflowId) {
    const wfRes = await fetch(
      `${BUZZLINK_BASE}/contacts/${contactId}/workflow/${workflowId}`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          Version: BUZZLINK_VERSION,
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({}),
      },
    );
    if (!wfRes.ok) {
      const t = await wfRes.text();
      console.error(`Workflow trigger failed [${wfRes.status}]: ${t}`);
    }
  }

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
