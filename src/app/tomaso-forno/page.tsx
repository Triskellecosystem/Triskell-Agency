import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { ContactLinks } from "@/components/sections/ContactLinks";
import { HScroller } from "@/components/sections/HScroller";
import { Section, SectionHeading } from "@/components/ui/Section";
import { SectionGlow } from "@/components/ui/SectionGlow";
import { HeroFx } from "@/components/ui/HeroFx";
import { LightRays } from "@/components/ui/LightRays";
import { LoopVideo } from "@/components/ui/LoopVideo";
import { Icon, type IconName } from "@/components/ui/Icon";
import { GoldText } from "@/components/ui/GoldText";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { Tilt } from "@/components/ui/Tilt";
import { CountUp } from "@/components/motion/CountUp";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { ScrollSlide } from "@/components/motion/ScrollSlide";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Tomaso Forno · Founder",
  description:
    "Chi è Tomaso Forno, founder di Triskell Ecosystem: laureato in chimica, da MCP a Digital Coach (oltre 10 milioni di vendite in un anno), FutureVox e Social Fit, fino a Triskell Agency, Triskell Academy e AI Lab.",
  alternates: { canonical: "/tomaso-forno" },
};

const stats = [
  { value: 10, prefix: "+", suffix: "M€", label: "di vendite in un anno con Digital Coach" },
  { value: 500, suffix: "K", label: "firme online in poco più di un mese" },
  { value: 50, suffix: "", label: "account pubblicitari gestiti in parallelo" },
  { value: 10, suffix: "", label: "imprenditori seguiti one-to-one in Academy" },
];

/** Le aziende del percorso, mostrate come "loghi" tipografici (nessun file di logo ufficiale disponibile). */
const companies = [
  { name: "MCP", note: "Genova · 2019", font: "font-display font-black tracking-[0.18em]" },
  { name: "Digital Coach", note: "Italia · Spagna", font: "font-display font-bold tracking-[-0.02em]" },
  { name: "FutureVox", note: "Genova", font: "font-display font-semibold italic tracking-[-0.01em]" },
  { name: "Social Fit", note: "Fitness & wellness", font: "font-display font-extrabold uppercase tracking-[0.06em]" },
];

interface Step {
  year: string;
  where: string;
  title: string;
  text: string;
  icon: IconName;
  chips: string[];
}

const steps: Step[] = [
  { year: "Inizi", where: "Laurea in chimica", title: "Dalla chimica al digitale", text: "Il metodo scientifico applicato al marketing, imparato sul campo tra stage e agenzie.", icon: "brain", chips: ["Metodo scientifico", "Stage in agenzia"] },
  { year: "2019", where: "MCP · Genova", title: "La prima agenzia, con Cian Pacifico", text: "Clienti trovati di persona, porta a porta: le prime campagne e i primi siti per attività reali.", icon: "handshake", chips: ["Prime campagne", "Primi siti web"] },
  { year: "2020–21", where: "Digital Coach", title: "Oltre 10 milioni di vendite in un anno", text: "Da Sales Manager a business intelligence e operatività, poi campagne e contenuti per l'Italia e la sede in Spagna.", icon: "graduation", chips: ["10M€+ in un anno", "IT + ES"] },
  { year: "~1 anno", where: "FutureVox · Genova", title: "Campagne che hanno cambiato le leggi", text: "Campagne politiche e petizioni con budget fino a 10.000 € al giorno.", icon: "megaphone", chips: ["500K firme", "10K€ / giorno"] },
  { year: "~1,5 anni", where: "Social Fit", title: "Fino a 50 account fitness in parallelo", text: "Campagne per palestre e coaching online, più academy e piattaforme: da WordPress al vibe coding con l'AI.", icon: "dumbbell", chips: ["50 account", "Academy online"] },
  { year: "Dal 2023", where: "Triskell Ecosystem", title: "Competenze digitali, AI e persone", text: "Nasce Triskell Agency, un anno dopo Triskell Academy, oggi anche l'AI Lab.", icon: "rocket", chips: ["3 progetti", "Academy online dal 2027"] },
];

const projects = [
  { name: "Triskell Agency", text: "Campagne, social, siti e AI fatti per te. Oggi soprattutto fitness e wellness.", href: "https://www.triskellagency.com", label: "triskellagency.com", icon: "target" as IconName },
  { name: "Triskell Academy", text: "10 imprenditori già seguiti one-to-one. Dal 2027 anche online, per tutti.", href: "https://triskellacademy.com", label: "triskellacademy.com", icon: "graduation" as IconName },
  { name: "Triskell Ecosystem", text: "Il progetto madre: marketing, AI, automazioni e formazione.", href: "https://www.triskellecosystem.com", label: "triskellecosystem.com", icon: "globe" as IconName },
  { name: "AI Lab", text: "Il laboratorio dove sviluppiamo e lanciamo progetti AI interni.", icon: "cpu" as IconName },
];

const clients = [
  { name: "Forme Fitness", place: "Varese", tag: "Meta Ads", img: "forme-fitness", stat: "30–60", label: "lead al mese, da tre anni" },
  { name: "KinèLab Studio", place: "Milano", tag: "Meta Ads · Lead Ads", img: "kinelab-studio", stat: "~10K€", label: "in 2 mesi con meno di 1.500 € di ADV" },
  { name: "Urban Fitness Lecco", place: "Lecco", tag: "Meta Ads · CRM", img: "urban-fitness", stat: "~1 su 3", label: "contatti che prenotano la prova" },
  { name: "Urban Fitness Piranesi", place: "Milano", tag: "Meta Ads · Social", img: "urban-fitness-piranesi", stat: "300+", label: "contatti e 30 nuovi clienti in 8 mesi" },
  { name: "Mela Med & Fitness", place: "Avellino", tag: "ADV · Social · AI", img: "mela-med", stat: "3 anni", label: "di collaborazione, con l'AI che segue i contatti" },
  { name: "Mela Med & Fitness Montoro", place: "Montoro", tag: "Meta Ads", img: "mela-montoro", stat: "10K€", label: "nei primi 4 mesi con 1.200 € di ADV" },
  { name: "Vip Fit Monza", place: "Monza", tag: "Meta Ads locali", img: "vip-fit", stat: "500+", label: "contatti in un anno" },
  { name: "Unni Rugby Valcuvia", place: "Cassano Valcuvia", tag: "Meta Ads · Social", img: "unni-rugby", stat: "15+", label: "nuove iscrizioni a settembre" },
  { name: "ForMe Fitness at Home", place: "Coaching online", tag: "Piattaforma", img: "forme-at-home", stat: "Da 0", label: "a piattaforma con percorsi in vendita" },
  { name: "Gabriele Gatti", place: "Meda", tag: "Sito · Meta Ads", img: "gabriele-gatti", stat: "10–30", label: "richieste di appuntamento al mese" },
  { name: "Emme Diffusion Academy", place: "Genova", tag: "Google Ads", img: "emme-diffusion", stat: "20–30", label: "contatti a campagna" },
];

/** Strumenti usati ogni giorno: loghi ufficiali (Simple Icons) in public/logos/tools. */
const toolGroups: { title: string; icon: IconName; tools: { name: string; logo?: string }[] }[] = [
  { title: "Advertising", icon: "target", tools: [{ name: "Meta Ads", logo: "meta" }, { name: "Google Ads", logo: "googleads" }, { name: "Google Analytics", logo: "googleanalytics" }, { name: "Tag Manager", logo: "googletagmanager" }] },
  { title: "Social e contenuti", icon: "clapperboard", tools: [{ name: "Instagram", logo: "instagram" }, { name: "Facebook", logo: "facebook" }, { name: "YouTube", logo: "youtube" }, { name: "TikTok", logo: "tiktok" }] },
  { title: "Siti e AI", icon: "sparkles", tools: [{ name: "Claude", logo: "claude" }, { name: "Next.js", logo: "nextdotjs" }, { name: "Vercel", logo: "vercel" }, { name: "WordPress", logo: "wordpress" }, { name: "Supabase", logo: "supabase" }, { name: "GitHub", logo: "github" }] },
  { title: "CRM e automazioni", icon: "workflow", tools: [{ name: "Brevo", logo: "brevo" }, { name: "n8n", logo: "n8n" }, { name: "WhatsApp", logo: "whatsapp" }, { name: "Calendly", logo: "calendly" }] },
];

const socials = [
  { name: "YouTube", sub: "Triskell Ecosystem", href: "https://youtube.com/@triskellecosystem", id: "youtube" as const, logo: "youtube" },
  { name: "Instagram", sub: "Triskell Ecosystem", href: "https://www.instagram.com/triskell_ecosystem", id: "instagram" as const, logo: "instagram" },
  { name: "TikTok", sub: "Triskell Ecosystem", href: "https://www.tiktok.com/@triskell.ecosystem", id: "tiktok" as const, logo: "tiktok" },
  { name: "Instagram", sub: "Triskell Agency", href: "https://www.instagram.com/triskell_agency/", id: "instagram" as const, logo: "instagram" },
];

const team: { name: string; role: string; text: string; photo?: string; href?: string; link?: string; tag: string }[] = [
  { name: "William Argintieri", role: "Web Designer & Creative Developer", tag: "LyamFlow", text: "Progetta e sviluppa siti ed esperienze digitali su misura.", photo: "/team/william-close.webp", href: "https://lyamflow.com", link: "lyamflow.com" },
  { name: "Cian Pacifico", role: "Partner storico · Marketer", tag: "Dal 2019", text: "Con Tomaso ha fondato MCP. 400+ progetti in 11 paesi, anche per Beast Philanthropy, la fondazione di MrBeast.", photo: "/team/cian-pacifico.webp", href: "https://cianpacifico.com", link: "cianpacifico.com" },
  { name: "Greg Ragusa", role: "Esperto YouTube", tag: "60 canali", text: "Oltre 100.000 € in 2 anni con la YouTube Automation e un canale a 200.000+ visualizzazioni in 28 giorni.", photo: "/team/greg-ragusa.webp", href: "https://www.youtube.com/@GregRagusaYoutube", link: "@GregRagusaYoutube" },
  { name: "Edoardo Giani", role: "Partner", tag: "Partner", text: "Collabora con il team sui progetti dei clienti.", href: "https://www.instagram.com/edoardo.giani/", link: "@edoardo.giani" },
];

const creators: { name: string; handle: string; href: string; photo?: string }[] = [
  { name: "Leonardo Pippa", handle: "leonardo316p", href: "https://www.instagram.com/leonardo316p/" },
  { name: "Matteo Miloni", handle: "scalaconmatte", href: "https://www.instagram.com/scalaconmatte/" },
];

const initials = (name: string) =>
  name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);

/** Foto professionale in un anello che ruota piano, con due numeri appoggiati sopra e la foto "al lavoro". */
function HeroPhoto() {
  return (
    <div className="relative mx-auto w-full max-w-[24rem] pb-10">
      <div className="relative mx-auto aspect-square w-[min(21rem,82vw)]">
        <div aria-hidden="true" className="tf-ring tf-ring-spin absolute -inset-2 rounded-full opacity-90 blur-[1px]" />
        <div aria-hidden="true" className="absolute -inset-10 rounded-full bg-azure-glow/25 blur-3xl" />
        <div className="absolute inset-0 overflow-hidden rounded-full border-4 border-night bg-[#ebe7e2]">
          <Image src="/team/tomaso-pro.webp" alt="Tomaso Forno, ritratto professionale" fill priority sizes="21rem" className="object-cover" />
        </div>
      </div>
      <div className="absolute -left-2 top-6 rounded-2xl border border-line-strong bg-night-raised/90 px-4 py-3 shadow-xl backdrop-blur max-sm:left-0">
        <p className="font-display text-[1.375rem] font-bold leading-none text-gold-300">+10M€</p>
        <p className="mt-1 text-[0.6875rem] text-fg-2">di vendite in un anno</p>
      </div>
      <div className="absolute -right-2 top-[42%] rounded-2xl border border-line-strong bg-night-raised/90 px-4 py-3 shadow-xl backdrop-blur max-sm:right-0">
        <p className="font-display text-[1.375rem] font-bold leading-none text-azure-300">100K+</p>
        <p className="mt-1 text-[0.6875rem] text-fg-2">lead generati</p>
      </div>
      <div className="absolute bottom-0 left-1/2 flex -translate-x-1/2 items-center gap-3 whitespace-nowrap rounded-full border border-gold-400/40 bg-night-raised/95 py-1.5 pl-1.5 pr-4 shadow-xl backdrop-blur">
        <span className="relative h-9 w-9 overflow-hidden rounded-full">
          <Image src="/brand/triskell-medallion-128.webp" alt="" fill sizes="2.25rem" />
        </span>
        <span className="text-[0.8125rem] font-semibold text-fg">
          Founder · <span className="text-gold-300">Triskell Ecosystem</span>
        </span>
      </div>
    </div>
  );
}

export default function TomasoPage() {
  return (
    <>
      <PageHero
        overline="Founder · Triskell"
        title="Tomaso [Forno]"
        line="Laureato in chimica, oggi guida un ecosistema di progetti tra marketing e AI. Dalle campagne porta a porta a Genova agli oltre 10 milioni di vendite con Digital Coach."
        crumbs={[{ label: "Chi siamo", href: "/chi-siamo" }, { label: "Tomaso Forno" }]}
        aside={<HeroPhoto />}
        backdrop={
          <>
            <HeroFx horizon={86} vx={72} />
            <LightRays x={74} y={40} size={40} />
          </>
        }
      />

      {/* 1 · Numeri e aziende — blu medio */}
      <Section id="numeri" labelledBy="numeri-title" className="tf-mid">
        <h2 id="numeri-title" className="sr-only">
          I numeri e le aziende del percorso
        </h2>
        <RevealGroup className="grid grid-cols-2 gap-4 lg:grid-cols-4" stagger={0.08}>
          {stats.map((s) => (
            <RevealItem key={s.label} y={20} className="tf-card-dark rounded-[1.5rem] p-5 sm:p-6">
              <p className="font-display text-[clamp(2rem,1.5rem+2vw,3rem)] font-bold leading-none text-gold-300">
                <CountUp value={s.value} prefix={s.prefix} suffix={s.suffix} />
              </p>
              <p className="mt-2 text-small text-fg-2">{s.label}</p>
            </RevealItem>
          ))}
        </RevealGroup>
        <p className="mb-5 mt-12 text-center text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-fg-3">Ha lavorato con e per</p>
        <RevealGroup className="grid grid-cols-2 gap-3 md:grid-cols-4" stagger={0.06}>
          {companies.map((c) => (
            <RevealItem key={c.name} y={14} className="grid h-24 place-items-center rounded-2xl border border-line-strong bg-night/40 px-4 text-center">
              <span>
                <span className={`block text-[clamp(1.125rem,1rem+0.6vw,1.5rem)] leading-none text-fg ${c.font}`}>{c.name}</span>
                <span className="mt-1.5 block text-[0.6875rem] uppercase tracking-[0.14em] text-fg-3">{c.note}</span>
              </span>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      {/* 2 · Percorso — bianco, schede che si sovrappongono allo scroll */}
      <Section id="percorso" labelledBy="percorso-title" className="tf-white">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:self-start">
            <SectionHeading id="percorso-title" overline="Il percorso" title="Passo dopo [passo]" line="Sei tappe, una competenza in più ogni volta. Scorri: ogni scheda si appoggia sulla precedente." />
            <div className="mt-8 hidden gap-3 lg:grid">
              {[
                { v: "6", l: "esperienze" },
                { v: "4", l: "agenzie e aziende" },
                { v: "3", l: "progetti Triskell" },
              ].map((x) => (
                <div key={x.l} className="flex items-baseline gap-3 border-b border-line pb-3">
                  <span className="font-display text-[2rem] font-bold leading-none text-gold-300">{x.v}</span>
                  <span className="text-small text-fg-2">{x.l}</span>
                </div>
              ))}
            </div>
          </div>
          <ol className="relative">
            {steps.map((s, i) => (
              <li key={s.where} className="tf-stack-item" style={{ "--k": i } as React.CSSProperties}>
                <article className="tf-stack-card tf-card-light relative grid gap-4 overflow-hidden rounded-[1.75rem] p-6 sm:grid-cols-[auto_1fr] sm:gap-6 sm:p-7">
                  <span aria-hidden="true" className="pointer-events-none absolute right-5 top-4 font-display text-[3.5rem] font-bold leading-none tracking-[-0.06em] text-[#0a1a2c]/[0.07]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[#0a1a2c] text-[#f7c85c]">
                    <Icon name={s.icon} className="h-6 w-6" />
                  </span>
                  <div className="relative min-w-0">
                    <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-azure-300">
                      {s.year} · <span className="text-gold-300">{s.where}</span>
                    </p>
                    <h3 className="mt-1.5 font-display text-[clamp(1.25rem,1.1rem+0.6vw,1.625rem)] font-bold leading-tight tracking-[-0.02em] text-fg">{s.title}</h3>
                    <p className="mt-2 text-[0.9375rem] leading-relaxed text-fg-2">{s.text}</p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {s.chips.map((c) => (
                        <li key={c} className="rounded-full border border-[#e9d3a4] bg-[#fdf6e7] px-3 py-1 text-[0.75rem] font-semibold text-[#86550b]">
                          {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-gold-500 via-gold-300 to-azure-300" style={{ width: `${((i + 1) / steps.length) * 100}%` }} />
                </article>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* 3 · Ecosistema — scuro, schede che entrano da destra e da sinistra */}
      <Section id="progetti" labelledBy="progetti-title" className="overflow-x-clip">
        <SectionGlow />
        <SectionHeading id="progetti-title" overline="Triskell Ecosystem" title="Un ecosistema [di progetti]" line="Prima l'agenzia, un anno dopo l'Academy, oggi anche l'AI Lab." align="center" />
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {projects.map((p, i) => {
            const body = (
              <>
                <div className="flex items-center gap-4">
                  <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl border border-gold-400/40">
                    <Image src="/brand/triskell-medallion-128.webp" alt="" fill sizes="3.5rem" />
                  </span>
                  <div>
                    <h3 className="font-display text-[1.375rem] font-bold leading-tight text-fg">{p.name}</h3>
                    <p className="flex items-center gap-1.5 text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-azure-300">
                      <Icon name={p.icon} className="h-3.5 w-3.5" /> {p.href ? "Online" : "Interno"}
                    </p>
                  </div>
                </div>
                <p className="mt-4 flex-1 text-body text-fg-2">{p.text}</p>
                {p.href && (
                  <span className="mt-5 inline-flex items-center gap-1.5 self-start rounded-full border border-gold-400/40 bg-gold-300/[0.06] px-4 py-2 text-small font-semibold text-gold-300 transition-colors group-hover:bg-gold-300/[0.14]">
                    {p.label} <Icon name="arrow-up-right" className="h-4 w-4" />
                  </span>
                )}
              </>
            );
            const cls = "tf-card-dark group flex h-full flex-col rounded-[1.75rem] p-6 sm:p-7 transition-colors hover:border-gold-400/50";
            return (
              <ScrollSlide key={p.name} from={i % 2 ? "right" : "left"} className="h-full">
                {p.href ? (
                  <a href={p.href} target="_blank" rel="noopener noreferrer" className={cls}>
                    {body}
                  </a>
                ) : (
                  <div className={cls}>{body}</div>
                )}
              </ScrollSlide>
            );
          })}
        </div>
      </Section>

      {/* 4 · Clienti — chiaro, carosello orizzontale */}
      <Section id="clienti" labelledBy="clienti-title" className="tf-light">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading id="clienti-title" overline="Campagne e clienti" title="Risultati [reali]" line="Alcune attività seguite con Triskell, con i loro numeri. Scorri a destra." />
          <Link href="/risultati" className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-white px-5 py-2.5 text-small font-semibold text-fg transition-colors hover:border-gold-600">
            Tutti i casi studio <Icon name="arrow-right" className="h-4 w-4" />
          </Link>
        </div>
        <HScroller label="Clienti e risultati" tone="light" className="mt-10" itemClassName="w-[min(19rem,82vw)]">
          {[
            ...clients.map((c) => (
              <article key={c.name} className="tf-card-light flex h-full flex-col overflow-hidden rounded-[1.5rem]">
                <div className="relative aspect-[16/10]">
                  <Image src={`/cases/${c.img}.webp`} alt={`${c.name}, ${c.place}`} fill sizes="19rem" className="object-cover" />
                  <span className="absolute left-3 top-3 rounded-full bg-[#0a1a2c]/85 px-3 py-1 text-[0.6875rem] font-semibold text-[#f7c85c] backdrop-blur">{c.tag}</span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="font-display text-[2rem] font-bold leading-none text-gold-300">{c.stat}</p>
                  <p className="mt-1 text-small text-fg-2">{c.label}</p>
                  <p className="mt-auto border-t border-line pt-3 font-display text-[1rem] font-bold text-fg">
                    {c.name} <span className="font-sans text-[0.8125rem] font-normal text-fg-3">· {c.place}</span>
                  </p>
                </div>
              </article>
            )),
            <Link key="next" href="/contatti" className="flex h-full min-h-[22rem] flex-col items-center justify-center gap-3 rounded-[1.5rem] bg-[#0a1a2c] p-6 text-center">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-[image:var(--gradient-gold-btn)] text-[#0a1a2c]">
                <Icon name="plus" className="h-7 w-7" />
              </span>
              <span className="font-display text-[1.25rem] font-bold text-white">Il prossimo potrebbe essere il tuo</span>
              <span className="text-small font-semibold text-[#f7c85c]">Prenota una call gratuita →</span>
            </Link>,
          ]}
        </HScroller>
      </Section>

      {/* 5 · Crescita organica — scuro */}
      <Section id="contenuti" labelledBy="contenuti-title" className="overflow-x-clip">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
          <div>
            <SectionHeading id="contenuti-title" overline="Crescita organica" title="Centinaia di migliaia [di views]" line="Singoli contenuti oltre le centinaia di migliaia di visualizzazioni e clienti arrivati dal profilo, senza pubblicità. Lo stesso approccio lo portiamo ai clienti." />
            <RevealGroup className="mt-8 grid grid-cols-3 gap-3" stagger={0.08}>
              {[
                { v: "100K+", l: "views con un contenuto" },
                { v: "1.000+", l: "commenti su un post" },
                { v: "0 €", l: "di ADV per i clienti organici" },
              ].map((x) => (
                <RevealItem key={x.l} y={16} className="tf-card-dark rounded-2xl p-4">
                  <p className="font-display text-[clamp(1.375rem,1.1rem+1vw,1.875rem)] font-bold leading-none text-gold-300">{x.v}</p>
                  <p className="mt-1.5 text-[0.75rem] leading-snug text-fg-2">{x.l}</p>
                </RevealItem>
              ))}
            </RevealGroup>
            <ul className="mt-6 grid grid-cols-2 gap-3">
              {socials.map((x) => (
                <li key={x.href}>
                  <a href={x.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-2xl border border-line-strong bg-surface/60 p-3 transition-colors hover:border-gold-400/60">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white">
                      <Image src={`/logos/tools/${x.logo}.svg`} alt="" width={22} height={22} />
                    </span>
                    <span className="min-w-0 leading-tight">
                      <span className="block text-small font-semibold text-fg">{x.name}</span>
                      <span className="block truncate text-[0.75rem] text-fg-3">{x.sub}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative grid grid-cols-[1fr_auto] items-end gap-5">
            <ScrollSlide from="left">
              <Tilt max={4} className="overflow-hidden rounded-[1.5rem] border border-line-strong bg-white shadow-[0_40px_80px_-40px_rgb(0_0_0/0.9)]">
                <div className="relative aspect-[1400/788]">
                  <Image src="/social/youtube-channel.webp" alt="Canale YouTube Triskell Ecosystem: video sulle novità AI con avatar" fill sizes="(min-width: 1024px) 26rem, 60vw" className="object-cover object-left-top" />
                </div>
              </Tilt>
            </ScrollSlide>
            <ScrollSlide from="right" className="w-[clamp(8.5rem,20vw,12rem)]">
              <div className="overflow-hidden rounded-[2rem] border-[5px] border-surface-3 bg-black shadow-[0_30px_70px_-30px_rgb(0_0_0/0.8)]">
                <LoopVideo className="block aspect-[400/766] w-full object-cover" src="/social/instagram-feed.mp4" poster="/social/instagram-profile.webp" />
              </div>
            </ScrollSlide>
          </div>
        </div>
      </Section>

      {/* 6 · Strumenti — bianco, loghi ufficiali */}
      <Section id="strumenti" labelledBy="strumenti-title" className="tf-white">
        <SectionHeading id="strumenti-title" overline="Gli strumenti" title="Quello che usa [ogni giorno]" line="Piattaforme pubblicitarie, social, AI e automazioni: lo stack con cui lavoriamo per i clienti." align="center" />
        <RevealGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" stagger={0.08}>
          {toolGroups.map((g) => (
            <RevealItem key={g.title} y={20} className="tf-card-light rounded-[1.5rem] p-5">
              <p className="flex items-center gap-2 text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-fg-3">
                <Icon name={g.icon} className="h-4 w-4 text-gold-300" /> {g.title}
              </p>
              <ul className="mt-4 grid grid-cols-2 gap-2.5">
                {g.tools.map((t) => (
                  <li key={t.name} className="tf-logo-tile flex flex-col items-center gap-2 rounded-xl border border-line bg-[#f7f9fc] px-2 py-3 text-center">
                    {t.logo && <Image src={`/logos/tools/${t.logo}.svg`} alt="" width={28} height={28} className="tf-logo h-7 w-7" />}
                    <span className="text-[0.75rem] font-semibold leading-tight text-fg">{t.name}</span>
                  </li>
                ))}
              </ul>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      {/* 7 · Team — blu medio, schede con foto grande */}
      <Section id="team" labelledBy="team-title" className="tf-mid">
        <SectionHeading id="team-title" overline="Il team" title="Non è [da solo]" line="Collaboratori interni e partner esterni, sempre più dentro il team." align="center" />
        <RevealGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" stagger={0.08}>
          {team.map((p) => (
            <RevealItem key={p.name} y={24} className="h-full">
              <Tilt max={5} className="h-full">
                <article className="tf-card-dark group flex h-full flex-col overflow-hidden rounded-[1.75rem] transition-colors hover:border-gold-400/50">
                  <div className="relative aspect-[4/4.4] overflow-hidden bg-gradient-to-b from-cobalt-600 to-night">
                    {p.photo ? (
                      <Image src={p.photo} alt={p.name} fill sizes="(min-width: 1024px) 18rem, (min-width: 640px) 45vw, 92vw" className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]" />
                    ) : (
                      <span aria-hidden="true" className="absolute inset-0 grid place-items-center">
                        <span className="grid h-28 w-28 place-items-center rounded-full bg-[image:var(--gradient-gold-btn)] font-display text-[2.5rem] font-bold text-night">{initials(p.name)}</span>
                      </span>
                    )}
                    <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#061725] to-transparent" />
                    <span className="absolute left-3 top-3 rounded-full bg-night/80 px-3 py-1 text-[0.6875rem] font-semibold text-gold-300 backdrop-blur">{p.tag}</span>
                    <h3 className="absolute bottom-3 left-4 right-4 font-display text-[1.25rem] font-bold leading-tight text-fg">{p.name}</h3>
                  </div>
                  <div className="flex flex-1 flex-col p-5 pt-3">
                    <p className="text-[0.8125rem] font-semibold text-gold-300">{p.role}</p>
                    <p className="mt-2 flex-1 text-small text-fg-2">{p.text}</p>
                    {p.href && (
                      <a href={p.href} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1.5 self-start rounded-full border border-line-strong px-3.5 py-1.5 text-[0.8125rem] font-semibold text-fg transition-colors hover:border-gold-400/60 hover:text-gold-300">
                        {p.link} <Icon name="arrow-up-right" className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </article>
              </Tilt>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      {/* 8 · Creator — scuro */}
      <Section id="creator" labelledBy="creator-title" className="overflow-x-clip">
        <SectionGlow />
        <SectionHeading id="creator-title" overline="Partnership" title="Creator [di spessore]" line="Collaboratori stretti: contenuti, idee e crescita fatti insieme." align="center" />
        <div className="mx-auto mt-12 grid max-w-4xl gap-5 sm:grid-cols-2">
          {creators.map((c, i) => (
            <ScrollSlide key={c.handle} from={i % 2 ? "right" : "left"}>
              <a href={c.href} target="_blank" rel="noopener noreferrer" className="tf-card-dark group flex items-center gap-5 rounded-[1.75rem] p-5 transition-colors hover:border-gold-400/50 sm:p-6">
                <span className="relative grid h-24 w-24 shrink-0 place-items-center rounded-full p-[3px] [background:linear-gradient(135deg,#feda75,#fa7e1e,#d62976,#962fbf,#4f5bd5)]">
                  <span className="relative grid h-full w-full place-items-center overflow-hidden rounded-full border-[3px] border-night bg-surface-2 font-display text-[1.75rem] font-bold text-fg">
                    {c.photo ? <Image src={c.photo} alt={c.name} fill sizes="6rem" className="object-cover" /> : initials(c.name)}
                  </span>
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-[1.375rem] font-bold leading-tight text-fg">{c.name}</span>
                  <span className="mt-0.5 flex items-center gap-1.5 text-small text-fg-2">
                    <SocialIcon id="instagram" className="h-4 w-4" /> @{c.handle}
                  </span>
                  <span className="mt-2 inline-block rounded-full border border-gold-400/40 bg-gold-300/[0.06] px-3 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-gold-300">Creator partner</span>
                </span>
                <Icon name="arrow-up-right" className="ml-auto h-5 w-5 shrink-0 text-fg-3 transition-colors group-hover:text-gold-300" />
              </a>
            </ScrollSlide>
          ))}
        </div>
      </Section>

      {/* 9 · Visione — chiaro */}
      <Section id="visione" labelledBy="visione-title" className="tf-light">
        <Reveal y={20} className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <h2 id="visione-title" className="sr-only">
            La visione
          </h2>
          <span className="relative h-20 w-20 overflow-hidden rounded-full border-4 border-white shadow-lg">
            <Image src="/team/tomaso-pro.webp" alt="" fill sizes="5rem" className="object-cover" />
          </span>
          <p className="mt-6 font-display text-h2 font-bold text-fg">
            <GoldText text="«L'AI ti permette di donare al mondo [ogni idea] che prima avresti messo nel cassetto.»" />
          </p>
          <p className="mt-4 text-small font-semibold text-fg-3">Tomaso Forno · Founder di Triskell Ecosystem</p>
        </Reveal>
      </Section>

      <CtaBand content={site.cta.generic} />
      <ContactLinks />
    </>
  );
}
