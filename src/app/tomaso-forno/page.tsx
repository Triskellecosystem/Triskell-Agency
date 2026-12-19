import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { ContactLinks } from "@/components/sections/ContactLinks";
import { Section, SectionHeading } from "@/components/ui/Section";
import { SectionGlow } from "@/components/ui/SectionGlow";
import { HeroFx } from "@/components/ui/HeroFx";
import { LightRays } from "@/components/ui/LightRays";
import { LoopVideo } from "@/components/ui/LoopVideo";
import { Icon, type IconName } from "@/components/ui/Icon";
import { GoldText } from "@/components/ui/GoldText";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { CountUp } from "@/components/motion/CountUp";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Tomaso Forno · Founder",
  description:
    "Chi è Tomaso Forno, founder di Triskell Ecosystem: laureato in chimica, da MCP a Digital Coach (oltre 10 milioni di vendite in un anno), FutureVox e Social Fit, fino a Triskell Agency, Triskell Academy e AI Lab.",
  alternates: { canonical: "/tomaso-forno" },
};

const stats = [
  { value: 10, prefix: "+", suffix: "M€", label: "di vendite in un anno con Digital Coach" },
  { value: 500, suffix: "K", label: "firme online raccolte in poco più di un mese" },
  { value: 50, suffix: "", label: "account pubblicitari gestiti in parallelo" },
  { value: 10, suffix: "", label: "imprenditori seguiti one-to-one in Academy" },
];

interface Step {
  when: string;
  where: string;
  title: string;
  text: string;
  icon: IconName;
  points: string[];
  highlight?: { value: string; label: string }[];
}

const steps: Step[] = [
  {
    when: "Gli inizi",
    where: "Laurea in chimica",
    title: "Dalla chimica al digitale",
    text: "Laureato in chimica, durante gli studi si appassiona al digitale. Inizia da zero: stage e piccole esperienze in diverse agenzie, imparando il mestiere sul campo.",
    icon: "brain",
    points: ["Metodo scientifico applicato al marketing", "Stage in diverse agenzie", "Prime competenze digitali"],
  },
  {
    when: "2019",
    where: "MCP · Genova",
    title: "La prima agenzia, con Cian Pacifico",
    text: "Avvia da freelance, con Cian Pacifico (oggi il suo partner storico), MCP: un'agenzia di digital marketing per le attività del territorio di Genova, poi cresciuta oltre. I clienti si cercavano di persona, porta a porta.",
    icon: "handshake",
    points: ["Clienti trovati di persona", "Prime campagne pubblicitarie", "Primi siti web per clienti reali"],
  },
  {
    when: "2020 – 2021",
    where: "Digital Coach",
    title: "Da Sales Manager a oltre 10 milioni di vendite",
    text: "In circa un anno e mezzo passa dalle vendite in prima persona alla guida operativa: come Sales Manager vende, poi cura business intelligence e operatività, rinnovando gli strumenti che trasformano i venditori in digital sales. Infine crea contenuti e campagne per Digital Coach, in Italia e per la sede in Spagna.",
    icon: "graduation",
    points: ["Sales Manager con ottimi risultati di vendita diretta", "Business intelligence e strumenti per i sales", "Campagne e contenuti per percorsi di formazione high ticket"],
    highlight: [
      { value: "10M€+", label: "di vendite in un anno" },
      { value: "IT + ES", label: "Italia e sede in Spagna" },
    ],
  },
  {
    when: "Circa un anno",
    where: "FutureVox · Genova",
    title: "Campagne che hanno cambiato le leggi",
    text: "In un'agenzia giovane e innovativa va ancora più a fondo nelle competenze digitali: gestisce campagne tra le più difficili, spesso politiche, con budget fino a 10.000 € al giorno. Con le firme online raccolte, alcune leggi sono state cambiate.",
    icon: "megaphone",
    points: ["Campagne politiche e petizioni online", "Budget fino a 10.000 € al giorno", "Fino a 500.000 firme in poco più di un mese"],
    highlight: [
      { value: "500K", label: "firme online" },
      { value: "10K€", label: "di ADV al giorno" },
    ],
  },
  {
    when: "Circa un anno e mezzo",
    where: "Social Fit",
    title: "Fino a 50 account fitness in parallelo",
    text: "In un'agenzia di performance marketing e social per palestre, associazioni sportive e coaching online gestisce le campagne di tutti i clienti. Costruisce anche academy e piattaforme di formazione online quando servivano ancora WordPress e molta tecnica: è lì che nascono le competenze di web design, poi diventate vibe coding con l'AI.",
    icon: "dumbbell",
    points: ["Campagne per palestre, wellness e coaching online", "Fino a 50 account pubblicitari in parallelo", "Academy e piattaforme di allenamento online"],
    highlight: [{ value: "50", label: "account in parallelo" }],
  },
  {
    when: "Dal 2023",
    where: "Triskell Ecosystem",
    title: "Competenze digitali, AI e persone",
    text: "Lascia Social Fit perché vuole un servizio di qualità vera e fonda Triskell Ecosystem: le competenze digitali e la passione per l'AI unite alle competenze umane, in un ecosistema di progetti. Prima nasce Triskell Agency, un anno dopo Triskell Academy, oggi c'è anche l'AI Lab.",
    icon: "rocket",
    points: ["Triskell Agency: si sta allargando nel fitness, nel wellness e in altre nicchie scelte", "Triskell Academy: 10 imprenditori in percorsi one-to-one high ticket", "AI Lab: progetti sviluppati e lanciati internamente"],
    highlight: [
      { value: "3", label: "progetti nell'ecosistema" },
      { value: "2027", label: "Academy online per tutti" },
    ],
  },
];

/** I progetti dell'ecosistema, con i loro siti. */
const projects = [
  { name: "Triskell Ecosystem", text: "Il progetto madre: marketing, AI, automazioni e formazione.", href: "https://www.triskellecosystem.com", label: "triskellecosystem.com", icon: "globe" as IconName },
  { name: "Triskell Agency", text: "Campagne, social, siti e AI fatti per te. Oggi soprattutto fitness e wellness.", href: "https://www.triskellagency.com", label: "triskellagency.com", icon: "target" as IconName },
  { name: "Triskell Academy", text: "10 imprenditori già seguiti one-to-one. Dal 2027 anche online, per tutti.", href: "https://triskellacademy.com", label: "triskellacademy.com", icon: "graduation" as IconName },
  { name: "AI Lab", text: "Il laboratorio dove sviluppiamo e lanciamo progetti AI interni.", icon: "cpu" as IconName },
];

/** Creator con cui collaboriamo stabilmente. */
const creators = [
  { handle: "leonardo316p", href: "https://www.instagram.com/leonardo316p/" },
  { handle: "scalaconmatte", href: "https://www.instagram.com/scalaconmatte/" },
];

const socials = [
  { name: "YouTube · Triskell Ecosystem", href: "https://youtube.com/@triskellecosystem", id: "youtube" as const },
  { name: "Instagram · Triskell Ecosystem", href: "https://www.instagram.com/triskell_ecosystem", id: "instagram" as const },
  { name: "TikTok · Triskell Ecosystem", href: "https://www.tiktok.com/@triskell.ecosystem", id: "tiktok" as const },
  { name: "Instagram · Triskell Agency", href: "https://www.instagram.com/triskell_agency/", id: "instagram" as const },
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

const brands = ["MCP", "Digital Coach", "FutureVox", "Social Fit", "Triskell Ecosystem", "Triskell Agency", "Triskell Academy"];

const team = [
  {
    name: "Tomaso Forno",
    role: "Founder · Strategia, ADV e AI",
    text: "Guida la strategia, le campagne e i progetti AI di ogni cliente.",
    photo: "/team/tomaso-close.webp",
  },
  {
    name: "William Argintieri",
    role: "Web Designer & Creative Developer",
    text: "Fondatore di LyamFlow: progetta e sviluppa siti ed esperienze digitali su misura.",
    photo: "/team/william-close.webp",
    href: "https://lyamflow.com",
    link: "lyamflow.com",
  },
  {
    name: "Cian Pacifico",
    role: "Partner storico · Marketer e visual storyteller",
    text: "Con Tomaso ha fondato MCP nel 2019. Da Genova ha seguito oltre 400 progetti in 11 paesi dal 2013, tra strategia, Google e Meta Ads, siti, CRM e automazioni, anche per Beast Philanthropy, la fondazione di MrBeast.",
    photo: "/team/cian-pacifico.webp",
    href: "https://cianpacifico.com",
    link: "cianpacifico.com",
  },
  {
    name: "Greg Ragusa",
    role: "Esperto YouTube",
    text: "Ha creato e gestito 60 canali YouTube. A 22 anni ha generato oltre 100.000 € in 2 anni con la YouTube Automation e ha fatto crescere un canale di 1.000+ iscritti e 200.000+ visualizzazioni in 28 giorni.",
    photo: "/team/greg-ragusa.webp",
    href: "https://www.youtube.com/@GregRagusaYoutube",
    link: "YouTube · @GregRagusaYoutube",
  },
  {
    name: "Edoardo Giani",
    role: "Partner",
    text: "Collabora con il team sui progetti dei clienti.",
    href: "https://www.instagram.com/edoardo.giani/",
    link: "Instagram · @edoardo.giani",
  },
] as { name: string; role: string; text: string; photo?: string; href?: string; link?: string }[];

function initials(name: string) {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);
}

/** Foto professionale con due numeri appoggiati sopra, a lato del titolo. */
function HeroPhoto() {
  return (
    <div className="relative mx-auto w-full max-w-[26rem]">
      <div className="relative aspect-[1199/1312] overflow-hidden rounded-[2rem] border border-line-strong shadow-[0_40px_90px_-40px_rgb(11_129_177/0.7)]">
        <Image src="/team/tomaso-close.webp" alt="Tomaso Forno alla scrivania, con il portatile" fill priority sizes="(min-width: 1024px) 26rem, 90vw" className="object-cover" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-night/90 to-transparent" />
        <p className="absolute bottom-5 left-5 font-display text-[1.125rem] font-bold text-fg">
          Tomaso Forno
          <span className="block text-[0.8125rem] font-medium text-gold-300">Founder · Triskell</span>
        </p>
      </div>
      <div className="absolute -left-4 top-8 rounded-2xl border border-line-strong bg-night-raised/90 px-4 py-3 backdrop-blur max-sm:-left-1">
        <p className="font-display text-[1.375rem] font-bold leading-none text-gold-300">+5M€</p>
        <p className="mt-1 text-[0.6875rem] text-fg-2">budget ADV gestito</p>
      </div>
      <div className="absolute -right-4 top-1/2 rounded-2xl border border-line-strong bg-night-raised/90 px-4 py-3 backdrop-blur max-sm:-right-1">
        <p className="font-display text-[1.375rem] font-bold leading-none text-azure-300">100K+</p>
        <p className="mt-1 text-[0.6875rem] text-fg-2">lead generati</p>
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
        line="Laureato in chimica, founder di Triskell Ecosystem. Dalle prime campagne porta a porta a Genova agli oltre 10 milioni di vendite con Digital Coach, fino al suo ecosistema di progetti tra marketing e AI."
        crumbs={[{ label: "Chi siamo", href: "/chi-siamo" }, { label: "Tomaso Forno" }]}
        aside={<HeroPhoto />}
        backdrop={
          <>
            <HeroFx horizon={86} vx={72} />
            <LightRays x={74} y={40} size={40} />
          </>
        }
      />

      {/* Numeri */}
      <Section id="numeri" labelledBy="numeri-title" className="pt-[clamp(1rem,2vw,2rem)]">
        <h2 id="numeri-title" className="sr-only">
          I numeri di Tomaso
        </h2>
        <RevealGroup className="grid grid-cols-2 gap-4 lg:grid-cols-4" stagger={0.08}>
          {stats.map((s) => (
            <RevealItem key={s.label} y={20} className="rounded-3xl border border-line bg-surface/60 p-5 sm:p-6">
              <p className="font-display text-[clamp(2rem,1.5rem+2vw,3rem)] font-bold leading-none text-gold-300">
                <CountUp value={s.value} prefix={s.prefix} suffix={s.suffix} />
              </p>
              <p className="mt-2 text-small text-fg-2">{s.label}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      {/* Aziende del percorso */}
      <div className="container-x pb-4">
        <p className="mb-4 text-center text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-fg-3">Ha lavorato con e per</p>
        <ul className="flex flex-wrap justify-center gap-3">
          {brands.map((b) => (
            <li key={b} className="rounded-full border border-line-strong bg-surface/60 px-5 py-2.5 font-display text-[1rem] font-bold tracking-[-0.01em] text-fg">
              {b}
            </li>
          ))}
        </ul>
      </div>

      {/* Percorso */}
      <Section id="percorso" labelledBy="percorso-title">
        <SectionGlow />
        <SectionHeading id="percorso-title" overline="Il percorso" title="Il percorso, [passo dopo passo]" line="Dalla chimica al digitale: ogni esperienza ha aggiunto una competenza a quello che oggi è Triskell." />
        <ol className="relative mt-12 grid gap-6 before:absolute before:bottom-4 before:left-[1.375rem] before:top-4 before:w-px before:bg-gradient-to-b before:from-gold-300/60 before:via-azure-300/40 before:to-transparent md:before:left-1/2">
          {steps.map((s, i) => (
            <li key={s.where} className={`relative grid gap-4 pl-14 md:w-1/2 md:pl-0 ${i > 0 ? "md:-mt-28" : ""} ${i % 2 ? "md:ml-auto md:pl-12" : "md:pr-12"}`}>
              <span aria-hidden="true" className={`absolute top-6 grid h-11 w-11 place-items-center rounded-full border border-gold-400/50 bg-night text-gold-300 shadow-[0_0_24px_-6px_rgb(247_200_92/0.6)] max-md:left-0 ${i % 2 ? "md:-left-[1.375rem]" : "md:-right-[1.375rem]"}`}>
                <Icon name={s.icon} className="h-5 w-5" />
              </span>
              <Reveal y={24} blur={4} className="rounded-3xl border border-line bg-surface/70 p-6 sm:p-7">
                <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-azure-300">
                  {s.when} · <span className="text-gold-300">{s.where}</span>
                </p>
                <h3 className="mt-2 font-display text-h3 font-bold text-fg">{s.title}</h3>
                <p className="mt-2 text-body text-fg-2">{s.text}</p>
                <ul className="mt-4 grid gap-1.5">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-start gap-2 text-small text-fg-2">
                      <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" strokeWidth={2.4} />
                      {p}
                    </li>
                  ))}
                </ul>
                {s.highlight && (
                  <div className="mt-5 flex flex-wrap gap-3">
                    {s.highlight.map((h) => (
                      <div key={h.label} className="rounded-2xl border border-gold-400/30 bg-gold-300/[0.06] px-4 py-2.5">
                        <p className="font-display text-[1.375rem] font-bold leading-none text-gold-300">{h.value}</p>
                        <p className="mt-1 text-[0.6875rem] text-fg-2">{h.label}</p>
                      </div>
                    ))}
                  </div>
                )}
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>

      {/* Progetti */}
      <Section id="progetti" labelledBy="progetti-title">
        <SectionGlow />
        <SectionHeading id="progetti-title" overline="Triskell Ecosystem" title="Un ecosistema [di progetti]" line="Prima l'agenzia, un anno dopo l'Academy, oggi anche l'AI Lab. L'esperienza di Digital Coach, applicata ora ai nostri progetti." />
        <RevealGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" stagger={0.08}>
          {projects.map((p) => {
            const body = (
              <>
                <span className="grid h-12 w-12 place-items-center rounded-2xl border border-gold-400/40 bg-gold-300/[0.06] text-gold-300">
                  <Icon name={p.icon} className="h-6 w-6" />
                </span>
                <h3 className="mt-4 font-display text-[1.25rem] font-bold text-fg">{p.name}</h3>
                <p className="mt-2 flex-1 text-small text-fg-2">{p.text}</p>
                {p.href && (
                  <span className="mt-4 inline-flex items-center gap-1.5 text-small font-semibold text-gold-300">
                    {p.label} <Icon name="arrow-up-right" className="h-4 w-4" />
                  </span>
                )}
              </>
            );
            return (
              <RevealItem key={p.name} y={24} className="h-full">
                {p.href ? (
                  <a href={p.href} target="_blank" rel="noopener noreferrer" className="flex h-full flex-col rounded-3xl border border-line bg-surface/70 p-6 transition-colors hover:border-gold-400/50">
                    {body}
                  </a>
                ) : (
                  <div className="flex h-full flex-col rounded-3xl border border-line bg-surface/70 p-6">{body}</div>
                )}
              </RevealItem>
            );
          })}
        </RevealGroup>
      </Section>

      {/* Clienti */}
      <Section id="clienti" labelledBy="clienti-title">
        <SectionHeading id="clienti-title" overline="Campagne e clienti" title="Risultati portati [ai clienti]" line="Con le campagne abbiamo sempre portato grandi risultati ai clienti. Ecco alcune delle attività seguite con Triskell, con i numeri reali." />
        <RevealGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" stagger={0.06}>
          {clients.map((c) => (
            <RevealItem key={c.name} y={24} className="h-full">
              <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface/70">
                <div className="relative aspect-[16/10]">
                  <Image src={`/cases/${c.img}.webp`} alt={`${c.name}, ${c.place}`} fill sizes="(min-width: 1280px) 18rem, (min-width: 640px) 45vw, 94vw" className="object-cover" />
                  <span className="absolute left-3 top-3 rounded-full bg-night/80 px-3 py-1 text-[0.6875rem] font-semibold text-gold-300 backdrop-blur">{c.tag}</span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-[1.0625rem] font-bold text-fg">{c.name}</h3>
                  <p className="text-[0.8125rem] text-fg-3">{c.place}</p>
                  <p className="mt-3 font-display text-[1.625rem] font-bold leading-none text-gold-300">{c.stat}</p>
                  <p className="mt-1 text-small text-fg-2">{c.label}</p>
                </div>
              </article>
            </RevealItem>
          ))}
          <RevealItem y={24} className="h-full">
            <Link href="/contatti" className="flex h-full min-h-56 flex-col items-center justify-center gap-3 rounded-3xl border border-dashed border-gold-400/50 bg-gold-300/[0.04] p-6 text-center transition-colors hover:bg-gold-300/[0.09]">
              <Icon name="plus" className="h-8 w-8 text-gold-300" />
              <span className="font-display text-[1.125rem] font-bold text-fg">Il prossimo potrebbe essere il tuo</span>
              <span className="text-small text-gold-300">Prenota una call gratuita →</span>
            </Link>
          </RevealItem>
        </RevealGroup>
        <Reveal y={12} blur={0} className="mt-8 text-center">
          <Link href="/risultati" className="inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-gold-300/[0.06] px-5 py-2.5 text-small font-semibold text-gold-300 transition-colors hover:bg-gold-300/[0.12]">
            Leggi tutti i casi studio →
          </Link>
        </Reveal>
      </Section>

      {/* Contenuti e social */}
      <Section id="contenuti" labelledBy="contenuti-title">
        <SectionHeading id="contenuti-title" overline="Crescita organica" title="Centinaia di migliaia [di views]" line="Negli ultimi mesi singoli contenuti hanno superato le centinaia di migliaia di visualizzazioni, e dal profilo arrivano clienti in organico, senza pubblicità. Lo stesso approccio lo stiamo portando ai clienti, insieme alle campagne." />
        <div className="mt-12 grid items-center gap-8 lg:grid-cols-[1.3fr_0.7fr]">
          <Reveal y={24} className="overflow-hidden rounded-3xl border border-line-strong bg-white">
            <div className="relative aspect-[1400/788]">
              <Image src="/social/youtube-channel.webp" alt="Canale YouTube Triskell Ecosystem: video sulle novità AI con avatar" fill sizes="(min-width: 1024px) 40rem, 94vw" className="object-cover object-left-top" />
            </div>
          </Reveal>
          <Reveal y={24} delay={0.1} className="mx-auto w-full max-w-[16rem] overflow-hidden rounded-[2.25rem] border-[6px] border-surface-3 bg-black shadow-[0_30px_70px_-30px_rgb(0_0_0/0.8)]">
            <LoopVideo className="block aspect-[400/766] w-full object-cover" src="/social/instagram-feed.mp4" poster="/social/instagram-profile.webp" />
          </Reveal>
        </div>
        <RevealGroup className="mt-8 grid gap-4 sm:grid-cols-3" stagger={0.08}>
          {[
            { v: "100K+", l: "visualizzazioni con un singolo contenuto" },
            { v: "1.000+", l: "commenti sotto un singolo contenuto" },
            { v: "Organico", l: "clienti arrivati dal profilo, senza pubblicità" },
          ].map((x) => (
            <RevealItem key={x.l} y={16} className="rounded-3xl border border-line bg-surface/60 p-5">
              <p className="font-display text-[2rem] font-bold leading-none text-gold-300">{x.v}</p>
              <p className="mt-2 text-small text-fg-2">{x.l}</p>
            </RevealItem>
          ))}
        </RevealGroup>
        <Reveal y={12} blur={0} className="mt-6">
          <ul className="flex flex-wrap justify-center gap-3">
            {socials.map((x) => (
              <li key={x.href}>
                <a href={x.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface/60 px-4 py-2.5 text-small font-semibold text-fg transition-colors hover:border-gold-400/60">
                  <SocialIcon id={x.id} className="h-4 w-4" /> {x.name}
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      {/* Team */}
      <Section id="team" labelledBy="team-title">
        <SectionGlow />
        <SectionHeading id="team-title" overline="Il team" title="Non è [da solo]" line="Collaboratori interni e partner esterni, che stiamo portando sempre più dentro il team." align="center" />
        <RevealGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
          {team.map((p) => (
            <RevealItem key={p.name} y={24} className="flex h-full flex-col rounded-3xl border border-line bg-surface/70 p-6">
              {p.photo ? (
                <div className="relative h-20 w-20 overflow-hidden rounded-full border border-gold-400/40">
                  <Image src={p.photo} alt={p.name} fill sizes="5rem" className="object-cover object-top" />
                </div>
              ) : (
                <span aria-hidden="true" className="grid h-20 w-20 place-items-center rounded-full border border-gold-400/40 bg-[image:var(--gradient-gold-btn)] font-display text-[1.5rem] font-bold text-night">
                  {initials(p.name)}
                </span>
              )}
              <h3 className="mt-4 font-display text-[1.25rem] font-bold text-fg">{p.name}</h3>
              <p className="text-small font-semibold text-gold-300">{p.role}</p>
              <p className="mt-2 flex-1 text-small text-fg-2">{p.text}</p>
              {p.href && (
                <a href={p.href} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-small font-semibold text-gold-300 hover:underline">
                  {p.link} <Icon name="arrow-up-right" className="h-4 w-4" />
                </a>
              )}
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      {/* Creator */}
      <Section id="creator" labelledBy="creator-title">
        <SectionHeading id="creator-title" overline="Partnership" title="Creator [di spessore]" line="Collaboriamo stabilmente con creator che sono parte del nostro lavoro: contenuti, idee e crescita fatti insieme." align="center" />
        <RevealGroup className="mx-auto mt-10 grid max-w-3xl gap-4 sm:grid-cols-2" stagger={0.08}>
          {creators.map((c) => (
            <RevealItem key={c.handle} y={20}>
              <a href={c.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 rounded-3xl border border-line bg-surface/70 p-5 transition-colors hover:border-gold-400/50">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-[image:var(--gradient-gold-btn)] text-night">
                  <SocialIcon id="instagram" className="h-6 w-6" />
                </span>
                <span className="min-w-0">
                  <span className="block truncate font-display text-[1.125rem] font-bold text-fg">@{c.handle}</span>
                  <span className="text-small text-gold-300">Creator partner · Instagram</span>
                </span>
                <Icon name="arrow-up-right" className="ml-auto h-5 w-5 shrink-0 text-fg-3" />
              </a>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      {/* Citazione */}
      <Section id="visione" labelledBy="visione-title">
        <Reveal y={20} className="mx-auto max-w-3xl text-center">
          <h2 id="visione-title" className="sr-only">
            La visione
          </h2>
          <p className="font-display text-h2 font-bold text-fg">
            <GoldText text="«L'AI ti permette di donare al mondo [ogni idea] che prima avresti messo nel cassetto.»" />
          </p>
          <p className="mt-4 text-small text-fg-3">Tomaso Forno, Founder</p>
        </Reveal>
      </Section>

      <CtaBand content={site.cta.generic} />
      <ContactLinks />
    </>
  );
}
