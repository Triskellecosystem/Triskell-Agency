"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/ui/Icon";
import { getLenis } from "@/lib/lenis";
import { FIT_LIMITS, FIT_MEMBERS, FIT_VSL_PATH, validateFitLead, type FitLead, type FitLeadErrors, type FitLeadField } from "@/lib/fitLead";

const EMPTY: FitLead = { name: "", gym: "", city: "", email: "", phone: "", members: "", consent: false, website: "" };
const ORDER: FitLeadField[] = ["name", "gym", "city", "email", "phone", "members", "consent"];

/** Modulo opt-in palestre: dopo l'invio porta alla pagina con la VSL. Usato nel popup e in fondo alla pagina. */
export function FitOptinForm({ idPrefix = "fo", onDone }: { idPrefix?: string; onDone?: () => void }) {
  const router = useRouter();
  const [v, setV] = useState<FitLead>(EMPTY);
  const [errors, setErrors] = useState<FitLeadErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const touched = useRef(new Set<FitLeadField>());
  const formRef = useRef<HTMLFormElement>(null);

  const set = <K extends keyof FitLead>(k: K, val: FitLead[K]) => {
    const next = { ...v, [k]: val };
    setV(next);
    if (touched.current.has(k as FitLeadField)) setErrors(validateFitLead(next));
  };
  const blur = (f: FitLeadField) => {
    touched.current.add(f);
    setErrors(validateFitLead(v));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    const found = validateFitLead(v);
    setErrors(found);
    ORDER.forEach((f) => touched.current.add(f));
    const first = ORDER.find((f) => found[f]);
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/palestre/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(v) });
      if (!res.ok) throw new Error(String(res.status));
      try {
        sessionStorage.setItem("fit-lead", JSON.stringify({ name: v.name.trim().split(/\s+/)[0], gym: v.gym.trim() }));
      } catch {}
      onDone?.();
      router.push(FIT_VSL_PATH);
    } catch {
      setStatus("error");
    }
  };

  const field = (f: Exclude<FitLeadField, "members" | "consent">, label: string, props: React.InputHTMLAttributes<HTMLInputElement>) => (
    <label className="block">
      <span className="mb-1.5 block text-[0.75rem] font-bold uppercase tracking-[0.12em] text-white/70">{label}</span>
      <input
        id={`${idPrefix}-${f}`}
        name={f}
        value={v[f]}
        maxLength={FIT_LIMITS[f]}
        onChange={(e) => set(f, e.target.value)}
        onBlur={() => blur(f)}
        aria-invalid={!!errors[f]}
        aria-describedby={`${idPrefix}-${f}-err`}
        className={`fit-input ${errors[f] ? "fit-input--err" : ""}`}
        {...props}
      />
      <span id={`${idPrefix}-${f}-err`} role={errors[f] ? "alert" : undefined} className="fit-err">{errors[f]}</span>
    </label>
  );

  return (
    <form ref={formRef} onSubmit={submit} noValidate className="grid gap-3">
      <div className="grid gap-3 sm:grid-cols-2">
        {field("name", "Nome e cognome", { autoComplete: "name", placeholder: "Mario Rossi" })}
        {field("gym", "Nome della palestra", { autoComplete: "organization", placeholder: "Fit Club" })}
        {field("city", "Città", { autoComplete: "address-level2", placeholder: "Lecco" })}
        {field("phone", "Telefono / WhatsApp", { type: "tel", inputMode: "tel", autoComplete: "tel", placeholder: "+39 333 123 4567" })}
      </div>
      {field("email", "Email", { type: "email", inputMode: "email", autoComplete: "email", placeholder: "nome@palestra.it" })}

      <fieldset>
        <legend className="mb-1.5 block text-[0.75rem] font-bold uppercase tracking-[0.12em] text-white/70">Quanti iscritti attivi hai?</legend>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4" role="radiogroup">
          {FIT_MEMBERS.map((m) => (
            <label key={m} className={`fit-choice ${v.members === m ? "fit-choice--on" : ""}`}>
              <input type="radio" name="members" value={m} checked={v.members === m} onChange={() => set("members", m)} onBlur={() => blur("members")} className="sr-only" />
              {m}
            </label>
          ))}
        </div>
        <span role={errors.members ? "alert" : undefined} className="fit-err">{errors.members}</span>
      </fieldset>

      {/* Honeypot */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <input type="text" name="website" tabIndex={-1} autoComplete="off" value={v.website} onChange={(e) => set("website", e.target.value)} />
      </div>

      <label className="flex cursor-pointer items-start gap-2.5 text-[0.8125rem] leading-snug text-white/70">
        <input type="checkbox" name="consent" checked={v.consent} onChange={(e) => set("consent", e.target.checked)} onBlur={() => blur("consent")} className="peer sr-only" />
        <span aria-hidden="true" className={`fit-check ${v.consent ? "fit-check--on" : ""} ${errors.consent ? "fit-check--err" : ""}`}>
          <Icon name="check" className="h-3.5 w-3.5" strokeWidth={3.2} />
        </span>
        <span>
          Accetto di essere ricontattato per la call gratuita e ho letto l&apos;{" "}
          <a href="/privacy" target="_blank" rel="noopener" className="text-fit-300 underline underline-offset-4" onClick={(e) => e.stopPropagation()}>informativa privacy</a>.
        </span>
      </label>
      <span role={errors.consent ? "alert" : undefined} className="fit-err -mt-2">{errors.consent}</span>

      {status === "error" && (
        <p role="alert" className="flex items-start gap-2.5 rounded-xl border border-fit-300/40 bg-fit-300/10 p-3 text-[0.875rem] text-white">
          <Icon name="alert" className="mt-0.5 h-4 w-4 shrink-0 text-fit-300" /> Invio non riuscito: riprova tra un attimo o scrivici su WhatsApp.
        </p>
      )}

      <button type="submit" disabled={status === "sending"} className="fit-btn fit-btn--pulse mt-1 w-full justify-center disabled:opacity-70">
        <Icon name={status === "sending" ? "loader" : "play"} className={`h-5 w-5 ${status === "sending" ? "animate-spin" : ""}`} strokeWidth={2.4} />
        {status === "sending" ? "Invio in corso…" : "Continua e guarda il video"}
      </button>
      <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-[0.75rem] text-white/55">
        {["Call gratuita di 30 minuti", "Nessun impegno", "Dati al sicuro"].map((x) => (
          <li key={x} className="flex items-center gap-1.5"><Icon name="check" className="h-3.5 w-3.5 text-fit-300" strokeWidth={3} />{x}</li>
        ))}
      </ul>
    </form>
  );
}

/**
 * Popup del modulo: si apre su tutti i link "#contatti" della landing palestre (pulsanti "Prenota la call").
 * Esc o clic fuori per chiudere; lo scroll della pagina si ferma mentre è aperto.
 */
export function FitOptin() {
  const [open, setOpen] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  const close = useCallback(() => {
    setOpen(false);
    opener.current?.focus();
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>('a[href="#contatti"], [data-fit-optin]');
      if (!a || !a.closest(".fit-page")) return;
      e.preventDefault();
      e.stopPropagation();
      opener.current = a;
      setOpen(true);
    };
    // in cattura: prima dello scroll alle ancore di Lenis
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    getLenis()?.stop();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    const t = setTimeout(() => panel.current?.querySelector<HTMLInputElement>("input[name=name]")?.focus(), 60);
    return () => {
      html.style.overflow = prev;
      getLenis()?.start();
      document.removeEventListener("keydown", onKey);
      clearTimeout(t);
    };
  }, [open, close]);

  if (!open) return null;
  return createPortal(
    <div className="fit fit-modal fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-labelledby="fit-optin-title">
      <button type="button" aria-label="Chiudi" className="fit-modal-backdrop absolute inset-0" onClick={close} />
      <div ref={panel} data-lenis-prevent className="fit-modal-panel relative max-h-[94svh] w-full max-w-[36rem] overflow-y-auto rounded-t-[1.75rem] p-6 sm:rounded-[1.75rem] sm:p-8">
        <button type="button" onClick={close} aria-label="Chiudi" className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white">
          <Icon name="close" className="h-5 w-5" strokeWidth={2.4} />
        </button>
        <ol className="flex items-center gap-2 text-[0.6875rem] font-bold uppercase tracking-[0.16em]" aria-label="Passaggi">
          <li className="flex items-center gap-1.5 text-fit-300"><span className="fit-step fit-step--on">1</span>I tuoi dati</li>
          <li aria-hidden="true" className="h-px w-6 bg-fit-300/40" />
          <li className="flex items-center gap-1.5 text-white/45"><span className="fit-step">2</span>Il video</li>
          <li aria-hidden="true" className="h-px w-6 bg-white/20" />
          <li className="flex items-center gap-1.5 text-white/45"><span className="fit-step">3</span>La call</li>
        </ol>
        <h2 id="fit-optin-title" className="fit-h mt-5 text-[clamp(1.75rem,1.4rem+1.6vw,2.4rem)] leading-[0.98] text-white">
          Prenota la tua <span className="fit-glow">call gratuita</span>
        </h2>
        <p className="mt-3 text-[0.9375rem] leading-relaxed text-white/70">
          Lasciaci i tuoi dati: subito dopo ti mostriamo un <strong className="text-white">video di 4 minuti</strong> che spiega come portiamo nuovi iscritti alle palestre, e scegli quando sentirci.
        </p>
        <div className="mt-6">
          <FitOptinForm idPrefix="fom" onDone={() => setOpen(false)} />
        </div>
      </div>
    </div>,
    document.body,
  );
}
