import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { site } from "@/content/site";
import { CountUp } from "@/components/motion/CountUp";
import { Reveal } from "@/components/motion/Reveal";
import { FitGrid } from "@/components/fitness/FitGrid";
import { FitScrollLit } from "@/components/fitness/FitScrollLit";
import { fit } from "@/components/fitness/data";
import { FitVslBook, FitVslPlayer, FitVslTitle } from "@/components/fitness/FitVsl";
import { FitQuiz } from "@/components/fitness/FitQuiz";

/**
 * Pagina della VSL per palestre: ci si arriva dopo aver compilato il modulo della landing /palestre.
 * Non è nel menu, nel footer né nella sitemap e non va indicizzata.
 */
export const metadata: Metadata = {
  title: "Guarda il video prima della call",
  description: "Come portiamo nuovi iscritti alle palestre, senza sconti e senza promo continue.",
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
};

const STEPS = [
  { n: "1", t: "I tuoi dati", state: "done" },
  { n: "2", t: "Guarda il video", state: "on" },
  { n: "3", t: "Scegli l'orario", state: "next" },
] as const;

const CASES = [
  { name: "Urban Fitness", city: "Lecco", big: "2K → 10K€", label: "vendite ricorrenti al mese" },
  { name: "Forme Fitness", city: "Varese", big: "5–25K€", label: "al mese con ~500€ di pubblicità" },
  { name: "Vip Fit", city: "Monza", big: "70–90", label: "contatti qualificati al mese" },
  { name: "Mela Med & Fitness", city: "Avellino", big: "1–1,5K€", label: "al mese con 200–250€ di pubblicità" },
];

export default function PalestreVideoPage() {
  return (
    <div className="fit fit-page">
      <FitScrollLit />
      <div className="fit-bar fixed inset-x-0 top-0 z-50">
        <div className="container-x flex h-16 items-center justify-between gap-4">
          <Link href="/palestre" className="flex items-center gap-2.5" aria-label="Triskell Agency Fitness">
            <Image src="/fitness/mark.webp" alt="" width={40} height={38} className="h-9 w-auto mix-blend-screen" priority />
            <span className="leading-none">
              <span className="block font-display text-[0.9375rem] font-bold tracking-[0.12em] text-white">TRISKELL</span>
              <span className="fit-h block text-[0.625rem] tracking-[0.3em] text-fit-300">AGENCY · FITNESS</span>
            </span>
          </Link>
          <a href="#orario" className="fit-btn fit-btn--sm">
            <Icon name="calendar" className="h-4 w-4" strokeWidth={2.4} /> <span className="max-sm:hidden">Scegli l&apos;orario</span><span className="sm:hidden">Orario</span>
          </a>
        </div>
      </div>

      {/* VIDEO */}
      <section id="video" aria-labelledby="vsl-title" className="fit-hero relative isolate overflow-hidden pb-16 pt-24 lg:pb-20 lg:pt-28">
        <FitGrid />
        <span aria-hidden="true" className="fit-hero-glow" />
        <div className="container-x relative">
          <div className="mx-auto max-w-4xl text-center">
            <Reveal y={10} blur={0}>
              <ol className="fit-steps mx-auto flex w-fit flex-wrap items-center justify-center gap-2 text-[0.6875rem] font-bold uppercase tracking-[0.16em] sm:gap-3" aria-label="A che punto sei">
                {STEPS.map((s, i) => (
                  <li key={s.n} className="flex items-center gap-2 sm:gap-3">
                    <span className={`flex items-center gap-1.5 ${s.state === "next" ? "text-white/45" : "text-fit-300"}`} aria-current={s.state === "on" ? "step" : undefined}>
                      <span className={`fit-step ${s.state !== "next" ? "fit-step--on" : ""}`}>{s.state === "done" ? <Icon name="check" className="h-3 w-3" strokeWidth={3.4} /> : s.n}</span>
                      {s.t}
                    </span>
                    {i < STEPS.length - 1 && <span aria-hidden="true" className={`h-px w-6 sm:w-10 ${s.state === "done" ? "bg-fit-300/60" : "bg-white/20"}`} />}
                  </li>
                ))}
              </ol>
            </Reveal>
            <Reveal y={16} blur={6} delay={0.1}>
              <FitVslTitle />
            </Reveal>
            <Reveal y={10} blur={0} delay={0.2}>
              <p className="mx-auto mt-5 max-w-2xl text-[clamp(1rem,0.92rem+0.35vw,1.1875rem)] leading-relaxed text-white/75">
                In meno di 4 minuti: <strong className="text-white">perché tanti centri restano fermi</strong>, quanto costa ogni mese che passa e come portiamo nuovi iscritti <strong className="text-white">senza sconti e senza promo continue</strong>.
              </p>
            </Reveal>
          </div>
          <Reveal from="scale" blur={0} delay={0.15} className="mx-auto mt-10 max-w-5xl">
            <FitVslPlayer />
          </Reveal>
        </div>
      </section>

      {/* ORARIO */}
      <section id="orario" aria-labelledby="vsl-book" className="fit-band relative isolate scroll-mt-16 overflow-hidden py-16 lg:py-20">
        <div className="container-x">
          <Reveal y={12} blur={0} className="fit-answer relative mx-auto max-w-4xl overflow-hidden rounded-3xl p-8 text-center sm:p-12">
            <FitGrid cell={40} density={0.06} />
            <p className="relative text-[0.8125rem] font-bold uppercase tracking-[0.22em] text-fit-300">Passo 3 di 3 · ultimo passaggio</p>
            <h2 id="vsl-book" className="fit-h relative mx-auto mt-4 max-w-3xl text-[clamp(1.75rem,1.2rem+2.2vw,3rem)] leading-[1.02] text-white">
              Ora scegli <span className="fit-glow">quando sentirci</span>
            </h2>
            <p className="relative mx-auto mt-4 max-w-2xl text-[1rem] leading-relaxed text-white/70">
              Nella call di 30 minuti guardiamo insieme la tua palestra, la tua zona e i tuoi numeri, e ti diciamo con sincerità cosa si può fare nei prossimi 90 giorni. Se pensiamo di non poterti aiutare, te lo diciamo.
            </p>
            <ul className="relative mx-auto mt-6 flex max-w-2xl flex-wrap justify-center gap-x-5 gap-y-2 text-[0.875rem] text-white/70">
              {["Gratuita, 30 minuti", "Nessun impegno", "Una sola palestra per zona"].map((x) => (
                <li key={x} className="flex items-center gap-1.5"><Icon name="check" className="h-4 w-4 text-fit-300" strokeWidth={3} />{x}</li>
              ))}
            </ul>
            <div className="relative mt-8">
              <FitVslBook />
            </div>
          </Reveal>
        </div>
      </section>

      {/* QUESTIONARIO: dopo la prenotazione, per arrivare alla call già preparati */}
      <section id="questionario" aria-label="Questionario prima della call" className="fit-hero relative isolate scroll-mt-16 overflow-hidden py-16 lg:py-20">
        <FitGrid />
        <div className="container-x relative">
          <FitQuiz embedded />
        </div>
      </section>

      {/* PROVA */}
      <section aria-labelledby="vsl-proof" className="fit-bg-glow relative isolate overflow-hidden py-16 lg:py-24">
        <div className="fit-squares" aria-hidden="true" />
        <div className="container-x relative">
          <Reveal y={12} blur={0} className="text-center">
            <p className="fit-kicker inline-flex items-center gap-2 rounded-md px-2.5 py-1 text-[0.6875rem] font-bold uppercase tracking-[0.2em]">
              <span className="h-1.5 w-1.5 rounded-sm bg-fit-300 shadow-[0_0_8px_#a6ff00]" />Palestre vere, numeri veri
            </p>
            <h2 id="vsl-proof" className="fit-h mx-auto mt-4 max-w-3xl text-[clamp(1.9rem,1.3rem+2.4vw,3.25rem)] leading-[0.98] text-white">
              Gli esempi <span className="fit-glow">del video</span>
            </h2>
          </Reveal>
          <Reveal y={0} blur={0} className="mt-10">
            <ul className="mx-auto grid max-w-5xl gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {CASES.map((c, i) => (
                <li key={c.name} className="fit-pop fit-stat relative overflow-hidden rounded-2xl p-5" style={{ "--i": i } as React.CSSProperties}>
                  <span className="flex items-center gap-1.5 text-[0.75rem] font-bold uppercase tracking-[0.14em] text-fit-300"><Icon name="pin" className="h-3.5 w-3.5" strokeWidth={2.4} />{c.city}</span>
                  <span className="fit-num mt-3 block whitespace-nowrap text-[clamp(1.6rem,1.2rem+1.2vw,2.2rem)] leading-none">{c.big}</span>
                  <span className="mt-2 block text-[0.875rem] leading-snug text-white/70">{c.label}</span>
                  <span className="mt-3 block text-[1rem] font-bold text-white">{c.name}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal y={12} blur={0} className="fit-card mx-auto mt-6 flex max-w-5xl flex-col gap-4 rounded-2xl p-6 sm:flex-row sm:items-center sm:p-8">
            <span className="fit-h text-[4rem] leading-[0.6] text-fit-300" aria-hidden="true">“</span>
            <blockquote className="flex-1">
              <p className="fit-h text-[clamp(1.25rem,1rem+1vw,1.75rem)] leading-[1.1] text-white">Se devo consigliare, lo consiglio <span className="fit-glow">assolutamente</span>.</p>
              <footer className="mt-2 text-[0.875rem] text-white/60">Davide, titolare di Forme Fitness · Varese</footer>
            </blockquote>
          </Reveal>
          <Reveal y={0} blur={0} className="mt-10">
            <ul className="mx-auto grid max-w-4xl grid-cols-2 gap-3 lg:grid-cols-4">
              {fit.numbers.map((n) => (
                <li key={n.label} className="fit-card rounded-2xl px-4 py-4 text-center">
                  <CountUp value={n.value} prefix={n.prefix} suffix={n.suffix} className="fit-num block whitespace-nowrap text-[clamp(1.4rem,1rem+1.2vw,2rem)] leading-none" duration={1.3} />
                  <span className="mt-1.5 block text-[0.8125rem] font-bold text-white">{n.label}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal y={10} blur={0} className="mt-12 flex justify-center">
            <a href="#orario" className="fit-btn fit-btn--pulse">
              <Icon name="calendar" className="h-5 w-5" strokeWidth={2.2} /> Scegli l&apos;orario della call
            </a>
          </Reveal>
        </div>
      </section>

      <footer className="border-t border-fit-300/15 bg-black py-8">
        <div className="container-x flex flex-wrap items-center justify-between gap-4 text-[0.8125rem] text-white/50">
          <span>© {new Date().getFullYear()} Triskell Agency · Fitness. Un ramo di Triskell Ecosystem.</span>
          <span className="flex items-center gap-4">
            <a href={site.brand.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-fit-300"><SocialIcon id="whatsapp" className="h-4 w-4" /> Scrivici su WhatsApp</a>
            <Link href="/privacy" className="hover:text-fit-300">Privacy</Link>
          </span>
        </div>
      </footer>
    </div>
  );
}
