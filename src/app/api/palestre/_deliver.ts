/** Consegna di un contatto palestre ai servizi esterni configurati (Brevo, Supabase). Solo lato server. */
export interface FitDelivery {
  email: string;
  firstName: string;
  lastName: string;
  attributes: Record<string, string>;
  /** Riga per la tabella Supabase */
  row: Record<string, unknown>;
  table: string;
}

export async function deliver(d: FitDelivery, tag: string): Promise<string[]> {
  const delivered: string[] = [];
  if (process.env.BREVO_API_KEY) {
    try {
      const listId = Number(process.env.BREVO_LIST_ID);
      const res = await fetch("https://api.brevo.com/v3/contacts", {
        method: "POST",
        headers: { "api-key": process.env.BREVO_API_KEY, "content-type": "application/json", accept: "application/json" },
        body: JSON.stringify({
          email: d.email,
          updateEnabled: true,
          ...(Number.isFinite(listId) && listId > 0 ? { listIds: [listId] } : {}),
          attributes: { FIRSTNAME: d.firstName, LASTNAME: d.lastName, ...d.attributes },
        }),
      });
      if (res.ok || res.status === 204) delivered.push("brevo");
      else console.error(`[${tag}] brevo`, res.status, await res.text());
    } catch (err) {
      console.error(`[${tag}] brevo`, err);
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
