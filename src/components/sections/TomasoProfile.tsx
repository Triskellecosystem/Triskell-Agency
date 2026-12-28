import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { ContactLinks } from "@/components/sections/ContactLinks";
import { HScroller } from "@/components/sections/HScroller";
import { EcosystemPreview } from "@/components/sections/EcosystemPreview";
import { Section, SectionHeading } from "@/components/ui/Section";
import { SectionGlow } from "@/components/ui/SectionGlow";
import { HeroFx } from "@/components/ui/HeroFx";
import { LightRays } from "@/components/ui/LightRays";
import { InstagramProfileMock } from "@/components/ui/SocialMocks";
import { Icon, type IconName } from "@/components/ui/Icon";
import { GoldText } from "@/components/ui/GoldText";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { Tilt } from "@/components/ui/Tilt";
import { CountUp } from "@/components/motion/CountUp";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { ScrollSlide } from "@/components/motion/ScrollSlide";
import { site } from "@/content/site";
import { ctaEn, tomasoT, type Lang, type T } from "@/content/tomaso-en";


type Stat = { value: number; prefix?: string; suffix: string; label: string; source: string; marks: string[]; bg: string; bgCls?: string; hot?: boolean };
type Logo = { src: string; w: number; h: number; cls: string; pill?: boolean };
interface Step {
  year: string;
  where: string;
  title: string;
  text: string;
  icon: IconName;
  chips: string[];
}

function getData(t: T) {
  /** Numeri chiave: ognuno legato all'attività da cui viene, con il logo in filigrana dietro al box. */
  const stats: Stat[] = [
    { value: 8, prefix: "+", suffix: "M€", label: t("di vendite in un anno"), source: t("Digital Coach"), marks: ["/logos/companies/digitalcoach-mark.webp"], bg: "/logos/companies/digitalcoach-mark.webp", bgCls: "rounded-full", hot: true },
    { value: 500, suffix: "K", label: t("firme online in poco più di un mese"), source: t("FutureVox"), marks: ["/logos/companies/futurevox.webp"], bg: "/logos/companies/futurevox.webp" },
    { value: 1, prefix: "+", suffix: "M", label: t("di views nell'ultimo mese con i canali social Triskell"), source: t("Social Triskell"), marks: ["/logos/tools/instagram.svg", "/logos/tools/youtube.svg", "/logos/tools/tiktok.svg"], bg: "/logos/tools/instagram.svg" },
    { value: 50, prefix: "+", suffix: "", label: t("account pubblicitari gestiti in parallelo"), source: t("Social Fit"), marks: ["/logos/companies/socialfit.webp"], bg: "/logos/companies/socialfit.webp", bgCls: "rounded-[22%]" },
    { value: 70, prefix: "+", suffix: "", label: t("siti web, CRM e web app sviluppati"), source: t("Siti e web app"), marks: ["/logos/tools/nextdotjs.svg", "/logos/tools/lovable.svg", "/logos/tools/wordpress.svg"], bg: "/logos/tools/lovable.svg" },
    { value: 100, prefix: "+", suffix: "", label: t("attività gestite in 4 anni"), source: t("Triskell Agency"), marks: ["/brand/triskell-medallion-128.webp"], bg: "/brand/triskell-medallion-256.webp", bgCls: "rounded-full" },
    { value: 10, prefix: "+", suffix: "", label: t("imprenditori seguiti one-to-one"), source: t("Triskell Academy"), marks: ["/brand/triskell-medallion-128.webp"], bg: "/brand/triskell-medallion-256.webp", bgCls: "rounded-full" },
    { value: 5, prefix: "+", suffix: "M€", label: t("di budget ADV gestito in 3-4 anni"), source: t("Meta e Google Ads"), marks: ["/logos/tools/meta.svg", "/logos/tools/googleads.svg"], bg: "/logos/tools/meta.svg" },
  ];

  /** Le aziende del percorso: logo ufficiale dove c'è il file, altrimenti il nome in forma tipografica. */
  const companies: { name: string; note: string; logo: Logo }[] = [
    { name: "10x Marketing Lab", note: t("Genova · 2019"), logo: { src: "/logos/companies/10xmarketinglab.webp", w: 353, h: 66, cls: "h-auto w-[9.5rem] rounded-lg" } },
    { name: "Digital Coach", note: t("Italia · Spagna"), logo: { src: "/logos/companies/digitalcoach.webp", w: 300, h: 85, cls: "h-8 w-auto", pill: true } },
    { name: "FutureVox", note: t("Genova"), logo: { src: "/logos/companies/futurevox.webp", w: 353, h: 204, cls: "h-12 w-auto" } },
    { name: "Social Fit", note: t("Fitness marketing"), logo: { src: "/logos/companies/socialfit.webp", w: 200, h: 200, cls: "h-12 w-12 rounded-xl" } },
  ];

  /** I video più visti del canale YouTube (dati pubblici del canale, dicembre 2026). */
  const ytTop = [
    { id: "fNTLt4TPPK4", title: t("Meta MUSE: tutto quello che puoi fare con l'AI di Meta"), views: "22K" },
    { id: "ID8Zu3LF0rc", title: t("Le persone usano Claude per cose assurde adesso"), views: "8,8K" },
    { id: "QHWrkRwzEDw", title: t("9 nuove mod per Claude che cambiano il modo di lavorare"), views: "7,8K" },
    { id: "u9gPNDzD498", title: t("Le persone usano Claude per cose ancora più assurde"), views: "7,3K" },
  ];

  /** Reel Instagram e Shorts più visti (dati pubblici, dicembre 2026). */
  const shortsTop = [
    { kind: "ig" as const, href: "https://www.instagram.com/reel/DgcTMnstPSW/", img: "/social/yt/s-zQh5H5XNnAU.webp", title: t("Chi usa Claude sul serio ha installato questi 5 connettori"), views: "100K", extra: t("959 commenti") },
    { kind: "ig" as const, href: "https://www.instagram.com/reel/DhILUlgAwXK/", img: "/social/yt/s-JdV7PWI6scI.webp", title: t("Un batterio dalla pancia di una raganella contro il tumore"), views: "32,5K", extra: t("506 like") },
    { kind: "ig" as const, href: "https://www.instagram.com/reel/DhGS8C2zco1/", img: "/social/yt/s-sEheZcbLfDA.webp", title: t("Ho chiesto a ChatGPT di vendere la roba che avevo in casa"), views: "30K", extra: t("143 commenti") },
    { kind: "yt" as const, href: "https://www.youtube.com/shorts/jiIA2eXGs94", img: "/social/yt/s-jiIA2eXGs94.webp", title: t("Claude ha appena ucciso gli architetti"), views: "10,9K", extra: t("YouTube Shorts") },
    { kind: "yt" as const, href: "https://www.youtube.com/shorts/JdV7PWI6scI", img: "/social/yt/s-JdV7PWI6scI.webp", title: t("Dalla pancia di una rana, un batterio contro il tumore"), views: "3,4K", extra: t("YouTube Shorts") },
    { kind: "yt" as const, href: "https://www.youtube.com/shorts/HDfqacDx5Dk", img: "/social/yt/s-HDfqacDx5Dk.webp", title: t("Due AI lasciate sole: cosa si dicono?"), views: "3,1K", extra: t("YouTube Shorts") },
    { kind: "yt" as const, href: "https://www.youtube.com/shorts/5DwUruCjs0I", img: "/social/yt/s-5DwUruCjs0I.webp", title: t("Grok ha cancellato tutti gli dèi falsi. Tranne uno"), views: "3,1K", extra: t("YouTube Shorts") },
    { kind: "yt" as const, href: "https://www.youtube.com/shorts/BonGFmWcrYk", img: "/social/yt/s-BonGFmWcrYk.webp", title: t("Tesla Roadster: la nuova macchina volante di Elon Musk"), views: "2K", extra: t("YouTube Shorts") },
    { kind: "yt" as const, href: "https://www.youtube.com/shorts/FBabno7gJlg", img: "/social/yt/s-FBabno7gJlg.webp", title: t("Come far crescere il tuo business con la pubblicità online"), views: "2K", extra: t("YouTube Shorts") },
    { kind: "yt" as const, href: "https://www.youtube.com/shorts/Xh9CnwCHgIs", img: "/social/yt/s-Xh9CnwCHgIs.webp", title: t("UFO con i tentacoli in Alaska: vero o falso?"), views: "2K", extra: t("YouTube Shorts") },
  ];


  const steps: Step[] = [
    { year: t("Inizi"), where: t("Laurea in chimica"), title: t("Dalla chimica al digitale"), text: t("Il metodo scientifico applicato al marketing, imparato sul campo tra stage e agenzie."), icon: "brain", chips: [t("Metodo scientifico"), t("Stage in agenzia")] },
    { year: "2019", where: t("10x Marketing Lab · Genova"), title: t("La prima agenzia, con Cian Pacifico"), text: t("Clienti trovati di persona, porta a porta: le prime campagne e i primi siti per attività reali."), icon: "handshake", chips: [t("Prime campagne"), t("Primi siti web")] },
    { year: "2020–21", where: t("Digital Coach"), title: t("Oltre 8 milioni di vendite in un anno"), text: t("Da Sales Manager a business intelligence e operatività, poi campagne e contenuti per l'Italia e la sede in Spagna."), icon: "graduation", chips: [t("8M€+ in un anno"), t("IT + ES")] },
    { year: t("~1 anno"), where: t("FutureVox · Genova"), title: t("Campagne che hanno cambiato le leggi"), text: t("Campagne politiche e petizioni con budget fino a 10.000 € al giorno."), icon: "megaphone", chips: [t("500K firme"), t("10K€ / giorno")] },
    { year: t("~1,5 anni"), where: t("Social Fit"), title: t("Fino a 50 account fitness in parallelo"), text: t("Campagne per palestre e coaching online, più academy e piattaforme: da WordPress al vibe coding con l'AI."), icon: "dumbbell", chips: [t("50 account"), t("Academy online")] },
    { year: "2024", where: t("Triskell Agency"), title: t("Nasce l'agenzia, con i primi 20 clienti"), text: t("Campagne, social, siti e AI per attività locali: i primi 20 clienti acquisiti nel primo anno, oggi soprattutto fitness e wellness."), icon: "target", chips: [t("Primi 20 clienti"), t("Fitness e wellness")] },
    { year: "2025", where: t("Triskell Academy"), title: t("La formazione diventa un progetto"), text: t("Corsi registrati su AI e marketing e percorsi one-to-one per imprenditori. Nel 2027 la parte premium con le live."), icon: "graduation", chips: [t("12 corsi"), t("10+ one-to-one")] },
    { year: t("Oggi"), where: t("Triskell Ecosystem"), title: t("Competenze digitali, AI e persone"), text: t("Agency, Academy e AI Lab insieme: agenti AI, automazioni e contenuti che ogni mese raggiungono oltre un milione di views."), icon: "rocket", chips: [t("3 progetti"), t("1M+ views al mese")] },
  ];

  const projects = [
    { name: "Triskell Agency", text: t("Campagne, social, siti e AI fatti per te. Oggi soprattutto fitness e wellness."), href: "https://www.triskellagency.com", label: t("triskellagency.com"), icon: "target" as IconName },
    { name: "Triskell Academy", text: t("Più di 10 imprenditori già seguiti one-to-one, corsi registrati già accessibili. Nel 2027 la parte premium con le live."), href: "https://triskellacademy.com", label: t("triskellacademy.com"), icon: "graduation" as IconName },
    { name: "Triskell Ecosystem", text: t("Il progetto madre: marketing, AI, automazioni e formazione."), href: "https://www.triskellecosystem.com", label: t("triskellecosystem.com"), icon: "globe" as IconName },
    { name: "AI Lab", text: t("Il laboratorio dove sviluppiamo e lanciamo progetti AI interni."), icon: "cpu" as IconName },
  ];

  /** Formazione digitale: esperienze in cui ha costruito academy, corsi e coaching online. */
  const eduExp: { name: string; role: string; head: string; text: string; logo: Logo; chips: string[]; href?: string }[] = [
    { name: "Digital Coach", role: t("1 anno e mezzo"), head: t("+8M€ in un anno"), text: t("Sales Manager, poi la parte operativa: campagne e contenuti social per vendere i corsi."), logo: { src: "/logos/companies/digitalcoach.webp", w: 300, h: 85, cls: "h-8 w-auto", pill: true }, chips: [t("Vendita corsi"), t("Campagne"), t("Social")] },
    { name: "FutureVox", role: t("Genova"), head: t("Academy"), text: t("Oltre alle campagne, abbiamo costruito l'Academy di FutureVox."), logo: { src: "/logos/companies/futurevox.webp", w: 353, h: 204, cls: "h-12 w-auto" }, chips: [t("Academy"), t("Formazione online")] },
    { name: "Social Fit", role: t("Fitness marketing"), head: t("Academy online"), text: t("Academy online realizzata su WordPress con MemberPress, con corsi e aree riservate."), logo: { src: "/logos/companies/socialfit.webp", w: 200, h: 200, cls: "h-12 w-12 rounded-xl" }, chips: [t("WordPress"), t("MemberPress")] },
    { name: "ForMe Fitness at Home", role: t("Cliente · Varese"), head: t("App e coaching online"), text: t("Prima su WordPress con MemberPress, poi ricreata come app in vibe coding con l'AI."), logo: { src: "/logos/companies/forme.webp", w: 600, h: 254, cls: "h-8 w-auto", pill: true }, chips: [t("App"), t("Coaching online"), t("Vibe coding")], href: "https://formefitness.it/forme-fitness-at-home" },
  ];

  const academyStats = [
    { value: "12", label: t("corsi pubblicati") },
    { value: "141", label: t("lezioni disponibili") },
    { value: "8", label: t("corsi gratuiti") },
    { value: "10+", label: t("imprenditori one-to-one") },
  ];

  const academyPoints: { icon: IconName; title: string; text: string; badge: string }[] = [
    { icon: "users", title: t("Percorsi one-to-one"), text: t("Più di 10 imprenditori già seguiti nel loro progetto digitale."), badge: t("Attivo") },
    { icon: "play", title: t("Corsi registrati"), text: t("Advertising, Claude, ChatGPT e Codex, vibe coding, YouTube, immagini e video con l'AI."), badge: t("Già accessibili") },
    { icon: "video", title: t("Premium con le live"), text: t("La parte premium: lezioni live insieme ai corsi registrati."), badge: t("Live da gennaio 2027") },
  ];

  const clients = [
    { name: "Forme Fitness", place: t("Varese"), tag: t("Meta Ads"), img: "forme-fitness", stat: "30–60", label: t("lead al mese, da tre anni") },
    { name: "KinèLab Studio", place: t("Milano"), tag: t("Meta Ads · Lead Ads"), img: "kinelab-studio", stat: t("~10K€"), label: t("in 2 mesi con meno di 1.500 € di ADV") },
    { name: "Urban Fitness Lecco", place: t("Lecco"), tag: t("Meta Ads · CRM"), img: "urban-fitness", stat: t("~1 su 3"), label: t("contatti che prenotano la prova") },
    { name: "Urban Fitness Piranesi", place: t("Milano"), tag: t("Meta Ads · Social"), img: "urban-fitness-piranesi", stat: "300+", label: t("contatti e 30 nuovi clienti in 8 mesi") },
    { name: "Mela Med & Fitness", place: t("Avellino"), tag: t("ADV · Social · AI"), img: "mela-med", stat: t("3 anni"), label: t("di collaborazione, con l'AI che segue i contatti") },
    { name: "Mela Med & Fitness Montoro", place: t("Montoro"), tag: t("Meta Ads"), img: "mela-montoro", stat: t("10K€"), label: t("nei primi 4 mesi con 1.200 € di ADV") },
    { name: "Vip Fit Monza", place: t("Monza"), tag: t("Meta Ads locali"), img: "vip-fit", stat: "500+", label: t("contatti in un anno") },
    { name: "Unni Rugby Valcuvia", place: t("Cassano Valcuvia"), tag: t("Meta Ads · Social"), img: "unni-rugby", stat: "15+", label: t("nuove iscrizioni a settembre") },
    { name: "ForMe Fitness at Home", place: t("Coaching online"), tag: t("Piattaforma"), img: "forme-at-home", stat: t("Da 0"), label: t("a piattaforma con percorsi in vendita") },
    { name: "Gabriele Gatti", place: t("Meda"), tag: t("Sito · Meta Ads"), img: "gabriele-gatti", stat: "10–30", label: t("richieste di appuntamento al mese") },
    { name: "Emme Diffusion Academy", place: t("Genova"), tag: t("Google Ads"), img: "emme-diffusion", stat: "20–30", label: t("contatti a campagna") },
  ];

  /** Alcuni degli strumenti usati ogni giorno: loghi ufficiali (Simple Icons e Lobe Icons) in public/logos/tools. */
  const toolGroups: { title: string; icon: IconName; tools: { name: string; logo: string }[] }[] = [
    { title: t("Advertising"), icon: "target", tools: [{ name: "Meta Ads", logo: "meta" }, { name: "Google Ads", logo: "googleads" }, { name: "Google Analytics", logo: "googleanalytics" }, { name: "Tag Manager", logo: "googletagmanager" }, { name: "TikTok Ads", logo: "tiktok" }, { name: "Meta AI", logo: "metaai" }] },
    { title: t("AI e assistenti"), icon: "sparkles", tools: [{ name: "ChatGPT", logo: "openai" }, { name: "Claude", logo: "claude-ai" }, { name: "Gemini", logo: "gemini" }, { name: "Grok", logo: "grok" }, { name: "NotebookLM", logo: "notebooklm" }, { name: "Kling", logo: "kling" }, { name: "Perplexity", logo: "perplexity" }, { name: "DeepSeek", logo: "deepseek" }, { name: "Mistral", logo: "mistral" }] },
    { title: t("Vibe coding e siti"), icon: "code", tools: [{ name: "Claude Code", logo: "claudecode" }, { name: "Codex", logo: "codex" }, { name: "Antigravity", logo: "antigravity" }, { name: "Lovable", logo: "lovable" }, { name: "Next.js", logo: "nextdotjs" }, { name: "Vercel", logo: "vercel" }, { name: "Supabase", logo: "supabase" }, { name: "GitHub", logo: "github" }, { name: "WordPress", logo: "wordpress" }] },
    { title: t("Agenti AI e automazioni"), icon: "bot", tools: [{ name: "Grok Bot", logo: "grokbot" }, { name: "Muse", logo: "muse" }, { name: "Manus", logo: "manus" }, { name: "OpenClaw", logo: "openclaw" }, { name: "Make", logo: "make" }, { name: "n8n", logo: "n8n" }, { name: "Brevo", logo: "brevo" }, { name: "WhatsApp", logo: "whatsapp" }, { name: "Calendly", logo: "calendly" }] },
    { title: t("Social e contenuti"), icon: "clapperboard", tools: [{ name: "Instagram", logo: "instagram" }, { name: "Facebook", logo: "facebook" }, { name: "YouTube", logo: "youtube" }, { name: "TikTok", logo: "tiktok" }] },
  ];

  const socials = [
    { name: "YouTube", sub: t("Triskell Ecosystem"), href: "https://youtube.com/@triskellecosystem", id: "youtube" as const, logo: "youtube" },
    { name: "Instagram", sub: t("Triskell Ecosystem"), href: "https://www.instagram.com/triskell_ecosystem", id: "instagram" as const, logo: "instagram" },
    { name: "TikTok", sub: t("Triskell Ecosystem"), href: "https://www.tiktok.com/@triskell.ecosystem", id: "tiktok" as const, logo: "tiktok" },
    { name: "Instagram", sub: t("Triskell Agency"), href: "https://www.instagram.com/triskell_agency/", id: "instagram" as const, logo: "instagram" },
  ];

  const team: { name: string; role: string; text: string; photo?: string; href?: string; link?: string; tag: string }[] = [
    { name: "William Argintieri", role: t("Web Designer & Creative Developer"), tag: t("LyamFlow"), text: t("Progetta e sviluppa siti ed esperienze digitali su misura."), photo: "/team/william-close.webp", href: "https://lyamflow.com", link: "lyamflow.com" },
    { name: "Cian Pacifico", role: t("Partner storico · Marketer"), tag: t("Dal 2019"), text: t("Con Tomaso ha fondato 10x Marketing Lab. 400+ progetti in 11 paesi, anche per Beast Philanthropy, la fondazione di MrBeast."), photo: "/team/cian-pacifico.webp", href: "https://cianpacifico.com", link: "cianpacifico.com" },
    { name: "Gregorio Ragusa", role: t("Crescita organica e viralità"), tag: t("60 canali"), text: t("Legge dati e trend per far crescere i canali in modo organico. Oltre 100.000 € in 2 anni con la YouTube Automation e un canale a 200.000+ visualizzazioni in 28 giorni."), photo: "/team/greg-ragusa.webp", href: "https://www.youtube.com/@GregRagusaYoutube", link: "@GregRagusaYoutube" },
    { name: "Edoardo Giani", role: t("Partner"), tag: t("Partner"), text: t("Collabora con il team sui progetti dei clienti."), photo: "/team/edoardo-giani.webp", href: "https://www.instagram.com/edoardo.giani/", link: "@edoardo.giani" },
  ];

  const creators: { name: string; handle: string; href: string; photo?: string }[] = [
    { name: "Leonardo Pippa", handle: "leonardo316p", href: "https://www.instagram.com/leonardo316p/", photo: "/team/leonardo-pippa.webp" },
    { name: "Matteo Milone", handle: "scalaconmatte", href: "https://www.instagram.com/scalaconmatte/", photo: "/team/matteo-milone.webp" },
  ];

  return { stats, companies, ytTop, shortsTop, steps, projects, eduExp, academyStats, academyPoints, clients, toolGroups, socials, team, creators };
}

const initials = (name: string) =>
  name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);

/** Foto professionale in un anello che ruota piano, con due numeri appoggiati sopra e la foto "al lavoro". */
function HeroPhoto({ t }: { t: T }) {
  return (
    <div className="relative mx-auto w-full max-w-[24rem] pb-10">
      <div className="relative mx-auto aspect-square w-[min(21rem,82vw)]">
        <div aria-hidden="true" className="tf-ring tf-ring-spin absolute -inset-2 rounded-full opacity-90 blur-[1px]" />
        <div aria-hidden="true" className="absolute -inset-10 rounded-full bg-azure-glow/25 blur-3xl" />
        <div className="absolute inset-0 overflow-hidden rounded-full border-4 border-night bg-[#ebe7e2]">
          <Image src="/team/tomaso-pro.webp" alt={t("Tomaso Forno, ritratto professionale")} fill priority sizes="21rem" className="object-cover" />
        </div>
      </div>
      <div className="absolute -left-2 top-6 rounded-2xl border border-line-strong bg-night-raised/90 px-4 py-3 shadow-xl backdrop-blur max-sm:left-0">
        <p className="font-display text-[1.375rem] font-bold leading-none text-gold-300">+8M€</p>
        <p className="mt-1 text-[0.6875rem] text-fg-2">{t("di vendite in un anno")}</p>
      </div>
      <div className="absolute -right-2 top-[42%] rounded-2xl border border-line-strong bg-night-raised/90 px-4 py-3 shadow-xl backdrop-blur max-sm:right-0">
        <p className="font-display text-[1.375rem] font-bold leading-none text-azure-300">100K+</p>
        <p className="mt-1 text-[0.6875rem] text-fg-2">{t("lead generati")}</p>
      </div>
      <div className="absolute bottom-0 left-1/2 flex -translate-x-1/2 items-center gap-3 whitespace-nowrap rounded-full border border-gold-400/40 bg-night-raised/95 py-1.5 pl-1.5 pr-4 shadow-xl backdrop-blur">
        <span className="relative h-9 w-9 overflow-hidden rounded-full">
          <Image src="/brand/triskell-medallion-128.webp" alt="" fill sizes="2.25rem" />
        </span>
        <span className="text-[0.8125rem] font-semibold text-fg">
          {t("Founder")} · <span className="text-gold-300">Triskell Ecosystem</span>
        </span>
      </div>
    </div>
  );
}

export function TomasoProfile({ lang = "it" }: { lang?: Lang }) {
  const t = tomasoT(lang);
  const { stats, companies, ytTop, shortsTop, steps, projects, eduExp, academyStats, academyPoints, clients, toolGroups, socials, team, creators } = getData(t);
  return (
    <>
      <PageHero
        overline={t("Founder · Triskell")}
        title={t("Tomaso [Forno]")}
        line={t("Laureato in chimica, oggi guida un ecosistema di progetti tra marketing e AI. Dalle campagne porta a porta a Genova agli oltre 8 milioni di vendite con Digital Coach.")}
        crumbs={[{ label: t("Chi siamo"), href: "/chi-siamo" }, { label: t("Tomaso Forno") }]}
        aside={<HeroPhoto t={t} />}
        backdrop={
          <>
            <HeroFx horizon={86} vx={72} />
            <LightRays x={74} y={40} size={40} />
          </>
        }
      >
        <nav aria-label={lang === "en" ? "Language" : "Lingua"} className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.05] p-1 text-[0.8125rem] font-semibold backdrop-blur">
          {(["it", "en"] as const).map((l) => (
            <Link
              key={l}
              href={l === "en" ? "/tomaso-forno/en" : "/tomaso-forno"}
              hrefLang={l}
              aria-current={l === lang ? "page" : undefined}
              className={`rounded-full px-3.5 py-1.5 transition-colors ${l === lang ? "bg-[image:var(--gradient-gold-btn)] text-night" : "text-fg-2 hover:text-fg"}`}
            >
              {l === "it" ? "🇮🇹 Italiano" : "🇬🇧 English"}
            </Link>
          ))}
        </nav>
      </PageHero>

      {/* 1 · Numeri e aziende — blu medio */}
      <Section id="numeri" labelledBy="numeri-title" className="tf-mid">
        <h2 id="numeri-title" className="sr-only">
          {t("I numeri e le aziende del percorso")}
        </h2>
        <RevealGroup className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4" stagger={0.06}>
          {stats.map((s, i) => (
            <RevealItem key={s.label} y={20} className="h-full">
              <div className={`tf-stat group h-full ${s.hot ? "tf-stat-hot" : ""}`} style={{ "--i": i } as React.CSSProperties}>
                <span aria-hidden="true" className="tf-stat-mark">
                  <Image src={s.bg} alt="" width={256} height={256} className={`h-full w-full object-contain ${s.bgCls ?? ""}`} />
                </span>
                <span aria-hidden="true" className="tf-stat-shine" />
                <div className="relative flex h-full flex-col p-4 sm:p-6">
                  <span className="inline-flex max-w-full items-center gap-1.5 self-start rounded-full border border-white/10 bg-white/[0.06] py-1 pl-1 pr-2.5 backdrop-blur">
                    <span className="flex -space-x-1.5">
                      {s.marks.map((m) => (
                        <span key={m} className="grid h-6 w-6 place-items-center overflow-hidden rounded-full bg-white ring-2 ring-[#0d2340]">
                          <Image src={m} alt="" width={24} height={24} className={/socialfit|medallion|digitalcoach-mark/.test(m) ? "h-full w-full object-cover" : "h-[1.05rem] w-[1.05rem] object-contain"} />
                        </span>
                      ))}
                    </span>
                    <span className="truncate text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-white/80 max-sm:hidden">{s.source}</span>
                  </span>
                  <p className="mt-4 font-display text-[clamp(2.1rem,1.6rem+2.2vw,3.4rem)] font-bold leading-none tracking-[-0.03em] text-gold-300 drop-shadow-[0_0_24px_rgb(247_200_92/0.25)]">
                    <CountUp value={s.value} prefix={s.prefix} suffix={s.suffix} />
                  </p>
                  <p className="mt-2 text-[0.8125rem] leading-snug text-fg-2 sm:text-small">{s.label}</p>
                  <p className="mt-auto pt-3 text-[0.625rem] font-semibold uppercase tracking-[0.12em] text-gold-300/90 sm:hidden">{s.source}</p>
                </div>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
        <p className="mb-5 mt-12 text-center text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-fg-3">{t("Ha lavorato con e per")}</p>
        <RevealGroup className="grid grid-cols-2 gap-3 md:grid-cols-4" stagger={0.06}>
          {companies.map((c) => (
            <RevealItem key={c.name} y={14} className="tf-logo-tile grid h-28 place-items-center overflow-hidden rounded-2xl border border-line-strong bg-night/40 px-3 text-center">
              <span className="flex w-full flex-col items-center gap-2">
                <span className={c.logo.pill ? "max-w-full rounded-xl bg-white px-3 py-2" : "block max-w-full"}>
                  <Image src={c.logo.src} alt={c.name} width={c.logo.w} height={c.logo.h} className={`${c.logo.cls} max-w-full object-contain`} />
                </span>
                <span className="text-[0.6875rem] uppercase tracking-[0.14em] text-fg-3">{c.note}</span>
              </span>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      {/* 2 · Percorso — bianco, schede che si sovrappongono allo scroll */}
      <Section id="percorso" labelledBy="percorso-title" className="tf-white">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:self-start">
            <SectionHeading id="percorso-title" overline={t("Il percorso")} title={t("Passo dopo [passo]")} line={t("Otto tappe, una competenza in più ogni volta. Scorri: ogni scheda si appoggia sulla precedente.")} />
            <div className="mt-7 hidden grid-cols-2 gap-x-6 gap-y-3 lg:grid">
              {[
                { v: String(steps.length), l: t("tappe del percorso") },
                { v: "4", l: t("agenzie e aziende") },
                { v: "3", l: t("progetti Triskell") },
                { v: "2024", l: t("nasce Triskell Agency") },
              ].map((x) => (
                <div key={x.l} className="flex items-baseline gap-2.5 border-b border-line pb-2.5">
                  <span className="font-display text-[1.75rem] font-bold leading-none text-gold-300">{x.v}</span>
                  <span className="text-small text-fg-2">{x.l}</span>
                </div>
              ))}
            </div>
            <EcosystemPreview lang={lang} className="mt-7 hidden lg:block" />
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
          <EcosystemPreview lang={lang} className="lg:hidden" />
        </div>
      </Section>

      {/* 2b · Formazione digitale — blu medio, blocchi compatti */}
      <Section id="formazione" labelledBy="formazione-title" className="tf-mid overflow-x-clip">
        <SectionGlow />
        <SectionHeading id="formazione-title" overline={t("Formazione digitale")} title={t("Esperienza [nella formazione]")} line={t("Academy, corsi e coaching online costruiti sul campo, per altri e per i clienti. Oggi tutto confluisce in Triskell Academy.")} align="center" />
        <RevealGroup className="mt-12 tf-fade-x grid gap-4 max-sm:-mx-[var(--gutter)] max-sm:flex max-sm:snap-x max-sm:snap-mandatory max-sm:overflow-x-auto max-sm:px-[var(--gutter)] max-sm:scroll-px-[var(--gutter)] max-sm:pb-3 sm:grid-cols-2 lg:grid-cols-4" stagger={0.07}>
          {eduExp.map((e) => (
            <RevealItem key={e.name} y={16} className="tf-card-dark flex h-full flex-col rounded-[1.5rem] p-5 max-sm:w-[78vw] max-sm:shrink-0 max-sm:snap-start">
              <div className="flex h-14 items-center">
                <span className={e.logo.pill ? "rounded-xl bg-white px-2.5 py-1.5" : ""}>
                  <Image src={e.logo.src} alt={e.name} width={e.logo.w} height={e.logo.h} className={`${e.logo.cls} object-contain`} />
                </span>
              </div>
              <p className="mt-4 font-display text-[1.0625rem] font-bold leading-tight text-fg">{e.name}</p>
              <p className="mt-1 text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-azure-300">{e.role}</p>
              <p className="mt-3 font-display text-[1.375rem] font-bold leading-tight text-gold-300">{e.head}</p>
              <p className="mt-2 flex-1 text-small text-fg-2">{e.text}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {e.chips.map((c) => (
                  <span key={c} className="rounded-full border border-line-strong px-2.5 py-1 text-[0.6875rem] font-medium text-fg-2">{c}</span>
                ))}
              </div>
              {e.href && (
                <a href={e.href} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1.5 self-start text-small font-semibold text-gold-300 hover:underline">
                  {t("Guarda l'app")} <Icon name="arrow-up-right" className="h-4 w-4" />
                </a>
              )}
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal className="mt-6">
          <div className="tf-card-dark grid items-center gap-6 overflow-hidden rounded-[1.75rem] p-6 sm:p-8 md:grid-cols-[1fr_1.15fr]">
            <div>
              <span className="inline-block rounded-xl bg-white px-3 py-2"><Image src="/logos/companies/forme.webp" alt={t("ForMe Fitness")} width={600} height={254} className="h-8 w-auto" /></span>
              <p className="mt-4 text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-azure-300">{t("Progetto realizzato da noi")}</p>
              <h3 className="mt-2 font-display text-[clamp(1.375rem,1.2rem+0.8vw,1.875rem)] font-bold leading-tight text-fg">{t("L'app ForMe Fitness at Home")}</h3>
              <p className="mt-3 text-body text-fg-2">{t("Allenamento, posturologia, nutrizione, psicologia, corsa e pre e post parto: il coaching online di ForMe in un'unica app, nata su WordPress con MemberPress e poi ricreata in vibe coding.")}</p>
              <a href="https://formefitness.it/forme-fitness-at-home" target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-gold-400/50 bg-gold-300/[0.08] px-4 py-2 text-small font-semibold text-gold-300 transition-colors hover:bg-gold-300/[0.16]">
                {t("Guarda la pagina dell'app")} <Icon name="arrow-up-right" className="h-4 w-4" />
              </a>
            </div>
            <div aria-hidden="true" className="relative mx-auto flex h-[19rem] w-full max-w-[26rem] items-end justify-center sm:h-[23rem]">
              {[
                { src: "/cases/forme-app-scheda.webp", c: "absolute left-0 bottom-2 w-[30%] -rotate-6 opacity-90" },
                { src: "/cases/forme-app-progressi.webp", c: "absolute right-0 bottom-2 w-[30%] rotate-6 opacity-90" },
                { src: "/cases/forme-app-home.webp", c: "relative z-10 w-[38%]" },
              ].map((ph) => (
                <span key={ph.src} className={`${ph.c} overflow-hidden rounded-[1.25rem] border-[4px] border-[#1b1f24] bg-black shadow-[0_24px_50px_-20px_rgb(0_0_0/0.9)]`}>
                  <Image src={ph.src} alt="" width={390} height={844} className="block h-auto w-full" />
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal className="mt-6">
          <div className="relative overflow-hidden rounded-[1.75rem] border border-gold-400/40 bg-[radial-gradient(120%_140%_at_0%_0%,rgb(247_200_92/0.16),transparent_55%),linear-gradient(180deg,rgb(13_39_61/0.92),rgb(6_23_37/0.95))] p-6 sm:p-8">
            <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:items-center">
              <div>
                <div className="flex items-center gap-3">
                  <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-2xl border border-gold-400/40">
                    <Image src="/brand/triskell-medallion-128.webp" alt="" fill sizes="3rem" />
                  </span>
                  <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-gold-300">{t("Il progetto su cui spingiamo")}</p>
                </div>
                <h3 className="mt-4 font-display text-[clamp(1.75rem,1.4rem+1.2vw,2.5rem)] font-bold leading-[1.05] text-fg">{t("Triskell")} <GoldText text="Academy" /></h3>
                <p className="mt-3 text-body text-fg-2">{t("Tutta l'esperienza nella formazione digitale in un unico percorso per imprenditori, freelance e creator: marketing, AI e vibe coding, con corsi pratici da applicare subito.")}</p>
                <dl className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
                  {academyStats.map((st) => (
                    <div key={st.label} className="rounded-xl border border-line-strong bg-night/50 px-3 py-2.5">
                      <dt className="sr-only">{st.label}</dt>
                      <dd className="font-display text-[1.375rem] font-bold leading-none text-gold-300">{st.value}</dd>
                      <dd className="mt-1 text-[0.6875rem] leading-tight text-fg-2">{st.label}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://triskellacademy.com" target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-gold-400/50 bg-gold-300/[0.08] px-4 py-2 text-small font-semibold text-gold-300 transition-colors hover:bg-gold-300/[0.16]">
                  {t("triskellacademy.com")} <Icon name="arrow-up-right" className="h-4 w-4" />
                </a>
              </div>
              <a href="https://triskellacademy.com" target="_blank" rel="noopener noreferrer" aria-label={t("Apri Triskell Academy")} className="group relative block pb-10 sm:pb-14">
                <span className="block overflow-hidden rounded-xl border border-line-strong bg-[#0b0f17] shadow-[0_30px_60px_-30px_rgb(0_0_0/0.9)]">
                  <span className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" /><span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" /><span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                    <span className="ml-2 truncate rounded-md bg-white/10 px-2 py-0.5 text-[0.625rem] text-white/70">{t("triskellacademy.com")}</span>
                  </span>
                  <Image src="/academy/home.webp" alt={t("Anteprima della home di Triskell Academy")} width={1280} height={800} className="block h-auto w-full transition-transform duration-500 group-hover:scale-[1.02]" />
                </span>
                <span className="absolute -bottom-0 right-0 w-[55%] overflow-hidden rounded-xl border border-line-strong shadow-[0_24px_50px_-24px_rgb(0_0_0/0.9)] sm:-right-3">
                  <Image src="/academy/corsi.webp" alt={t("Anteprima del catalogo corsi di Triskell Academy")} width={1280} height={800} className="block h-auto w-full" />
                </span>
              </a>
            </div>
            <ul className="mt-8 grid gap-3 sm:grid-cols-3">
              {academyPoints.map((a) => (
                <li key={a.title} className="flex flex-col rounded-2xl border border-line-strong bg-night/50 p-4">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-gold-300/[0.12] text-gold-300"><Icon name={a.icon} className="h-5 w-5" /></span>
                  <p className="mt-3 font-display text-[1.0625rem] font-bold leading-tight text-fg">{a.title}</p>
                  <p className="mt-1.5 flex-1 text-small text-fg-2">{a.text}</p>
                  <span className="mt-3 self-start rounded-full bg-azure-300/[0.12] px-2.5 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-azure-300">{a.badge}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </Section>

      {/* 3 · Ecosistema — scuro, schede che entrano da destra e da sinistra */}
      <Section id="progetti" labelledBy="progetti-title" className="overflow-x-clip">
        <SectionGlow />
        <SectionHeading id="progetti-title" overline={t("Triskell Ecosystem")} title={t("Un ecosistema [di progetti]")} line={t("Prima l'agenzia, un anno dopo l'Academy, oggi anche l'AI Lab.")} align="center" />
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
          <SectionHeading id="clienti-title" overline={t("Campagne e clienti")} title={t("Risultati [reali]")} line={t("Alcune attività seguite con Triskell, con i loro numeri. Scorri a destra.")} />
          <Link href="/risultati" className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-white px-5 py-2.5 text-small font-semibold text-fg transition-colors hover:border-gold-600">
            {t("Tutti i casi studio")} <Icon name="arrow-right" className="h-4 w-4" />
          </Link>
        </div>
        <HScroller label={t("Clienti e risultati")} tone="light" className="mt-10" itemClassName="w-[min(19rem,82vw)]">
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
            <div key="altri" className="relative flex h-full min-h-[22rem] flex-col overflow-hidden rounded-[1.5rem] border border-line-strong bg-white p-6">
              <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-fg-3">{t("E non solo")}</p>
              <p className="mt-2 font-display text-[1.25rem] font-bold leading-tight text-fg">{t("Molte altre attività che stiamo aggiornando")}</p>
              <div aria-hidden="true" className="relative mt-5 min-h-[13rem] flex-1">
                <span className="absolute left-0 top-0 -rotate-6 rounded-xl border border-line bg-white px-3 py-2 shadow-[0_8px_20px_-12px_rgb(10_26_44/0.4)]"><Image src="/logos/companies/digitalcoach.webp" alt="" width={300} height={85} className="h-7 w-auto" /></span>
                <span className="absolute right-0 top-9 rotate-3 rounded-xl border border-line bg-white px-2 py-1 shadow-[0_8px_20px_-12px_rgb(10_26_44/0.4)]"><Image src="/logos/companies/futurevox.webp" alt="" width={353} height={204} className="h-11 w-auto" /></span>
                <Image src="/logos/companies/10xmarketinglab.webp" alt="" width={353} height={66} className="absolute left-1 top-[44%] h-7 w-auto rotate-2 rounded-lg shadow-[0_8px_20px_-12px_rgb(10_26_44/0.5)]" />
                <span className="absolute right-1 top-[64%] -rotate-3 rounded-xl border border-line bg-[#f7f9fc] px-3 py-1.5 font-display text-[0.9375rem] font-bold text-fg shadow-[0_8px_20px_-12px_rgb(10_26_44/0.4)]">{t("Urban Fitness")}</span>
                <span className="absolute bottom-0 left-2 rotate-6 rounded-xl border border-line bg-white px-2.5 py-1.5 shadow-[0_8px_20px_-12px_rgb(10_26_44/0.4)]"><Image src="/logos/companies/forme.webp" alt="" width={600} height={254} className="h-6 w-auto" /></span>
                <Image src="/logos/companies/socialfit.webp" alt="" width={56} height={56} className="absolute bottom-0 right-3 h-12 w-12 -rotate-3 rounded-xl shadow-[0_8px_20px_-12px_rgb(10_26_44/0.5)]" />
              </div>
              <span className="sr-only">{t("Tra le altre: Digital Coach, FutureVox, 10x Marketing Lab, Social Fit, Urban Fitness, ForMe Fitness.")}</span>
            </div>,
            <Link key="next" href="/contatti" className="flex h-full min-h-[22rem] flex-col items-center justify-center gap-3 rounded-[1.5rem] bg-[#0a1a2c] p-6 text-center">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-[image:var(--gradient-gold-btn)] text-[#0a1a2c]">
                <Icon name="plus" className="h-7 w-7" />
              </span>
              <span className="font-display text-[1.25rem] font-bold text-white">{t("Il prossimo potrebbe essere il tuo")}</span>
              <span className="text-small font-semibold text-[#f7c85c]">{t("Prenota una call gratuita →")}</span>
            </Link>,
          ]}
        </HScroller>
      </Section>

      {/* 5 · Crescita organica — scuro */}
      <Section id="contenuti" labelledBy="contenuti-title" className="overflow-x-clip">
        <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div>
            <SectionHeading id="contenuti-title" overline={t("Crescita organica")} title={t("Oltre 1 milione [di views]")} line={t("Contenuti che superano le decine di migliaia di visualizzazioni e clienti arrivati dal profilo, senza pubblicità. Lo stesso approccio lo portiamo ai clienti.")} />
            <RevealGroup className="mt-8 grid grid-cols-3 gap-3" stagger={0.08}>
              {[
                { v: "1M+", l: t("views negli ultimi 28 giorni") },
                { v: "1.000+", l: t("commenti su un post") },
                { v: "5M€+", l: t("di budget ADV gestito") },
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

          {/* Canale YouTube: i video più visti */}
          <ScrollSlide from="right">
            <div className="overflow-hidden rounded-[1.75rem] border border-line-strong bg-[#0f0f0f] shadow-[0_40px_80px_-40px_rgb(0_0_0/0.9)]">
              <a href="https://www.youtube.com/@triskellecosystem/videos" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 border-b border-white/10 px-5 py-4">
                <Image src="/brand/triskell-medallion-128.webp" alt="" width={44} height={44} className="h-11 w-11 rounded-full" />
                <span className="min-w-0 flex-1 leading-tight">
                  <span className="block font-display text-[1rem] font-bold text-white">{t("Triskell Ecosystem | Tommy")}</span>
                  <span className="block text-[0.75rem] text-white/55">{t("@TriskellEcosystem · i video più visti")}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-[0.75rem] font-bold text-black">
                  <Image src="/logos/tools/youtube.svg" alt="" width={16} height={16} /> Iscriviti
                </span>
              </a>
              <ul className="grid grid-cols-2 gap-3 p-4">
                {ytTop.map((v) => (
                  <li key={v.id}>
                    <a href={`https://www.youtube.com/watch?v=${v.id}`} target="_blank" rel="noopener noreferrer" className="group block">
                      <span className="relative block aspect-video overflow-hidden rounded-xl">
                        <Image src={`/social/yt/${v.id}.webp`} alt={v.title} fill sizes="(min-width: 1024px) 15rem, 45vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.05]" />
                        <span className="absolute bottom-1.5 right-1.5 rounded-md bg-black/80 px-1.5 py-0.5 text-[0.6875rem] font-bold text-white">{v.views} views</span>
                      </span>
                      <span className="mt-2 line-clamp-2 block text-[0.8125rem] font-semibold leading-snug text-white/90 group-hover:text-white">{v.title}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollSlide>
        </div>

        {/* Reel e Shorts più visti */}
        <div className="mt-14 flex flex-wrap items-end justify-between gap-4">
          <p className="font-display text-[clamp(1.25rem,1rem+1vw,1.75rem)] font-bold text-fg">{t("Reel e Shorts")} <span className="text-gold-300">{t("più visti")}</span></p>
          <a href="https://www.instagram.com/triskell_ecosystem" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-small font-semibold text-gold-300 hover:text-gold-200">
            <SocialIcon id="instagram" className="h-4 w-4" /> {t("@triskell_ecosystem")} <Icon name="arrow-up-right" className="h-4 w-4" />
          </a>
        </div>
        <HScroller label={t("Reel e Shorts più visti")} className="mt-6" itemClassName="w-[min(13.5rem,62vw)]">
          {[
            <a key="feed" href="https://www.instagram.com/triskell_ecosystem" target="_blank" rel="noopener noreferrer" aria-label={t("Profilo Instagram @triskell_ecosystem")} className="block h-full overflow-hidden rounded-[1.5rem] border-[5px] border-surface-3 bg-black">
              <InstagramProfileMock lang={lang} className="aspect-[9/16] h-full w-full" />
            </a>,
            ...shortsTop.map((r) => (
              <a key={r.href} href={r.href} target="_blank" rel="noopener noreferrer" className="group relative block aspect-[9/16] overflow-hidden rounded-[1.5rem] border border-line-strong">
                <Image src={r.img} alt="" fill sizes="13.5rem" className="object-cover transition-transform duration-500 group-hover:scale-[1.05]" />
                <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/10" />
                <span className="absolute left-3 top-3 grid h-8 w-8 place-items-center rounded-lg bg-white">
                  <Image src={`/logos/tools/${r.kind === "yt" ? "youtube" : "instagram"}.svg`} alt={r.kind === "yt" ? "YouTube" : "Instagram"} width={18} height={18} />
                </span>
                <span className="absolute inset-x-0 bottom-0 p-4">
                  <span className="flex items-center gap-1.5 font-display text-[1.75rem] font-bold leading-none text-white">
                    <Icon name="play" className="h-5 w-5" /> {r.views}
                  </span>
                  <span className="mt-1 block text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-[#f7c85c]">{r.extra}</span>
                  <span className="mt-2 line-clamp-3 block text-[0.8125rem] font-medium leading-snug text-white/90">{r.title}</span>
                </span>
              </a>
            )),
          ]}
        </HScroller>
      </Section>

      {/* 6 · Strumenti — bianco, loghi ufficiali */}
      <Section id="strumenti" labelledBy="strumenti-title" className="tf-white">
        <SectionHeading id="strumenti-title" overline={t("Gli strumenti")} title={t("Quello che usa [ogni giorno]")} line={t("Solo alcuni degli strumenti con cui lavoriamo: advertising, AI, vibe coding e agenti. Ne proviamo di nuovi ogni settimana.")} align="center" />
        <RevealGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
          {toolGroups.map((g) => (
            <RevealItem key={g.title} y={20} className="tf-card-light rounded-[1.5rem] p-5">
              <p className="flex items-center gap-2 text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-fg-3">
                <Icon name={g.icon} className="h-4 w-4 text-gold-300" /> {g.title}
              </p>
              <ul className="mt-4 grid grid-cols-3 gap-2">
                {g.tools.map((t) => (
                  <li key={t.name} className="tf-logo-tile flex flex-col items-center gap-2 rounded-xl border border-line bg-[#f7f9fc] px-1.5 py-3 text-center">
                    <Image src={`/logos/tools/${t.logo}.svg`} alt="" width={28} height={28} className="tf-logo h-7 w-7" />
                    <span className="text-[0.6875rem] font-semibold leading-tight text-fg sm:text-[0.75rem]">{t.name}</span>
                  </li>
                ))}
              </ul>
            </RevealItem>
          ))}
          <RevealItem y={20} className="flex flex-col justify-center rounded-[1.5rem] bg-[#0a1a2c] p-6 text-white">
            <Icon name="plus" className="h-8 w-8 text-[#f7c85c]" />
            <p className="mt-3 font-display text-[1.375rem] font-bold leading-tight">{t("E molti altri")}</p>
            <p className="mt-2 text-small text-white/75">{t("Questi sono solo alcuni. Testiamo ogni settimana nuovi strumenti e agenti AI e li raccontiamo sui canali Triskell.")}</p>
            <a href="https://youtube.com/@triskellecosystem" target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1.5 self-start text-small font-semibold text-[#f7c85c] hover:underline">
              {t("Guardali su YouTube")} <Icon name="arrow-up-right" className="h-4 w-4" />
            </a>
          </RevealItem>
        </RevealGroup>
      </Section>

      {/* 7 · Team — blu medio, schede con foto grande */}
      <Section id="team" labelledBy="team-title" className="tf-mid overflow-x-clip">
        <SectionHeading id="team-title" overline={t("Il team")} title={t("Non è [da solo]")} line={t("Collaboratori interni e partner esterni, sempre più dentro il team.")} align="center" />
        <RevealGroup className="mt-12 tf-fade-x grid gap-5 max-sm:-mx-[var(--gutter)] max-sm:flex max-sm:snap-x max-sm:snap-mandatory max-sm:overflow-x-auto max-sm:px-[var(--gutter)] max-sm:pb-3 max-sm:scroll-px-[var(--gutter)] sm:grid-cols-2 lg:grid-cols-4" stagger={0.08}>
          {team.map((p) => (
            <RevealItem key={p.name} y={24} className="h-full max-sm:w-[80vw] max-sm:shrink-0 max-sm:snap-start">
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
        <Reveal y={18} className="mt-5">
          <div className="tf-grow relative flex flex-col items-center gap-4 overflow-hidden rounded-[1.75rem] border border-dashed border-gold-400/45 bg-[linear-gradient(120deg,rgb(247_200_92/0.08),transparent_55%)] p-5 text-center sm:flex-row sm:p-6 sm:text-left">
            <span aria-hidden="true" className="flex shrink-0 -space-x-3">
              {["user", "users", "plus"].map((n, i) => (
                <span key={n} className="tf-grow-dot grid h-12 w-12 place-items-center rounded-full border-2 border-[#0d2340] bg-surface-2 text-gold-300" style={{ "--i": i } as React.CSSProperties}>
                  <Icon name={n as IconName} className="h-5 w-5" />
                </span>
              ))}
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-display text-[1.25rem] font-bold leading-tight text-fg">{t("Altri collaboratori")} <span className="text-gold-300">{t("in espansione")}</span></p>
              <p className="mt-1 text-small text-fg-2">{t("Il team si sta allargando: nuovi collaboratori entrano ogni mese nei progetti dei clienti, dell'Academy e dell'AI Lab.")}</p>
            </div>
            <Link href="/contatti" className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-gold-400/60 px-4 py-2 text-small font-semibold text-gold-300 transition-colors hover:bg-gold-300/10">
              {t("Vuoi collaborare?")} <Icon name="arrow-up-right" className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </Section>

      {/* 8 · Creator — scuro */}
      <Section id="creator" labelledBy="creator-title" className="overflow-x-clip">
        <SectionGlow />
        <SectionHeading id="creator-title" overline={t("Partnership")} title={t("Creator [di spessore]")} line={t("Collaboratori stretti: contenuti, idee e crescita fatti insieme.")} align="center" />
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
                  <span className="mt-2 inline-block rounded-full border border-gold-400/40 bg-gold-300/[0.06] px-3 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-gold-300">{t("Creator partner")}</span>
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
            {t("La visione")}
          </h2>
          <span className="relative h-20 w-20 overflow-hidden rounded-full border-4 border-white shadow-lg">
            <Image src="/team/tomaso-pro.webp" alt="" fill sizes="5rem" className="object-cover" />
          </span>
          <p className="mt-6 font-display text-h2 font-bold text-fg">
            <GoldText text={t("«L'AI ti permette di donare al mondo [ogni idea] che prima avresti messo nel cassetto.»")} />
          </p>
          <p className="mt-4 text-small font-semibold text-fg-3">{t("Tomaso Forno · Founder di Triskell Ecosystem")}</p>
        </Reveal>
      </Section>

      <CtaBand lang={lang} content={lang === "en" ? ctaEn : site.cta.generic} />
      <ContactLinks lang={lang} />
    </>
  );
}
