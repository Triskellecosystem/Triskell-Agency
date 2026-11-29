/**
 * Questionario per titolari di palestre, centri wellness, studi e personal trainer.
 * Domande, risposte e validazione dei contatti: condivise tra la pagina e l'invio (Vercel e Lovable).
 */

export interface QuizOption {
  id: string;
  label: string;
  hint?: string;
}

export interface QuizQuestion {
  id: string;
  title: string;
  sub?: string;
  /** "multi": si possono scegliere più risposte (con pulsante Continua). */
  type: "single" | "multi";
  /** Mostra la scelta "Altro" con un campo per scrivere. */
  other?: boolean;
  /** Le opzioni possono dipendere dalle risposte precedenti. */
  options: QuizOption[] | ((a: QuizAnswers) => QuizOption[]);
}

export interface QuizAnswer {
  values: string[];
  other?: string;
}
export type QuizAnswers = Record<string, QuizAnswer>;

const OWNER_KINDS: QuizOption[] = [
  { id: "palestra", label: "Palestra" },
  { id: "wellness", label: "Centro wellness o SPA" },
  { id: "polifunzionale", label: "Studio polifunzionale" },
  { id: "functional", label: "Box functional o CrossFit" },
  { id: "ems", label: "Centro EMS o tecnologie (Vacutherm, criocamera…)" },
  { id: "discipline", label: "Studio pilates, yoga o danza" },
  { id: "estetico", label: "Centro estetico con area fitness" },
];
const PT_KINDS: QuizOption[] = [
  { id: "in-palestra", label: "Lavoro in una o più palestre" },
  { id: "studio-privato", label: "Ho un mio studio privato" },
  { id: "domicilio", label: "A domicilio o all'aperto" },
  { id: "online", label: "Coaching online" },
  { id: "gruppi", label: "Corsi e lezioni di gruppo" },
];

export const QUIZ: QuizQuestion[] = [
  {
    id: "sede",
    title: "Dove lavori?",
    type: "single",
    other: true,
    options: [
      { id: "fisica", label: "In una sede fisica" },
      { id: "online", label: "Online" },
      { id: "entrambi", label: "Tutte e due" },
    ],
  },
  {
    id: "ruolo",
    title: "Chi sei?",
    type: "single",
    other: true,
    options: [
      { id: "titolare", label: "Titolare di palestra o centro" },
      { id: "pt", label: "Personal trainer" },
      { id: "imprenditore", label: "Imprenditore del fitness e del benessere", hint: "più sedi o più attività" },
    ],
  },
  {
    id: "attivita",
    title: "Che tipo di attività è?",
    sub: "Puoi sceglierne più di una.",
    type: "multi",
    other: true,
    options: (a) => (a.ruolo?.values[0] === "pt" ? PT_KINDS : OWNER_KINDS),
  },
  {
    id: "clienti",
    title: "Quanti clienti o iscritti attivi hai oggi?",
    type: "single",
    options: [
      { id: "<50", label: "Meno di 50" },
      { id: "50-150", label: "Da 50 a 150" },
      { id: "150-400", label: "Da 150 a 400" },
      { id: ">400", label: "Più di 400" },
    ],
  },
  {
    id: "social",
    title: "Hai già dei profili social avviati?",
    type: "single",
    other: true,
    options: [
      { id: "costanti", label: "Sì, e pubblichiamo con costanza" },
      { id: "poco", label: "Sì, ma li aggiorniamo poco" },
      { id: "no", label: "No, non ancora" },
    ],
  },
  {
    id: "campagne",
    title: "Hai mai fatto campagne pubblicitarie?",
    sub: "Per esempio su Instagram, Facebook o Google.",
    type: "single",
    other: true,
    options: [
      { id: "io", label: "Sì, le gestisco io" },
      { id: "agenzia", label: "Sì, con un'agenzia o un freelance" },
      { id: "no", label: "No, mai" },
    ],
  },
  {
    id: "sito",
    title: "Hai un sito web?",
    type: "single",
    other: true,
    options: [
      { id: "ok", label: "Sì, e funziona bene" },
      { id: "rifare", label: "Sì, ma va rifatto" },
      { id: "no", label: "No" },
    ],
  },
  {
    id: "problema",
    title: "Qual è oggi il problema più grande?",
    sub: "Puoi sceglierne più di uno.",
    type: "multi",
    other: true,
    options: [
      { id: "contatti", label: "Arrivano pochi contatti nuovi" },
      { id: "conversione", label: "I contatti non si iscrivono" },
      { id: "stagionalita", label: "Mesi lenti dopo gennaio e settembre" },
      { id: "tempo", label: "Non ho tempo per social e pubblicità" },
      { id: "concorrenza", label: "Concorrenza e catene low cost" },
      { id: "rinnovi", label: "I clienti non rinnovano" },
    ],
  },
  {
    id: "obiettivo",
    title: "Cosa vuoi ottenere nei prossimi 6 mesi?",
    type: "single",
    other: true,
    options: [
      { id: "iscritti", label: "Più iscritti o clienti" },
      { id: "premium", label: "Vendere pacchetti e servizi premium" },
      { id: "online", label: "Lanciare o far crescere l'online" },
      { id: "sede", label: "Aprire una nuova sede" },
    ],
  },
  {
    id: "budget_servizio",
    title: "Quanto vorresti investire ogni mese per il servizio?",
    sub: "Gestione, contenuti, campagne e strategia: il nostro lavoro.",
    type: "single",
    options: [
      { id: "fino-500", label: "Fino a 500 €" },
      { id: "500-1000", label: "Da 500 a 1.000 €" },
      { id: "1000-1500", label: "Da 1.000 a 1.500 €" },
      { id: "1500-2000", label: "Da 1.500 a 2.000 €" },
      { id: "oltre-2000", label: "Oltre 2.000 €" },
    ],
  },
  {
    id: "budget_ads",
    title: "E quanto di budget pubblicitario al mese?",
    sub: "Quello che va direttamente a Meta o Google per mostrare gli annunci.",
    type: "single",
    options: [
      { id: "fino-300", label: "Fino a 300 €" },
      { id: "300-600", label: "Da 300 a 600 €" },
      { id: "600-1000", label: "Da 600 a 1.000 €" },
      { id: "oltre-1000", label: "Oltre 1.000 €" },
    ],
  },
  {
    id: "tempi",
    title: "Quando vorresti partire?",
    type: "single",
    options: [
      { id: "subito", label: "Subito" },
      { id: "1-mese", label: "Entro un mese" },
      { id: "3-mesi", label: "Entro 3 mesi" },
      { id: "valuto", label: "Sto solo valutando" },
    ],
  },
];

export const OTHER_ID = "altro";

export function optionsOf(q: QuizQuestion, a: QuizAnswers): QuizOption[] {
  return typeof q.options === "function" ? q.options(a) : q.options;
}

/** Testo leggibile di una risposta (per email, CRM e database). */
export function answerText(q: QuizQuestion, a: QuizAnswers): string {
  const ans = a[q.id];
  if (!ans) return "—";
  const opts = optionsOf(q, a);
  const labels = ans.values.map((v) => (v === OTHER_ID ? `Altro: ${ans.other?.trim() || "—"}` : (opts.find((o) => o.id === v)?.label ?? v)));
  return labels.join(", ") || "—";
}

export interface QuizContact {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  business: string;
  consent: boolean;
  /** Honeypot */
  website?: string;
}
export type QuizContactField = "firstName" | "lastName" | "phone" | "email" | "business" | "consent";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[\d\s().-]{6,24}$/;

export function validateQuizContact(c: Partial<QuizContact>): Partial<Record<QuizContactField, string>> {
  const e: Partial<Record<QuizContactField, string>> = {};
  const t = (s?: string) => (s ?? "").trim();
  if (!t(c.firstName) || t(c.firstName).length > 60) e.firstName = "Scrivi il tuo nome";
  if (!t(c.lastName) || t(c.lastName).length > 60) e.lastName = "Scrivi il tuo cognome";
  if (!t(c.phone)) e.phone = "Scrivi il tuo numero";
  else if (!PHONE_RE.test(t(c.phone)) || t(c.phone).replace(/\D/g, "").length < 6) e.phone = "Questo numero non sembra valido";
  if (!t(c.email)) e.email = "Scrivi la tua email";
  else if (!EMAIL_RE.test(t(c.email)) || t(c.email).length > 120) e.email = "Questa email non sembra valida";
  if (t(c.business).length > 100) e.business = "Massimo 100 caratteri";
  if (!c.consent) e.consent = "Serve il consenso per ricontattarti";
  return e;
}

/** Controlla che ogni domanda abbia una risposta valida (lato server). */
export function validateQuizAnswers(a: QuizAnswers): string | null {
  for (const q of QUIZ) {
    const ans = a?.[q.id];
    if (!ans || !Array.isArray(ans.values) || ans.values.length === 0) return `manca la risposta "${q.id}"`;
    const ids = new Set(optionsOf(q, a).map((o) => o.id));
    if (q.other) ids.add(OTHER_ID);
    if (ans.values.some((v) => !ids.has(v))) return `risposta non valida "${q.id}"`;
    if (q.type === "single" && ans.values.length > 1) return `una sola risposta per "${q.id}"`;
    if (ans.values.includes(OTHER_ID) && !(ans.other ?? "").trim()) return `"Altro" senza testo in "${q.id}"`;
    if ((ans.other ?? "").length > 300) return `testo troppo lungo in "${q.id}"`;
  }
  return null;
}

/** Riepilogo in testo semplice: una riga per domanda. */
export function quizSummary(a: QuizAnswers): string {
  return QUIZ.map((q) => `${q.title} ${answerText(q, a)}`).join("\n");
}

export const FIT_QUIZ_PATH = "/palestre/questionario";
