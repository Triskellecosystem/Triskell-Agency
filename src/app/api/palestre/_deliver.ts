/** Consegna di un contatto palestre ai servizi esterni configurati (Brevo, Supabase). Solo lato server. */
export interface FitDelivery {
  email: string;
  firstName: string;
  lastName: string;
  attributes: Record<string, string>;
  /** Riga per la tabella Supabase */
  row: Record<string, unknown>;
  table: string;
  /** Email di avviso al team: oggetto e righe del testo */
  notify: { subject: string; lines: string[] };
}

const SENDER = { email: process.env.BREVO_SENDER_EMAIL || "mail@triskellecosystem.com", name: "Triskell Agency" };
const NOTIFY_TO = process.env.LEAD_NOTIFY_EMAIL || "mail@triskellecosystem.com";
const esc = (t: string) => t.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

export async function deliver(d: FitDelivery, tag: string): Promise<string[]> {
  const delivered: string[] = [];
  if (process.env.BREVO_API_KEY) {
    try {
      const listId = Number(process.env.BREVO_LIST_ID || 8); // 8 = Lista Contatti Optin Palestre (fa partire la sequenza di benvenuto)
      const create = (attributes: Record<string, string>) =>
        fetch("https://api.brevo.com/v3/contacts", {
          method: "POST",
          headers: { "api-key": process.env.BREVO_API_KEY!, "content-type": "application/json", accept: "application/json" },
          body: JSON.stringify({
            email: d.email,
            updateEnabled: true,
            ...(Number.isFinite(listId) && listId > 0 ? { listIds: [listId] } : {}),
            attributes,
          }),
        });
      let res = await create({ FIRSTNAME: d.firstName, LASTNAME: d.lastName, ...d.attributes });
      // se su Brevo mancano gli attributi personalizzati (PALESTRA, TELEFONO…), salva comunque il contatto con nome e cognome
      if (res.status === 400) {
        console.warn(`[${tag}] brevo attributi`, await res.text());
        res = await create({ FIRSTNAME: d.firstName, LASTNAME: d.lastName });
      }
      if (res.ok || res.status === 204) delivered.push("brevo");
      else console.error(`[${tag}] brevo`, res.status, await res.text());
    } catch (err) {
      console.error(`[${tag}] brevo`, err);
    }
    // email di avviso al team (mittente verificato su Brevo), con risposta diretta al contatto
    try {
      const res = await fetch("https://api.brevo.com/v3/smtp/email", {
        method: "POST",
        headers: { "api-key": process.env.BREVO_API_KEY, "content-type": "application/json", accept: "application/json" },
        body: JSON.stringify({
          sender: SENDER,
          to: [{ email: NOTIFY_TO, name: "Triskell Agency" }],
          replyTo: { email: d.email, name: `${d.firstName} ${d.lastName}`.trim() || d.email },
          subject: d.notify.subject,
          textContent: d.notify.lines.join("\n"),
          htmlContent: `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.5">${d.notify.lines.map((l) => (l ? esc(l) : "&nbsp;")).join("<br>")}</div>`,
        }),
      });
      if (res.ok) delivered.push("email");
      else console.error(`[${tag}] brevo email`, res.status, await res.text());
    } catch (err) {
      console.error(`[${tag}] brevo email`, err);
    }
  }
  if (process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
    try {
      const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
      const res = await fetch(`${process.env.SUPABASE_URL}/rest/v1/${d.table}`, {
        method: "POST",
        headers: { apikey: key, authorization: `Bearer ${key}`, "content-type": "application/json", prefer: "return=minimal" },
        body: JSON.stringify(d.row),
      });
      if (res.ok) delivered.push("supabase");
      else console.error(`[${tag}] supabase`, res.status, await res.text());
    } catch (err) {
      console.error(`[${tag}] supabase`, err);
    }
  }
  return delivered;
}
