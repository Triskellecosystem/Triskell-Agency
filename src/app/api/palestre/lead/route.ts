import { NextResponse } from "next/server";
import { validateFitLead, type FitLead } from "@/lib/fitLead";

export const runtime = "nodejs";

/**
 * POST /api/palestre/lead — modulo opt-in della landing /palestre.
 *
 * Il contatto viene sempre scritto nei log di Vercel (Logs del progetto, riga "[palestre-lead]").
 * Se ci sono le variabili d'ambiente, viene anche inviato ai servizi:
 *   - Brevo:    BREVO_API_KEY (+ BREVO_LIST_ID facoltativo) → contatto creato/aggiornato nella lista
 *   - Supabase: SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY → riga nella tabella "fit_leads"
 * Un errore di un servizio esterno non blocca l'utente: il lead resta nei log e l'errore viene registrato.
 */
export async function POST(req: Request) {
  let body: Partial<FitLead>;
  try {
    body = (await req.json()) as Partial<FitLead>;
  } catch {
    return NextResponse.json({ ok: false, code: "invalid_json" }, { status: 400 });
  }

  // Honeypot: risposta "ok" senza fare nulla, così il bot non impara.
  if (body.website) return NextResponse.json({ ok: true });

  const errors = validateFitLead(body);
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, code: "validation", errors }, { status: 422 });

  const lead = {
    name: body.name!.trim(),
    gym: body.gym!.trim(),
    city: body.city!.trim(),
    email: body.email!.trim().toLowerCase(),
    phone: body.phone!.trim(),
    members: body.members!,
    source: "landing-palestre",
    page: req.headers.get("referer") ?? "",
    created_at: new Date().toISOString(),
  };
  console.info("[palestre-lead]", JSON.stringify(lead));

  const delivered: string[] = [];

  if (process.env.BREVO_API_KEY) {
    try {
      const [first, ...rest] = lead.name.split(/\s+/);
      const listId = Number(process.env.BREVO_LIST_ID);
      const res = await fetch("https://api.brevo.com/v3/contacts", {
        method: "POST",
        headers: { "api-key": process.env.BREVO_API_KEY, "content-type": "application/json", accept: "application/json" },
        body: JSON.stringify({
          email: lead.email,
          updateEnabled: true,
          ...(Number.isFinite(listId) && listId > 0 ? { listIds: [listId] } : {}),
          attributes: { FIRSTNAME: first, LASTNAME: rest.join(" "), PALESTRA: lead.gym, CITTA: lead.city, TELEFONO: lead.phone, ISCRITTI: lead.members },
        }),
      });
      if (res.ok || res.status === 204) delivered.push("brevo");
      else console.error("[palestre-lead] brevo", res.status, await res.text());
    } catch (err) {
      console.error("[palestre-lead] brevo", err);
    }
  }

  if (process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
    try {
      const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
      const res = await fetch(`${process.env.SUPABASE_URL}/rest/v1/fit_leads`, {
        method: "POST",
        headers: { apikey: key, authorization: `Bearer ${key}`, "content-type": "application/json", prefer: "return=minimal" },
        body: JSON.stringify(lead),
      });
      if (res.ok) delivered.push("supabase");
      else console.error("[palestre-lead] supabase", res.status, await res.text());
    } catch (err) {
      console.error("[palestre-lead] supabase", err);
    }
  }

  return NextResponse.json({ ok: true, delivered });
}
