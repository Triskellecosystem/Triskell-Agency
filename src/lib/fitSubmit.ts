/**
 * Invio dei moduli della landing palestre (opt-in e questionario).
 * Sul sito Next.js passano dalle API route; nella copia Lovable questo file è sostituito da una versione
 * che salva nel database (vedi scripts/sync-from-vercel.mjs del repo Lovable, LOVABLE_ONLY).
 */
import type { FitLead } from "@/lib/fitLead";
import type { QuizAnswers, QuizContact } from "@/lib/fitQuiz";

async function post(url: string, body: unknown) {
  const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  if (!res.ok) throw new Error(String(res.status));
}

export function sendFitLead(lead: FitLead) {
  return post("/api/palestre/lead", lead);
}

export function sendFitQuiz(answers: QuizAnswers, contact: QuizContact) {
  return post("/api/palestre/questionario", { answers, contact });
}
