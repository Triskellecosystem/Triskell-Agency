import Image from "next/image";
import { site } from "@/content/site";
import { Icon } from "@/components/ui/Icon";
import { Section, SectionHeading } from "@/components/ui/Section";
import { InstagramProfileMock, TikTokProfileMock, YouTubeChannelMock } from "@/components/ui/SocialMocks";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { CountUp } from "@/components/motion/CountUp";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { SectionBg } from "@/components/ui/SectionBg";
import { tomasoT, type Lang } from "@/content/tomaso-en";

/**
 * "Seguici", in versione compatta e sottile: una fascia con quante persone ci seguono già, tre schede piccole con
 * anteprima (Instagram con profilo e feed in un telefono, TikTok, canale YouTube) e due righe sottili per WhatsApp ed email.
 */
export function ContactLinks({ lang }: { lang?: Lang } = {}) {
  const t = tomasoT(lang);
  const { footer, brand } = site;
  const f = footer.follow;
  const yt = footer.social.find((s) => s.id === "youtube")!;
  const ig = footer.social.find((s) => s.id === "instagram")!;
  const tt = footer.social.find((s) => s.id === "tiktok")!;
  const wa = footer.social.find((s) => s.id === "whatsapp")!;
  const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
  const card = "group/c relative flex h-full flex-col overflow-hidden rounded-2xl border p-4 max-md:items-center max-md:p-3 max-md:text-center transition-[border-color,box-shadow] duration-[var(--dur-base)] ease-out-expo";
  const head = "flex items-center gap-2.5 max-md:flex-col max-md:gap-1.5";
  const cta = "mt-3 inline-flex w-fit items-center gap-1.5 text-[0.8125rem] font-semibold max-md:mt-2 max-md:text-[0.75rem]";

  return (
    <Section id="seguici" labelledBy="seguici-title" className="pt-[clamp(2rem,4vw,3.5rem)]">
      <SectionBg kind="c-rings" />
      <SectionHeading id="seguici-title" overline={t(f.overline)} title={t(f.title)} line={t(f.line)} align="center" />

      {/* In evidenza: quante persone ci seguono già (sottile, su una riga) */}
      <Reveal y={18} blur={0} className="mx-auto mt-6 max-w-6xl">
        <div className="proof-card relative overflow-hidden rounded-2xl border border-gold-300/50 bg-[linear-gradient(135deg,#2b2410,#0a1626_55%,#0b2a46)] px-5 py-4 text-center">
          <p className="relative flex flex-wrap items-baseline justify-center gap-x-3 gap-y-0.5 font-display font-bold leading-none tracking-[-0.03em]">
            <span className="text-[1rem] text-fg-2">{t(f.proof.lead)}</span>
            <CountUp value={f.proof.value} suffix={f.proof.suffix} className="text-gold gold-breathe text-[clamp(1.625rem,1.4rem+1.2vw,2.25rem)]" />
            <span className="text-[1rem] text-fg">{t(f.proof.text)}</span>
          </p>
          <ul className="relative mt-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-[0.8125rem] text-fg-2">
            {f.proof.chips.map((c) => (
              <li key={t(c.label)}>
                <strong className="font-display font-bold text-gold-200">{c.value}</strong> {t(c.label)}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      <RevealGroup className="mx-auto mt-3 grid max-w-6xl gap-3 max-md:grid-cols-2 max-md:gap-2 md:grid-cols-2 lg:grid-cols-4" stagger={0.1} alternate>
        {/* Instagram */}
        <RevealItem y={22}>
          <a href={ig.href} {...ext} className={`${card} border-white/15 bg-[linear-gradient(150deg,#3b1a5f,#6a1b5e_50%,#8f2b5b)] hover:shadow-[0_0_36px_-12px_rgb(214_62_130/0.7)]`}>
            <div className={head}>
              <span className="grid h-9 w-9 place-items-center rounded-xl border border-white/30 bg-white/10 text-white">
                <SocialIcon id="instagram" className="h-[1.125rem] w-[1.125rem]" />
              </span>
              <div className="leading-tight">
                <p className="font-display text-[1rem] font-bold text-white max-md:text-[0.875rem]">{t(f.instagram.title)}</p>
                <p className="text-[0.75rem] text-white/80 max-md:hidden">{f.instagram.handle}</p>
              </div>
            </div>
            <div className="relative mt-4 flex h-48 max-md:hidden items-end justify-center overflow-hidden" aria-hidden="true">
              <div className="relative h-[13.5rem] w-[72%] translate-y-6 -rotate-2 overflow-hidden rounded-[1.25rem] border-4 border-[#14101c] shadow-[0_14px_30px_-10px_rgb(0_0_0/0.8)] transition-transform duration-[900ms] ease-out-expo group-hover/c:translate-y-3">
                <InstagramProfileMock lang={lang} className="h-full" />
              </div>
            </div>
            <p className="mt-3 text-[0.8125rem] text-white/85 max-md:hidden">
              <strong className="font-display text-[0.9375rem] text-white">{f.instagram.stats[0]?.v}</strong> {t(f.instagram.stats[0]?.l ?? "")} · {f.instagram.stats[1]?.v} {t(f.instagram.stats[1]?.l ?? "")}
            </p>
            <p className="mt-2 font-display text-[1.375rem] font-bold leading-none text-white md:hidden">{f.numbers.instagram.followers}<span className="mt-1 block text-[0.6875rem] font-medium text-white/80">{t("follower")}</span></p>
            <span className={`${cta} text-white max-md:hidden`}>
              {t(f.instagram.cta)}
              <Icon name="arrow-up-right" className="h-3.5 w-3.5" />
            </span>
          </a>
        </RevealItem>

        {/* TikTok */}
        <RevealItem y={22}>
          <a href={tt.href} {...ext} className={`${card} border-white/15 bg-[linear-gradient(150deg,#06121f,#0a1626_55%,#12202f)] hover:border-[#25f4ee]/60 hover:shadow-[0_0_36px_-14px_rgb(37_244_238/0.5)]`}>
            <div className={head}>
              <span className="grid h-9 w-9 place-items-center rounded-xl border border-white/25 bg-black text-white shadow-[-1.5px_-1.5px_0_#25f4ee,1.5px_1.5px_0_#fe2c55]">
                <SocialIcon id="tiktok" className="h-[1.125rem] w-[1.125rem]" />
              </span>
              <div className="leading-tight">
                <p className="font-display text-[1rem] font-bold text-fg max-md:text-[0.875rem]">{t(f.tiktok.title)}</p>
                <p className="text-[0.75rem] text-fg-2 max-md:hidden">{f.tiktok.handle}</p>
              </div>
            </div>
            <div className="relative mt-4 h-48 max-md:hidden overflow-hidden rounded-xl border border-white/10">
              <TikTokProfileMock lang={lang} className="h-full" />
            </div>
            <p className="mt-3 text-[0.8125rem] text-fg-2 max-md:hidden">
              <strong className="font-display text-[0.9375rem] text-fg">{f.tiktok.stats[0]?.v}</strong> {t(f.tiktok.stats[0]?.l ?? "")} · <strong className="font-display text-fg">{f.tiktok.stats[1]?.v}</strong> {t(f.tiktok.stats[1]?.l ?? "")}
            </p>
            <p className="mt-0.5 inline-flex items-center gap-1.5 text-[0.75rem] text-fg-3 max-md:hidden">
              <Icon name="play" className="h-3 w-3 text-[#fe2c55]" fill="currentColor" />
              {t(f.tiktok.top)}
            </p>
            <p className="mt-2 font-display text-[1.375rem] font-bold leading-none text-fg md:hidden">{f.numbers.tiktok.followers}<span className="mt-1 block text-[0.6875rem] font-medium text-fg-2">{t("follower")}</span></p>
            <span className={`${cta} text-[#ff6b87] max-md:hidden`}>
              {t(f.tiktok.cta)}
              <Icon name="arrow-up-right" className="h-3.5 w-3.5" />
            </span>
          </a>
        </RevealItem>

        {/* YouTube */}
        <RevealItem y={22}>
          <a href={`${yt.href}?sub_confirmation=1`} {...ext} className={`${card} border-[#e5252a]/40 bg-[linear-gradient(150deg,#2a0c12,#0a1626_65%)] hover:border-[#ff6b63] hover:shadow-[0_0_36px_-14px_rgb(229_37_42/0.7)]`}>
            <div className={head}>
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#e5252a] text-white">
                <SocialIcon id="youtube" className="h-[1.125rem] w-[1.125rem]" />
              </span>
              <div className="leading-tight">
                <p className="font-display text-[1rem] font-bold text-fg max-md:text-[0.875rem]">YouTube</p>
                <p className="text-[0.75rem] text-fg-2 max-md:hidden">{t(f.youtube.subs)}</p>
              </div>
            </div>
            <div className="relative mt-4 h-48 max-md:hidden overflow-hidden rounded-xl border border-white/15">
              <YouTubeChannelMock lang={lang} className="h-full" />
            </div>
            <p className="mt-3 text-[0.8125rem] text-fg-2 max-md:hidden">{t(f.youtube.text)}</p>
            <p className="mt-2 font-display text-[1.375rem] font-bold leading-none text-fg md:hidden">{t(f.numbers.youtube.subs)}<span className="mt-1 block text-[0.6875rem] font-medium text-fg-2">{t("iscritti")}</span></p>
            <span className={`${cta} text-gold-200 max-md:hidden`}>
              {t(f.youtube.cta)}
              <Icon name="arrow-up-right" className="h-3.5 w-3.5" />
            </span>
          </a>
        </RevealItem>
        {/* Triskell Academy */}
        <RevealItem y={22}>
          <a href={brand.academyUrl} {...ext} className={`${card} border-gold-400/40 bg-[linear-gradient(150deg,#2b2410,#0a1626_60%,#1a1240)] hover:border-gold-300 hover:shadow-glow-gold`}>
            <div className={head}>
              <span className="relative h-9 w-9 overflow-hidden rounded-xl border border-gold-400/50">
                <Image src="/brand/triskell-medallion-128.webp" alt="" fill sizes="2.25rem" />
              </span>
              <div className="leading-tight">
                <p className="font-display text-[1rem] font-bold text-fg max-md:text-[0.875rem]">Academy</p>
                <p className="text-[0.75rem] text-fg-2 max-md:hidden">{f.academy.handle}</p>
              </div>
            </div>
            <div className="relative mt-4 h-48 max-md:hidden overflow-hidden rounded-xl border border-white/15 bg-[#0b0f17]">
              <Image src="/academy/home.webp" alt={t("Anteprima di Triskell Academy: corsi pratici su AI e marketing")} fill sizes="(min-width: 1024px) 18rem, 45vw" className="object-cover object-left-top transition-transform duration-[900ms] ease-out-expo group-hover/c:scale-[1.04]" />
            </div>
            <p className="mt-3 text-[0.8125rem] text-fg-2 max-md:hidden">{t(f.academy.text)}</p>
            <p className="mt-2 font-display text-[1.375rem] font-bold leading-none text-fg md:hidden">12<span className="mt-1 block text-[0.6875rem] font-medium text-fg-2">{t("corsi")}</span></p>
            <span className={`${cta} text-gold-200 max-md:hidden`}>
              {t(f.academy.cta)}
              <Icon name="arrow-up-right" className="h-3.5 w-3.5" />
            </span>
          </a>
        </RevealItem>
      </RevealGroup>

      {/* WhatsApp ed email: due righe sottili */}
      <RevealGroup className="mx-auto mt-3 grid max-w-6xl gap-3 sm:grid-cols-2" stagger={0.1} alternate>
        <RevealItem y={18}>
          <a href={wa.href} {...ext} className="group/wa flex items-center gap-3 rounded-2xl border border-[#25d366]/35 bg-[linear-gradient(150deg,#06301f,#0a1626_70%)] px-4 py-3 transition-[border-color,box-shadow] duration-[var(--dur-base)] ease-out-expo hover:border-[#25d366] hover:shadow-[0_0_30px_-14px_rgb(37_211_102/0.6)]">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#25d366] text-[#06301f]">
              <SocialIcon id="whatsapp" className="h-[1.125rem] w-[1.125rem]" />
            </span>
            <p className="min-w-0 leading-tight">
              <span className="block font-display text-[0.9375rem] font-bold text-fg">{t("Contattaci direttamente su WhatsApp")}</span>
              <span className="text-[0.75rem] text-fg-2">{t(f.whatsapp.text)}</span>
            </p>
            <Icon name="arrow-up-right" className="ml-auto h-4 w-4 shrink-0 text-[#7dffb0]" />
          </a>
        </RevealItem>
        <RevealItem y={18}>
          <a href={`mailto:${brand.email}`} className="group/em flex items-center gap-3 rounded-2xl border border-gold-400/35 bg-[linear-gradient(150deg,#2b2410,#0a1626_70%)] px-4 py-3 transition-[border-color,box-shadow] duration-[var(--dur-base)] ease-out-expo hover:border-gold-300 hover:shadow-glow-gold">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-gold-400/50 bg-gold-300/10 text-gold-300">
              <Icon name="send" className="h-4 w-4" strokeWidth={1.7} />
            </span>
            <p className="min-w-0 leading-tight">
              <span className="block font-display text-[0.9375rem] font-bold text-fg">{t(f.email.title)}</span>
              <span className="break-all text-[0.75rem] text-gold-200">{brand.email}</span>
            </p>
            <Icon name="arrow-up-right" className="ml-auto h-4 w-4 shrink-0 text-gold-300" />
          </a>
        </RevealItem>
      </RevealGroup>
    </Section>
  );
}
