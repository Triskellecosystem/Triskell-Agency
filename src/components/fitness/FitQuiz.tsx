"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { site } from "@/content/site";
import { FIT_VSL_PATH, readFitLocal, saveFitLocal } from "@/lib/fitLead";
import { sendFitQuiz } from "@/lib/fitSubmit";
import {
  OTHER_ID,
  QUIZ,
  optionsOf,
  validateQuizContact,
  type QuizAnswers,
  type QuizContact,
  type QuizContactField,
} from "@/lib/fitQuiz";

const N = QUIZ.length;
const EMPTY_CONTACT: QuizContact = { firstName: "", lastName: "", phone: "", email: "", business: "", consent: false, website: "" };
const KEYS = "123456789";

/** WhatsApp con il messaggio già scritto dopo il questionario. */
function waAfterQuiz(c: QuizContact) {
  const who = [c.firstName.trim(), c.business.trim() ? `di ${c.business.trim()}` : ""].filter(Boolean).join(" ");
  const text = `Ciao Triskell! Sono ${who || "…"}. Ho compilato il questionario e vorrei fissare la call gratuita di 30 minuti. Sono libero:`;
  return `${site.brand.whatsapp}?text=${encodeURIComponent(text)}`;
}

/**
 * Questionario a schermate per titolari di palestre e personal trainer.
 * step -1 = introduzione · 0..N-1 = domande · N = contatti · N+1 = grazie.
 * `embedded`: dentro la pagina della VSL (sotto la prenotazione della call). I tasti 1–9/Invio funzionano solo
 * quando il questionario è sullo schermo, la pagina non scorre da sola al caricamento e "Rivedi il video" torna su.
 */
export function FitQuiz({ embedded = false }: { embedded?: boolean }) {
  const [step, setStep] = useState(-1);
  const [dir, setDir] = useState<1 | -1>(1);
  const [answers, setAnswers] = useState<QuizAnswers>({});
  const [contact, setContact] = useState<QuizContact>(EMPTY_CONTACT);
  const [errors, setErrors] = useState<Partial<Record<QuizContactField, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const otherRef = useRef<HTMLTextAreaElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const topRef = useRef<HTMLDivElement>(null);
  const [sawVideo, setSawVideo] = useState(embedded);
  const moved = useRef(false);

  // Se arriva dal popup o dalla VSL, nome e contatti sono già compilati.
  useEffect(() => {
    const l = readFitLocal();
    /* eslint-disable react-hooks/set-state-in-effect */
    setSawVideo(embedded || !!l.sawVideo);
    setContact((c) => ({
      ...c,
      firstName: c.firstName || l.firstName || "",
      lastName: c.lastName || l.lastName || "",
      phone: c.phone || l.phone || "",
      email: c.email || l.email || "",
      business: c.business || [l.gym, l.city].filter(Boolean).join(", "),
    }));
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [embedded]);

  const q = step >= 0 && step < N ? QUIZ[step] : null;
  const opts = useMemo(() => (q ? optionsOf(q, answers) : []), [q, answers]);
  const ans = q ? answers[q.id] : undefined;
  const otherOn = !!ans?.values.includes(OTHER_ID);
  const canNext = !!q && !!ans && ans.values.length > 0 && (!otherOn || !!ans.other?.trim());

  const go = useCallback((to: number) => {
    if (timer.current) clearTimeout(timer.current);
    setDir(to > step ? 1 : -1);
    setStep(to);
  }, [step]);

  useEffect(() => {
    // nella pagina della VSL non spostare la pagina al caricamento, solo quando si cambia domanda
    if (embedded && !moved.current) { moved.current = true; return; }
    topRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [step, embedded]);

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const pick = (id: string) => {
    if (!q) return;
    setAnswers((prev) => {
      const cur = prev[q.id] ?? { values: [] };
      let values: string[];
      if (q.type === "multi") values = cur.values.includes(id) ? cur.values.filter((v) => v !== id) : [...cur.values, id];
      else values = [id];
      const next: QuizAnswers = { ...prev, [q.id]: { values, other: cur.other } };
      if (q.id === "ruolo" && cur.values[0] !== id) delete next.attivita; // le attività dipendono dal ruolo
      return next;
    });
    if (id === OTHER_ID) {
      setTimeout(() => otherRef.current?.focus(), 60);
    } else if (q.type === "single") {
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => go(step + 1), 320);
    }
  };

  const setOther = (text: string) => {
    if (!q) return;
    setAnswers((prev) => ({ ...prev, [q.id]: { values: prev[q.id]?.values ?? [OTHER_ID], other: text.slice(0, 300) } }));
  };

  // tasti: 1-9 sceglie, Invio va avanti, Esc/← torna indietro
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (embedded) {
        const r = topRef.current?.getBoundingClientRect();
        if (!r || r.top > window.innerHeight * 0.6 || r.bottom < window.innerHeight * 0.4) return;
      }
      if (step === -1 && e.key === "Enter") { e.preventDefault(); go(0); return; }
      if (!q) return;
      const all = [...opts.map((o) => o.id), ...(q.other ? [OTHER_ID] : [])];
      const k = KEYS.indexOf(e.key);
      if (k >= 0 && k < all.length) { e.preventDefault(); pick(all[k]!); }
      else if (e.key === "Enter" && canNext) { e.preventDefault(); go(step + 1); }
      else if (e.key === "Backspace" && step > 0) { e.preventDefault(); go(step - 1); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const setC = <K extends keyof QuizContact>(k: K, v: QuizContact[K]) => {
    const next = { ...contact, [k]: v };
    setContact(next);
    if (Object.keys(errors).length) setErrors(validateQuizContact(next));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    const found = validateQuizContact(contact);
    setErrors(found);
    const first = (["firstName", "lastName", "phone", "email", "business", "consent"] as QuizContactField[]).find((f) => found[f]);
    if (first) {
      document.querySelector<HTMLElement>(`[name="q-${first}"]`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      await sendFitQuiz(answers, contact);
      saveFitLocal({ firstName: contact.firstName.trim(), lastName: contact.lastName.trim(), email: contact.email.trim(), phone: contact.phone.trim(), gym: contact.business.trim() || undefined });
      setStatus("idle");
      go(N + 1);
    } catch {
      setStatus("error");
    }
  };

  const progress = step < 0 ? 0 : Math.min(1, (step + (step >= N ? 1 : 0)) / (N + 1));
  const anim = dir === 1 ? "fit-quiz-in" : "fit-quiz-back";

  const field = (f: Exclude<QuizContactField, "consent">, label: string, props: React.InputHTMLAttributes<HTMLInputElement>) => (
    <label className="block">
      <span className="mb-1.5 block text-[0.75rem] font-bold uppercase tracking-[0.12em] text-white/70">{label}</span>
      <input
        name={`q-${f}`}
        value={contact[f]}
        onChange={(e) => setC(f, e.target.value)}
        aria-invalid={!!errors[f]}
        className={`fit-input ${errors[f] ? "fit-input--err" : ""}`}
        {...props}
      />
      <span role={errors[f] ? "alert" : undefined} className="fit-err">{errors[f]}</span>
    </label>
  );

  return (
    <div ref={topRef} className="fit-quiz relative mx-auto w-full max-w-3xl scroll-mt-24">
      {/* avanzamento */}
      {step >= 0 && step <= N && (
        <div className="mb-6">
          <div className="flex items-center justify-between text-[0.75rem] font-bold uppercase tracking-[0.16em]">
            <span className="text-fit-300">{step < N ? `Domanda ${step + 1} di ${N}` : "Ultimo passo"}</span>
            <span className="text-white/50">{Math.round(progress * 100)}%</span>
          </div>
          <div className="fit-quiz-bar mt-2 h-2 overflow-hidden rounded-full" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress * 100)}>
            <span style={{ transform: `scaleX(${progress})` }} />
          </div>
        </div>
      )}

      <div key={step} className={`fit-answer relative overflow-hidden rounded-3xl p-6 sm:p-10 ${anim}`}>
        {/* INTRO */}
        {step === -1 && (
          <div className="text-center">
            <p className="fit-kicker inline-flex items-center gap-2 rounded-md px-2.5 py-1 text-[0.6875rem] font-bold uppercase tracking-[0.2em]">
              <span className="h-1.5 w-1.5 rounded-sm bg-fit-300 shadow-[0_0_8px_#a6ff00]" />{embedded ? "Prima della call · 2 minuti" : "Questionario · 2 minuti"}
            </p>
            {embedded ? (
              <h2 id="vsl-quiz" className="fit-h mx-auto mt-5 max-w-2xl text-[clamp(1.75rem,1.2rem+2.2vw,3rem)] leading-[1] text-white">
                Arriva alla call <span className="fit-glow">già preparato</span>
              </h2>
            ) : (
              <h1 className="fit-h mx-auto mt-5 max-w-2xl text-[clamp(2rem,1.3rem+3vw,3.75rem)] leading-[0.95] text-white">
                Scopri cosa serve alla tua attività per avere <span className="fit-glow">più clienti</span>
              </h1>
            )}
            <p className="mx-auto mt-5 max-w-xl text-[1.0625rem] leading-relaxed text-white/70">
              {embedded
                ? `Rispondi a ${N} domande veloci su palestra, budget e obiettivi: così nella call andiamo dritti al punto e ti diciamo con sincerità se e come possiamo aiutarti.`
                : `${N} domande veloci su palestra, studio o attività da personal trainer. Poi ti diciamo con sincerità se e come possiamo aiutarti.`}
            </p>
            <button type="button" onClick={() => go(0)} className="fit-btn fit-btn--pulse mt-8">
              Inizia il questionario <Icon name="arrow-right" className="h-5 w-5" strokeWidth={2.4} />
            </button>
            <ul className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2 text-[0.875rem] text-white/60">
              {["Per titolari e personal trainer", "Nessun impegno", "Risposta entro 24 ore"].map((x) => (
                <li key={x} className="flex items-center gap-1.5"><Icon name="check" className="h-4 w-4 text-fit-300" strokeWidth={3} />{x}</li>
              ))}
            </ul>
          </div>
        )}

        {/* DOMANDA */}
        {q && (
          <div>
            <h2 className="fit-h text-[clamp(1.6rem,1.1rem+2vw,2.6rem)] leading-[1] text-white">{q.title}</h2>
            {q.sub && <p className="mt-3 text-[0.9375rem] text-white/60">{q.sub}</p>}
            <ul className={`mt-7 grid gap-2.5 ${opts.length + (q.other ? 1 : 0) > 4 ? "sm:grid-cols-2" : ""}`} role={q.type === "multi" ? "group" : "radiogroup"} aria-label={q.title}>
              {[...opts, ...(q.other ? [{ id: OTHER_ID, label: "Altro", hint: "scrivi tu" }] : [])].map((o, i) => {
                const on = !!ans?.values.includes(o.id);
                return (
                  <li key={o.id}>
                    <button
                      type="button"
                      role={q.type === "multi" ? "checkbox" : "radio"}
                      aria-checked={on}
                      onClick={() => pick(o.id)}
                      className={`fit-opt group flex w-full items-center gap-3.5 rounded-2xl px-4 py-3.5 text-left ${on ? "fit-opt--on" : ""}`}
                    >
                      <span className="fit-opt-key grid h-8 w-8 shrink-0 place-items-center rounded-lg font-mono text-[0.8125rem] font-bold">
                        {on ? <Icon name="check" className="h-4 w-4" strokeWidth={3.2} /> : i + 1}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[1rem] font-bold leading-snug">{o.label}</span>
                        {o.hint && <span className="mt-0.5 block text-[0.8125rem] opacity-70">{o.hint}</span>}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
            {otherOn && (
              <label className="mt-4 block">
                <span className="mb-1.5 block text-[0.75rem] font-bold uppercase tracking-[0.12em] text-white/70">Scrivi la tua risposta</span>
                <textarea
                  ref={otherRef}
                  rows={2}
                  maxLength={300}
                  value={ans?.other ?? ""}
                  onChange={(e) => setOther(e.target.value)}
                  onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey && canNext) { e.preventDefault(); go(step + 1); } }}
                  placeholder="Raccontaci in due parole…"
                  className="fit-input h-auto resize-none py-3"
                />
              </label>
            )}
            <div className="mt-8 flex items-center justify-between gap-3">
              <button type="button" onClick={() => go(step - 1)} className="inline-flex items-center gap-1.5 rounded-lg px-2 py-2 text-[0.875rem] font-semibold text-white/60 transition-colors hover:text-white">
                <Icon name="chevron-left" className="h-4 w-4" strokeWidth={2.6} /> Indietro
              </button>
              {(q.type === "multi" || otherOn || ans) && (
                <button type="button" disabled={!canNext} onClick={() => go(step + 1)} className="fit-btn fit-btn--sm disabled:pointer-events-none disabled:opacity-40">
                  Continua <Icon name="arrow-right" className="h-4 w-4" strokeWidth={2.6} />
                </button>
              )}
            </div>
            <p className="mt-4 hidden text-center text-[0.75rem] text-white/35 sm:block">Suggerimento: usa i tasti 1–{Math.min(9, opts.length + (q.other ? 1 : 0))} e Invio</p>
          </div>
        )}

        {/* CONTATTI */}
        {step === N && (
          <form onSubmit={submit} noValidate>
            <h2 className="fit-h text-[clamp(1.6rem,1.1rem+2vw,2.6rem)] leading-[1] text-white">
              Ultimo passo: <span className="fit-glow">dove ti contattiamo?</span>
            </h2>
            <p className="mt-3 text-[0.9375rem] text-white/60">Guardiamo le tue risposte e ti richiamiamo entro 24 ore per la call gratuita di 30 minuti.</p>
            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {field("firstName", "Nome", { autoComplete: "given-name", placeholder: "Mario", maxLength: 60 })}
              {field("lastName", "Cognome", { autoComplete: "family-name", placeholder: "Rossi", maxLength: 60 })}
              {field("phone", "Telefono / WhatsApp", { type: "tel", inputMode: "tel", autoComplete: "tel", placeholder: "+39 333 123 4567", maxLength: 24 })}
              {field("email", "Email", { type: "email", inputMode: "email", autoComplete: "email", placeholder: "nome@palestra.it", maxLength: 120 })}
            </div>
            <div className="mt-3">{field("business", "Nome della palestra o attività (facoltativo)", { autoComplete: "organization", placeholder: "Fit Club, Lecco", maxLength: 100 })}</div>
            <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <input type="text" tabIndex={-1} autoComplete="off" value={contact.website} onChange={(e) => setC("website", e.target.value)} />
            </div>
            <label className="mt-4 flex cursor-pointer items-start gap-2.5 text-[0.8125rem] leading-snug text-white/70">
              <input type="checkbox" name="q-consent" checked={contact.consent} onChange={(e) => setC("consent", e.target.checked)} className="peer sr-only" />
              <span aria-hidden="true" className={`fit-check ${contact.consent ? "fit-check--on" : ""} ${errors.consent ? "fit-check--err" : ""}`}>
                <Icon name="check" className="h-3.5 w-3.5" strokeWidth={3.2} />
              </span>
              <span>
                Accetto di essere ricontattato per la call gratuita e ho letto l&apos;{" "}
                <a href="/privacy" target="_blank" rel="noopener" className="text-fit-300 underline underline-offset-4" onClick={(e) => e.stopPropagation()}>informativa privacy</a>.
              </span>
            </label>
            <span role={errors.consent ? "alert" : undefined} className="fit-err">{errors.consent}</span>
            {status === "error" && (
              <p role="alert" className="mt-4 flex items-start gap-2.5 rounded-xl border border-fit-300/40 bg-fit-300/10 p-3 text-[0.875rem] text-white">
                <Icon name="alert" className="mt-0.5 h-4 w-4 shrink-0 text-fit-300" /> Invio non riuscito: riprova tra un attimo o scrivici su WhatsApp.
              </p>
            )}
            <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
              <button type="button" onClick={() => go(N - 1)} className="inline-flex items-center gap-1.5 rounded-lg px-2 py-2 text-[0.875rem] font-semibold text-white/60 transition-colors hover:text-white">
                <Icon name="chevron-left" className="h-4 w-4" strokeWidth={2.6} /> Indietro
              </button>
              <button type="submit" disabled={status === "sending"} className="fit-btn fit-btn--pulse disabled:opacity-70">
                <Icon name={status === "sending" ? "loader" : "send"} className={`h-5 w-5 ${status === "sending" ? "animate-spin" : ""}`} strokeWidth={2.4} />
                {status === "sending" ? "Invio in corso…" : "Invia le risposte"}
              </button>
            </div>
          </form>
        )}

        {/* GRAZIE */}
        {step === N + 1 && (
          <div className="text-center" role="status">
            <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-fit-300 text-black shadow-[0_0_50px_rgb(166_255_0/0.7)]">
              <Icon name="check" className="h-10 w-10" strokeWidth={3} />
            </span>
            <h2 className="fit-h mt-6 text-[clamp(1.8rem,1.2rem+2.4vw,3rem)] leading-[1] text-white">
              Grazie{contact.firstName.trim() ? `, ${contact.firstName.trim()}` : ""}! <span className="fit-glow">Ci sentiamo presto.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[1rem] leading-relaxed text-white/70">
              Abbiamo ricevuto le tue risposte: le guardiamo e ti contattiamo entro 24 ore per fissare la call gratuita.{" "}
              {sawVideo ? "Se preferisci, scegli subito l'orario su WhatsApp." : "Nel frattempo guarda il video di 4 minuti su come portiamo nuovi iscritti alle palestre."}
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {sawVideo ? (
                <>
                  <a href={waAfterQuiz(contact)} target="_blank" rel="noopener noreferrer" className="fit-btn fit-btn--pulse">
                    <SocialIcon id="whatsapp" className="h-5 w-5" /> Scegli l&apos;orario su WhatsApp
                  </a>
                  {embedded ? (
                    <a href="#video" className="fit-btn fit-btn--ghost">
                      <Icon name="play" className="h-5 w-5" strokeWidth={2.4} /> Rivedi il video
                    </a>
                  ) : (
                    <Link href={FIT_VSL_PATH} className="fit-btn fit-btn--ghost">
                      <Icon name="play" className="h-5 w-5" strokeWidth={2.4} /> Rivedi il video
                    </Link>
                  )}
                </>
              ) : (
                <>
                  <Link href={FIT_VSL_PATH} className="fit-btn fit-btn--pulse">
                    <Icon name="play" className="h-5 w-5" strokeWidth={2.4} /> Guarda il video
                  </Link>
                  <a href={waAfterQuiz(contact)} target="_blank" rel="noopener noreferrer" className="fit-btn fit-btn--ghost">
                    <SocialIcon id="whatsapp" className="h-5 w-5 text-[#25d366]" /> Scegli l&apos;orario su WhatsApp
                  </a>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
