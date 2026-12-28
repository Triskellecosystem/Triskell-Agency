import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import { Icon } from "@/components/ui/Icon";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { CountUp } from "@/components/motion/CountUp";
import { Reveal } from "@/components/motion/Reveal";
import { CaseCard } from "@/components/sections/CaseCard";
import { Reviews } from "@/components/sections/Reviews";
import { FitGrid } from "@/components/fitness/FitGrid";
import { FitShoots } from "@/components/fitness/FitShoots";
import { FitFaq } from "@/components/fitness/FitFaq";
import { FitCompare } from "@/components/fitness/FitCompare";
import { FitTilt } from "@/components/fitness/FitTilt";
import { fit } from "@/components/fitness/data";
import { AiChat } from "@/components/sections/AiChat";
import { FitHeroStats } from "@/components/fitness/FitHeroStats";
import { FitCrm } from "@/components/fitness/FitCrm";
import { FitScrollLit } from "@/components/fitness/FitScrollLit";
import { FitOptin, FitOptinForm } from "@/components/fitness/FitOptin";

/**
 * Landing per palestre e centri fitness. Non è nel menu, nel footer né nella sitemap e non va indicizzata:
 * la vede solo chi arriva dal link diretto (es. campagne o messaggi). Tema nero + verde fluo.
 */
export const metadata: Metadata = {
  title: "Più iscritti per la tua palestra",
  description: "Social, campagne e automazioni pensati per palestre e centri fitness: casi studio reali, segretaria AI, CRM e riprese in palestra.",
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
};

const FIT_CASES = ["forme-fitness", "urban-fitness", "vip-fit", "mela-med", "forme-at-home"];

function Kicker({ children }: { children: React.ReactNode }) {
  return (
    <p className="fit-kicker inline-flex items-center gap-2 rounded-md px-2.5 py-1 text-[0.6875rem] font-bold uppercase tracking-[0.2em]">
      <span className="h-1.5 w-1.5 rounded-sm bg-fit-300 shadow-[0_0_8px_#a6ff00]" />
      {children}
    </p>
  );
}

function Title({ id, children, className = "" }: { id?: string; children: React.ReactNode; className?: string }) {
  return (
    <h2 id={id} className={`fit-h mt-4 text-[clamp(2rem,1.4rem+2.6vw,3.5rem)] leading-[0.98] text-white ${className}`}>
      {children}
    </h2>
  );
}

/** Divisore tra sezioni: linea sottile verde con una luce che la percorre e un rombo che pulsa al centro. */
function Sep() {
  return (
    <div aria-hidden="true" className="fit-sep relative h-px">
      <span className="fit-sep-run" />
      <span className="fit-sep-gem" />
    </div>
  );
}

/** Invito a prenotare la call, ripetuto lungo la pagina. */
function CtaRow({ text }: { text: string }) {
  return (
    <Reveal y={10} blur={0} className="mt-10 flex flex-col items-center gap-3 text-center">
      <p className="text-[1rem] font-semibold text-white/75">{text}</p>
      <Link href="#contatti" className="fit-btn fit-btn--pulse">
        <Icon name="calendar" className="h-5 w-5" strokeWidth={2.2} /> Prenota la call gratuita
      </Link>
    </Reveal>
  );
}

const G = ({ children }: { children: React.ReactNode }) => <span className="fit-glow">{children}</span>;

export default function PalestrePage() {
  const cases = site.results.items.filter((c) => FIT_CASES.includes(c.id)).sort((a, b) => FIT_CASES.indexOf(a.id) - FIT_CASES.indexOf(b.id));
  const wa = site.brand.whatsapp;
  return (
    <div className="fit fit-page text-pretty">
      <FitScrollLit />
      <FitOptin />
      {/* barra in alto, al posto del menu del sito */}
      <div className="fit-bar fixed inset-x-0 top-0 z-50">
        <div className="container-x flex h-16 items-center justify-between gap-4">
          <span className="flex items-center gap-2.5">
            <Image src="/fitness/mark.webp" alt="" width={40} height={38} className="h-9 w-auto mix-blend-screen" priority />
            <span className="leading-none">
              <span className="block font-display text-[0.9375rem] font-bold tracking-[0.12em] text-white">TRISKELL</span>
              <span className="fit-h block text-[0.625rem] tracking-[0.3em] text-fit-300">AGENCY · FITNESS</span>
            </span>
          </span>
          <Link href="#contatti" className="fit-btn fit-btn--sm">
            <Icon name="calendar" className="h-4 w-4" strokeWidth={2.4} /> <span className="max-sm:hidden">Prenota la call gratuita</span><span className="sm:hidden">Prenota</span>
          </Link>
        </div>
      </div>

      {/* HERO */}
      <section aria-labelledby="fit-title" className="fit-hero relative isolate flex items-center overflow-hidden pb-14 pt-24 lg:min-h-[100svh] lg:pb-10 lg:pt-20">
        <FitGrid />
        <span aria-hidden="true" className="fit-hero-glow" />
        <div className="container-x relative grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <Reveal y={12} blur={0}><Kicker>Per palestre e centri fitness</Kicker></Reveal>
            <Reveal y={18} blur={6} delay={0.1}>
              <h1 id="fit-title" className="fit-h mt-5 text-[clamp(2.1rem,1.2rem+2.9vw,3.75rem)] leading-[0.94] text-white">
                Seguiamo solo <G>palestre</G> che vogliono <G>più clienti ogni mese</G>.
              </h1>
            </Reveal>
            <Reveal y={12} blur={0} delay={0.2}>
              <p className="fit-sub-hero mt-6 max-w-xl text-[clamp(1rem,0.9rem+0.4vw,1.25rem)] leading-relaxed text-white/75">
                <strong className="text-white">Campagne, video, segretaria AI e CRM</strong> lavorano insieme: portano persone a provare la tua palestra e ti aiutano a trasformarle in iscritti.
              </p>
            </Reveal>
            <Reveal y={12} blur={0} delay={0.3} className="mt-8 flex flex-wrap gap-3">
              <Link href="#contatti" className="fit-btn fit-btn--pulse">
                <Icon name="calendar" className="h-5 w-5" strokeWidth={2.2} /> Prenota la call gratuita
              </Link>
              <Link href="#risultati" className="fit-btn fit-btn--ghost fit-desk-only">
                Guarda i risultati <Icon name="arrow-down" className="h-4 w-4" strokeWidth={2.4} />
              </Link>
            </Reveal>
            <Reveal y={10} blur={0} delay={0.4}>
              <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[0.875rem] text-white/60 fit-desk-only">
                {["Call gratuita di 30 minuti", "Una sola palestra per zona", "Nessun impegno"].map((x) => (
                  <li key={x} className="flex items-center gap-1.5"><Icon name="check" className="h-4 w-4 text-fit-300" strokeWidth={3} />{x}</li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal from="scale" blur={0} className="relative mx-auto w-fit">
            <FitTilt max={14}>
              <div className="fit-tilt-body relative">
                <span aria-hidden="true" className="fit-ring fit-ring--a" />
                <span aria-hidden="true" className="fit-ring fit-ring--b" />
                <div className="fit-hero-card relative aspect-[941/1672] overflow-hidden rounded-[1.75rem]">
                  <Image src="/fitness/hero.webp" alt="Coach e cliente che si allenano in una palestra Triskell Agency Fitness" fill priority sizes="(min-width: 1024px) 25rem, 90vw" className="fit-hero-img object-cover" />
                  <span aria-hidden="true" className="fit-tilt-shine pointer-events-none absolute inset-0" />
                  <span aria-hidden="true" className="fit-scan pointer-events-none absolute inset-x-0 h-24" />
                </div>
                <FitHeroStats />
              </div>
            </FitTilt>
          </Reveal>
        </div>
      </section>

      {/* striscia di parole */}
      <div aria-hidden="true" className="fit-strip overflow-hidden py-3">
        <div className="fit-strip-track flex w-max gap-8">
          {[0, 1].map((k) => (
            <span key={k} className="flex gap-8">
              {["Più iscritti", "Campagne ADV", "Reel che convertono", "Riprese in palestra", "Segretaria AI", "CRM", "Prove gratuite", "Risultati misurati"].map((w) => (
                <span key={w + k} className="fit-h flex items-center gap-8 whitespace-nowrap text-[1.125rem] text-black">{w}<span className="h-2.5 w-2.5 rotate-45 bg-black" /></span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* NON PER TUTTI */}
      <section aria-labelledby="fit-only" className="fit-bg-dots relative isolate overflow-hidden py-16 lg:py-24">
        <div className="container-x">
          <Reveal y={12} blur={0} className="mx-auto max-w-3xl text-center">
            <Kicker>Chi non siamo</Kicker>
            <Title id="fit-only">Non lavoriamo <G>con chiunque</G>.</Title>
            <p className="mx-auto mt-4 max-w-2xl text-[1.0625rem] leading-relaxed text-white/75">Settembre pieno, luglio vuoto, prove prenotate e mai fatte, abbonamenti in scadenza: una palestra ha le sue regole. Noi lavoriamo su quelle, e partiamo da un numero solo: <strong className="text-white">quanto incassi</strong>.</p>
          </Reveal>
          <Reveal y={0} blur={0} className="mx-auto mt-9 max-w-5xl">
            <ul className="grid gap-3 md:grid-cols-3">
              {fit.others.map((c, i) => (
                <li key={c.who} className="fit-pop" style={{ "--i": i } as React.CSSProperties}>
                  <div className="fit-card h-full rounded-2xl p-5 sm:p-6">
                    <p className="flex items-center gap-2 text-[0.75rem] font-bold uppercase tracking-[0.14em] text-[#ff7a6a]"><Icon name="close" className="h-3.5 w-3.5 shrink-0" strokeWidth={3.2} />{c.who}</p>
                    <h3 className="fit-h mt-4 text-[1.375rem] leading-[1.08] text-white">{c.title}</h3>
                    <p className="mt-3 text-[0.9375rem] leading-relaxed text-white/70">{c.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <Sep />

      {/* DOVE SEI ORA → DOVE PUOI ARRIVARE */}
      <section aria-labelledby="fit-pains" className="fit-bg-beams relative isolate overflow-hidden py-20 lg:py-28">
        <div className="fit-squares" aria-hidden="true" />
        <div className="container-x relative">
          <Reveal y={12} blur={0} className="mx-auto max-w-3xl text-center">
            <Kicker>Ti riconosci?</Kicker>
            <Title id="fit-pains">Dove sei ora e <G>dove puoi arrivare</G>.</Title>
            <p className="mx-auto mt-4 max-w-2xl text-[1.0625rem] text-white/70 fit-sub">Le situazioni che ci raccontano le palestre ogni giorno,<br className="max-sm:hidden" /> e come cambiano quando lavoriamo insieme.</p>
          </Reveal>
          <Reveal y={16} blur={0} className="mx-auto mt-10 max-w-5xl">
            <FitCompare />
          </Reveal>
          <Reveal y={16} blur={0} className="fit-answer relative mt-14 overflow-hidden rounded-3xl p-8 text-center sm:p-12">
            <FitGrid cell={40} calm />
            <p className="relative text-[0.8125rem] font-bold uppercase tracking-[0.22em] text-fit-300">Come lavoriamo</p>
            <p className="fit-h relative mx-auto mt-4 max-w-6xl text-[clamp(1.6rem,1.1rem+2.2vw,3rem)] leading-[1.04] text-white">
              Il marketing da solo <span className="whitespace-nowrap">non basta.</span><br /> Serve <G>un sistema</G>.
            </p>
            <ol className="relative mt-8 grid gap-3 text-left md:grid-cols-3">
              {fit.steps.map((s, i) => (
                <li key={s.title} className={`rounded-2xl p-5 sm:p-6 ${i === 1 ? "bg-fit-300 text-black shadow-[0_0_44px_-10px_#a6ff00]" : "fit-card"}`}>
                  <span className={`fit-num block text-[2.25rem] leading-none ${i === 1 ? "!bg-none !text-black ![-webkit-text-fill-color:#000] ![text-shadow:none]" : ""}`}>0{i + 1}</span>
                  <span className={`mt-4 block text-[1.125rem] font-bold leading-tight ${i === 1 ? "text-black" : "text-white"}`}>{s.title}</span>
                  <span className={`mt-2.5 !block text-[0.9375rem] leading-relaxed ${i === 1 ? "font-medium text-black" : "text-white/70"}`}>{s.text}</span>
                </li>
              ))}
            </ol>
            <Link href="#contatti" className="fit-btn fit-btn--pulse relative mt-7">
              <Icon name="calendar" className="h-5 w-5" strokeWidth={2.2} /> Scopri come in una call gratuita
            </Link>
          </Reveal>
        </div>
      </section>

      <Sep />

      {/* CASI STUDIO */}
      <section id="risultati" aria-labelledby="fit-cases" className="fit-bg-glow relative isolate scroll-mt-16 overflow-hidden py-20 lg:py-28">
        <div className="fit-squares" aria-hidden="true" />
        <div className="container-x relative">
          <Reveal y={12} blur={0} className="max-w-3xl">
            <Kicker>Casi studio fitness</Kicker>
            <Title id="fit-cases">Palestre vere, <G>numeri veri</G>.</Title>
            <p className="mt-4 max-w-2xl text-[1.0625rem] text-white/70 fit-sub">Solo progetti nel mondo fitness e wellness. Apri ogni caso per vedere la sfida, cosa abbiamo fatto e i risultati.</p>
          </Reveal>
          <Reveal y={0} blur={0} className="mt-10">
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {cases.map((c, i) => (
                <li key={c.id} className="fit-pop" style={{ "--i": i } as React.CSSProperties}><CaseCard item={c} /></li>
              ))}
              <li className="fit-pop" style={{ "--i": cases.length } as React.CSSProperties}>
                <Link href="#contatti" className="fit-answer fit-next group relative flex h-full min-h-[16rem] flex-col justify-between overflow-hidden rounded-[1.25rem] p-6">
                  <span className="text-[0.75rem] font-bold uppercase tracking-[0.2em] text-fit-300">Il prossimo caso studio</span>
                  <span className="fit-h text-[2rem] leading-[1] text-white">Potrebbe essere <G>la tua palestra</G>.</span>
                  <span className="fit-btn fit-btn--sm fit-btn--pulse w-fit">Prenota la call <Icon name="arrow-right" className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={2.6} /></span>
                </Link>
              </li>
            </ul>
          </Reveal>
        </div>
      </section>

      <Sep />

      {/* RECENSIONI */}
      <div className="fit-bg-glow fit-reviews">
        <Reviews
          title="Noi siamo di parte. [Senti loro.]"
          line="Video veri e recensioni Google di chi lavora con noi."
          first={["Davide Rosignoli", "Mia Perna", "Alex", "Kristian di Lillo"]}
        />
      </div>

      <Sep />

      {/* IL SISTEMA COMPLETO */}
      <section aria-labelledby="fit-system" className="fit-bg-rays relative isolate overflow-hidden py-16 lg:py-24">
        <div className="fit-squares" aria-hidden="true" />
        <div className="container-x relative">
          <Reveal y={12} blur={0} className="mx-auto max-w-3xl text-center">
            <Kicker>Cosa mettiamo in campo</Kicker>
            <Title id="fit-system">Gli strumenti giusti per <G>riempire la palestra</G>.</Title>
          </Reveal>
          <Reveal y={0} blur={0} className="mx-auto mt-9 max-w-5xl">
            <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              {fit.system.map((c, i) => (
                <li key={c.title} className="fit-pop" style={{ "--i": i } as React.CSSProperties}>
                  <div className="fit-card h-full rounded-2xl p-4 sm:p-5">
                    <span className="fit-ico grid h-10 w-10 place-items-center rounded-lg"><Icon name={c.icon} className="h-5 w-5" strokeWidth={2.2} /></span>
                    <p className="mt-3 text-[1rem] font-bold leading-tight text-white">{c.title}</p>
                    <p className="mt-1.5 text-[0.8125rem] leading-snug text-white/70 sm:text-[0.875rem]">{c.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <Sep />

      {/* PERCHÉ SOLO FITNESS */}
      <section aria-labelledby="fit-know" className="fit-bg-glow relative isolate overflow-hidden py-16 lg:py-24">
        <div className="container-x relative grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <Reveal y={12} blur={0}>
            <Kicker>Perché solo fitness</Kicker>
            <Title id="fit-know">La tua palestra? <G>Sappiamo già come farla crescere</G>.</Title>
            <p className="mt-5 max-w-lg text-[1.0625rem] leading-relaxed text-white/75">Chi segue ogni tipo di attività, con te parte da zero. Noi no: sappiamo come si passa dalla prova gratuita all&apos;abbonamento.</p>
          </Reveal>
          <Reveal y={0} blur={0}>
            <ul className="grid gap-3">
              {fit.know.map((k, i) => (
                <li key={k} className="fit-slide fit-card flex items-center gap-4 rounded-xl p-4 sm:px-5" style={{ "--i": i, "--dir": 1 } as React.CSSProperties}>
                  <Icon name="check" className="h-7 w-7 shrink-0 rounded-full bg-fit-300 p-1.5 text-black" strokeWidth={3.6} />
                  <span className="text-balance text-[1rem] font-bold leading-snug text-white">{k}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <Sep />

      {/* RIPRESE */}
      <section aria-labelledby="fit-shoot" className="fit-bg-aurora2 fit-shoots-sec relative isolate overflow-hidden">
        <div className="container-x">
          <Reveal y={12} blur={0}>
            <FitShoots
              heading={
                <>
                  <Kicker>Le riprese</Kicker>
                  <Title id="fit-shoot" className="!text-[clamp(1.75rem,1.2rem+2vw,2.75rem)]">Due modi per girare <G>i tuoi video</G>.</Title>
                </>
              }
            />
          </Reveal>
        </div>
      </section>

      <Sep />

      {/* NUMERI */}
      <section aria-labelledby="fit-numbers" className="fit-bg-dots relative isolate overflow-hidden py-16 lg:py-20">
        <div className="container-x">
          <Reveal y={12} blur={0} className="text-center">
            <Kicker>I numeri delle palestre che seguiamo</Kicker>
            <Title id="fit-numbers" className="mx-auto max-w-5xl">Ecco cosa possiamo <G>portarti</G>.</Title>
            <p className="mx-auto mt-4 max-w-2xl text-[1rem] text-white/70"><span className="block text-balance">Prima guardiamo la tua palestra, la tua zona e chi hai intorno.</span><span className="mt-1 block text-balance">Poi costruiamo il piano insieme.</span></p>
          </Reveal>
          <Reveal y={0} blur={0} className="mt-12">
            <ul className="fit-helix mx-auto grid max-w-4xl grid-cols-2 gap-3 lg:grid-cols-4">
              {fit.numbers.map((n, i) => (
                <li key={n.label} className="fit-helix-item" style={{ "--i": i } as React.CSSProperties}>
                  <div className="fit-stat fit-stat--sm relative flex flex-col overflow-hidden rounded-2xl px-4 py-4">
                    <span className="flex items-center justify-between">
                      <span className="fit-ico grid h-8 w-8 place-items-center rounded-lg"><Icon name={(["users", "target", "calendar", "trending"] as const)[i]!} className="h-4 w-4" strokeWidth={2.2} /></span>
                      <span className="font-mono text-[0.625rem] font-bold text-fit-300/70">0{i + 1}</span>
                    </span>
                    <CountUp value={n.value} prefix={n.prefix} suffix={n.suffix} className="fit-num mt-3 block whitespace-nowrap text-[clamp(1.6rem,1.1rem+1.6vw,2.4rem)] leading-none" duration={1.4} />
                    <span className="mt-1.5 block text-[0.875rem] font-bold leading-tight text-white">{n.label}</span>
                    <span className="mt-0.5 block text-[0.6875rem] text-white/50">{n.note}</span>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
          <CtaRow text="Vuoi numeri così anche per la tua palestra?" />
        </div>
      </section>

      <Sep />

      {/* SEGRETARIA AI */}
      <section aria-labelledby="fit-ai" className="fit-bg-aurora fit-ai relative isolate overflow-hidden py-14 lg:py-16">
        <div className="fit-squares" aria-hidden="true" />
        <div className="container-x relative grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12">
          <div>
            <Reveal y={12} blur={0}>
              <Kicker>Il nostro vantaggio competitivo</Kicker>
              <Title id="fit-ai" className="text-[clamp(1.9rem,1.3rem+2vw,3rem)]">La segretaria AI che <G>non ti fa perdere</G> nessun cliente.</Title>
              <p className="mt-4 max-w-xl text-[1rem] text-white/70 fit-sub">Un contatto che aspetta è un iscritto che può andare dal concorrente. L&apos;assistente AI gli scrive subito su WhatsApp, chiede quando vuole essere richiamato e tu chiami una persona già pronta.</p>
            </Reveal>
            <Reveal y={0} blur={0} className="mt-5">
              <dl className="grid max-w-md grid-cols-3 gap-2">
                {site.ai.console.stats.map((st, k) => (
                  <div key={st.label} className="fit-pop fit-stat relative overflow-hidden rounded-xl px-3 py-2.5" style={{ "--i": k } as React.CSSProperties}>
                    <dd><CountUp {...st} className="fit-num block whitespace-nowrap text-[clamp(1.25rem,0.9rem+1vw,1.75rem)] leading-none" duration={1.2} /></dd>
                    <dt className="mt-1 text-[0.6875rem] font-semibold text-white/70">{st.label}</dt>
                  </div>
                ))}
              </dl>
            </Reveal>
            <Reveal y={0} blur={0} className="mt-5">
              <ol className="fit-tl relative grid grid-cols-1 gap-2 sm:grid-cols-6 sm:gap-1">
                <span aria-hidden="true" className="fit-tl-line" />
                {([
                  ["click", "Arriva un contatto", "ads"],
                  ["bot", "L'AI gli scrive", "ai"],
                  ["clock", "Chiede l'orario", "ai"],
                  ["phone", "Tu lo chiami", "tu"],
                  ["calendar", "Fissate la prova", "tu"],
                  ["bell", "L'AI lo ricorda", "ai"],
                ] as const).map(([ic, t, who], k) => (
                  <li key={t} data-lit="" style={{ "--k": k } as React.CSSProperties} className="fit-tl-li relative flex items-center gap-3 sm:flex-col sm:items-center sm:gap-1.5 sm:text-center">
                    <span className={`fit-tl-dot relative z-[1] grid h-10 w-10 shrink-0 place-items-center rounded-full ${who === "ai" ? "fit-tl-dot--ai" : who === "tu" ? "fit-tl-dot--tu" : ""}`}>
                      <Icon name={ic} className="h-4 w-4" strokeWidth={2.2} />
                      <span className="fit-tl-n">{k + 1}</span>
                    </span>
                    <span className="text-[0.8125rem] font-bold leading-tight text-white sm:text-[0.75rem]">{t}</span>
                    <span className={`ml-auto rounded px-1.5 py-0.5 text-[0.5625rem] font-bold uppercase tracking-wider sm:ml-0 ${who === "ai" ? "bg-fit-300 text-black" : who === "tu" ? "border border-white/30 text-white/85" : "text-white/50"}`}>{who === "ai" ? "AI" : who === "tu" ? "Tu" : "Campagna"}</span>
                  </li>
                ))}
              </ol>
            </Reveal>
            <Reveal y={0} blur={0} className="mt-6">
              <Link href="#contatti" className="fit-btn fit-btn--pulse">
                <Icon name="calendar" className="h-5 w-5" strokeWidth={2.2} /> Voglio la segretaria AI
              </Link>
            </Reveal>
          </div>
          <Reveal from="right" blur={0} className="mx-auto w-full max-w-[21rem]">
            <AiChat chat={fit.chat} bot="Clara · Segretaria AI" />
          </Reveal>
        </div>
      </section>

      <Sep />

      {/* CRM */}
      <section aria-labelledby="fit-crm" className="fit-bg-rays relative isolate overflow-hidden py-20 lg:py-28">
        <div className="fit-squares" aria-hidden="true" />
        <div className="container-x relative grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
          <Reveal from="far-left" y={0} blur={0} className="order-2 lg:order-1">
            <FitCrm />
          </Reveal>
          <div className="order-1 lg:order-2">
            <Reveal from="far-right" y={0} blur={0}>
              <Kicker>Il CRM per la tua palestra</Kicker>
              <Title id="fit-crm">Tutti i tuoi contatti <G>in un posto solo</G>.</Title>
              <p className="mt-5 max-w-xl text-[1.0625rem] text-white/70 fit-sub">Basta nomi persi tra chat, fogli e post-it. Chi ti scrive finisce nel CRM, con nome, provenienza e a che punto è: sai sempre chi richiamare, chi ha fatto la prova e chi si è iscritto.</p>
            </Reveal>
            <Reveal y={0} blur={0} className="mt-7">
              <ul className="grid gap-2.5 sm:grid-cols-2">
                {([
                  ["phone", "Nessun contatto dimenticato", "Ogni richiesta ha un promemoria: nessuno resta senza risposta."],
                  ["calendar", "Prove e appuntamenti in ordine", "Vedi chi viene a provare e quando, giorno per giorno."],
                  ["refresh", "Rinnovi e abbonamenti", "Avvisi automatici prima della scadenza: meno abbandoni."],
                  ["chart", "Sai cosa funziona", "Da quale campagna arriva ogni iscritto e quanto ti costa."],
                ] as const).map(([ic, t, d], i) => (
                  <li key={t} className="fit-slide fit-card rounded-xl p-4" style={{ "--i": i, "--dir": i % 2 ? 1 : -1 } as React.CSSProperties}>
                    <span className="flex items-center gap-2.5"><span className="fit-ico grid h-9 w-9 shrink-0 place-items-center rounded-lg"><Icon name={ic} className="h-4 w-4" strokeWidth={2.2} /></span><span className="text-[0.9375rem] font-bold text-white">{t}</span></span>
                    <span className="mt-2 block text-[0.8125rem] leading-snug text-white/65">{d}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal y={0} blur={0} className="mt-7">
              <Link href="#contatti" className="fit-btn fit-btn--pulse">
                <Icon name="calendar" className="h-5 w-5" strokeWidth={2.2} /> Voglio il CRM per la mia palestra
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <Sep />

      {/* FAQ */}
      <section aria-labelledby="fit-faq" className="fit-bg-dots relative isolate overflow-hidden py-16 lg:py-20">
        <div className="container-x">
          <Reveal y={12} blur={0} className="mb-8 text-center">
            <Kicker>Domande frequenti</Kicker>
            <Title id="fit-faq" className="text-[clamp(1.75rem,1.3rem+1.8vw,2.75rem)]">Le domande <G>che ci fanno</G>.</Title>
          </Reveal>
          <Reveal y={12} blur={0}><FitFaq /></Reveal>
          <CtaRow text="Hai un'altra domanda? Parliamone in call, è gratuita." />
        </div>
      </section>

      <Sep />

      {/* CONTATTI: lo stesso modulo del popup, in pagina */}
      <section id="contatti" aria-labelledby="fit-contact" className="fit-band relative isolate overflow-hidden py-20 lg:py-28">
        <div className="fit-squares" aria-hidden="true" />
        <div className="container-x relative grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <Reveal y={12} blur={0}>
            <Kicker>Call gratuita · 30 minuti</Kicker>
            <Title id="fit-contact">Scopri come portare <G>nuovi iscritti</G> in palestra.</Title>
            <p className="mt-5 max-w-lg text-[1.0625rem] text-white/70 fit-sub">In 30 minuti guardiamo insieme la tua situazione e ti diciamo da dove partire. Lasciaci i tuoi dati: subito dopo vedi un video di 4 minuti sul nostro metodo e scegli quando sentirci.</p>
            <ul className="mt-6 grid max-w-md gap-2.5">
              {(
                [
                  ["clock", "Ti richiamiamo entro 24 ore"],
                  ["target", "Analizziamo palestra, zona e numeri"],
                  ["shield", "Una sola palestra per zona"],
                ] as const
              ).map(([ic, t]) => (
                <li key={t} className="flex items-center gap-3 text-[0.9375rem] font-semibold text-white">
                  <span className="fit-ico grid h-9 w-9 shrink-0 place-items-center rounded-lg"><Icon name={ic} className="h-4 w-4" strokeWidth={2.2} /></span>
                  {t}
                </li>
              ))}
            </ul>
            <a href={wa} target="_blank" rel="noopener noreferrer" className="fit-btn fit-btn--ghost mt-7">
              <SocialIcon id="whatsapp" className="h-5 w-5 text-[#25d366]" /> Preferisci WhatsApp? Scrivici
            </a>
          </Reveal>
          <Reveal y={16} blur={0} className="fit-answer relative rounded-3xl p-6 sm:p-8">
            <FitOptinForm idPrefix="fop" />
          </Reveal>
        </div>
      </section>

      <footer className="border-t border-fit-300/15 bg-black py-8">
        <div className="container-x flex flex-wrap items-center justify-between gap-4 text-[0.8125rem] text-white/50">
          <span>© {new Date().getFullYear()} Triskell Agency · Fitness. Un ramo di Triskell Ecosystem.</span>
          <span className="flex items-center gap-4">
            <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-fit-300"><SocialIcon id="whatsapp" className="h-4 w-4" /> Scrivici su WhatsApp</a>
            <Link href="/privacy" className="hover:text-fit-300">Privacy</Link>
          </span>
        </div>
      </footer>
    </div>
  );
}
