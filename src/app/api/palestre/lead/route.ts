import { NextResponse } from "next/server";
import { validateFitLead, type FitLead } from "@/lib/fitLead";
import { deliver } from "../_deliver";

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

  const [first, ...rest] = lead.name.split(/\s+/);
  const delivered = await deliver(
    {
      email: lead.email,
      firstName: first ?? "",
      lastName: rest.join(" "),
      attributes: { PALESTRA: lead.gym, CITTA: lead.city, TELEFONO: lead.phone, ISCRITTI: lead.members },
      table: "fit_leads",
      row: lead,
      notify: {
        subject: `Nuovo contatto palestre: ${lead.name} (${lead.gym}, ${lead.city})`,
        lines: [
          "Nuova richiesta di call dalla landing palestre (popup opt-in).",
          "",
          `Nome: ${lead.name}`,
          `Palestra: ${lead.gym}`,
          `Città: ${lead.city}`,
          `Telefono: ${lead.phone}`,
          `Email: ${lead.email}`,
          `Iscritti attivi: ${lead.members}`,
          "",
          "Rispondi a questa email per scrivergli direttamente.",
        ],
      },
    },
    "palestre-lead",
  );

  return NextResponse.json({ ok: true, delivered });
}
