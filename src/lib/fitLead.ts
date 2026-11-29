/** Modulo opt-in della landing palestre: campi, limiti e validazione condivisa tra client e API. */

export const FIT_MEMBERS = ["Meno di 100", "100–300", "300–600", "Più di 600"] as const;

export interface FitLead {
  name: string;
  gym: string;
  city: string;
  email: string;
  phone: string;
  members: string;
  consent: boolean;
  /** Honeypot: i bot lo compilano, gli umani non lo vedono. */
  website?: string;
}

export type FitLeadField = "name" | "gym" | "city" | "email" | "phone" | "members" | "consent";
export type FitLeadErrors = Partial<Record<FitLeadField, string>>;

export const FIT_LIMITS = { name: 80, gym: 100, city: 80, email: 120, phone: 24 } as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[\d\s().-]{6,24}$/;

export function validateFitLead(v: Partial<FitLead>): FitLeadErrors {
  const e: FitLeadErrors = {};
  const t = (s?: string) => (s ?? "").trim();
  if (!t(v.name) || t(v.name).length > FIT_LIMITS.name) e.name = "Scrivi nome e cognome";
  if (!t(v.gym) || t(v.gym).length > FIT_LIMITS.gym) e.gym = "Scrivi il nome della tua palestra";
  if (!t(v.city) || t(v.city).length > FIT_LIMITS.city) e.city = "Scrivi la città";
  if (!t(v.email)) e.email = "Scrivi la tua email";
  else if (!EMAIL_RE.test(t(v.email)) || t(v.email).length > FIT_LIMITS.email) e.email = "Questa email non sembra valida";
  if (!t(v.phone)) e.phone = "Scrivi il tuo numero";
  else if (!PHONE_RE.test(t(v.phone)) || t(v.phone).replace(/\D/g, "").length < 6) e.phone = "Questo numero non sembra valido";
  if (!v.members || !(FIT_MEMBERS as readonly string[]).includes(v.members)) e.members = "Scegli una fascia";
  if (!v.consent) e.consent = "Serve il consenso per ricontattarti";
  return e;
}

/** Dove porta il modulo dopo l'invio: la pagina con la VSL. */
export const FIT_VSL_PATH = "/palestre/video";
/** Video YouTube (non in elenco) della VSL. */
export const FIT_VSL_YOUTUBE_ID = "3Zy9UmT1oPw";

/** Dati del contatto ricordati nella sessione del browser, per collegare le pagine del flusso (popup → video → questionario). */
export interface FitLocalLead {
  firstName?: string;
  lastName?: string;
  gym?: string;
  city?: string;
  email?: string;
  phone?: string;
  /** Ha già aperto la pagina della VSL */
  sawVideo?: boolean;
}
const LOCAL_KEY = "fit-lead";

export function readFitLocal(): FitLocalLead {
  try {
    const raw = sessionStorage.getItem(LOCAL_KEY);
    if (!raw) return {};
    const v = JSON.parse(raw) as FitLocalLead & { name?: string };
    // compatibilità con la versione precedente ({ name, gym })
    if (v.name && !v.firstName) v.firstName = v.name;
    return v;
  } catch {
    return {};
  }
}

export function saveFitLocal(patch: FitLocalLead) {
  try {
    sessionStorage.setItem(LOCAL_KEY, JSON.stringify({ ...readFitLocal(), ...patch }));
  } catch {}
}
