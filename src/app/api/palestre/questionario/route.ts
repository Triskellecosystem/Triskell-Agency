import { NextResponse } from "next/server";
import { QUIZ, answerText, quizSummary, validateQuizAnswers, validateQuizContact, type QuizAnswers, type QuizContact } from "@/lib/fitQuiz";
import { deliver } from "../_deliver";

export const runtime = "nodejs";

/**
 * POST /api/palestre/questionario — questionario per palestre e personal trainer.
 * Sempre nei log di Vercel (riga "[palestre-quiz]"); inoltre Brevo/Supabase se configurati (vedi .env.example).
 */
export async function POST(req: Request) {
  let body: { answers?: QuizAnswers; contact?: Partial<QuizContact> };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, code: "invalid_json" }, { status: 400 });
  }
  const c = body.contact ?? {};
  if (c.website) return NextResponse.json({ ok: true });
  const errors = validateQuizContact(c);
  const bad = validateQuizAnswers(body.answers ?? {});
  if (Object.keys(errors).length || bad) return NextResponse.json({ ok: false, code: "validation", errors, answers: bad }, { status: 422 });

  const a = body.answers!;
  const contact = {
    firstName: c.firstName!.trim(),
    lastName: c.lastName!.trim(),
    phone: c.phone!.trim(),
    email: c.email!.trim().toLowerCase(),
    business: (c.business ?? "").trim(),
  };
  const answers = Object.fromEntries(QUIZ.map((q) => [q.id, answerText(q, a)]));
  const record = { ...contact, answers, source: "questionario-palestre", created_at: new Date().toISOString() };
  console.info("[palestre-quiz]", JSON.stringify(record));

  const delivered = await deliver(
    {
      email: contact.email,
      firstName: contact.firstName,
      lastName: contact.lastName,
      attributes: {
        TELEFONO: contact.phone,
        PALESTRA: contact.business,
        RUOLO: answers.ruolo ?? "",
        BUDGET_SERVIZIO: answers.budget_servizio ?? "",
        BUDGET_ADS: answers.budget_ads ?? "",
        QUESTIONARIO: quizSummary(a).slice(0, 2000),
      },
      table: "fit_quiz",
      row: { ...contact, answers: a, summary: quizSummary(a), source: "questionario-palestre" },
      notify: {
        subject: `Nuovo questionario palestre: ${contact.firstName} ${contact.lastName}${contact.business ? ` (${contact.business})` : ""}`,
        lines: [
          "Nuovo questionario compilato su /palestre/questionario.",
          "",
          `Nome: ${contact.firstName} ${contact.lastName}`,
          `Attività: ${contact.business || "—"}`,
          `Telefono: ${contact.phone}`,
          `Email: ${contact.email}`,
          "",
          ...QUIZ.map((q) => `${q.title} ${answers[q.id] ?? "—"}`),
          "",
          "Rispondi a questa email per scrivergli direttamente.",
        ],
      },
    },
    "palestre-quiz",
  );
  return NextResponse.json({ ok: true, delivered });
}
