import Image from "next/image";
import { site } from "@/content/site";
import { tomasoT, type Lang } from "@/content/tomaso-en";

/**
 * Anteprime dei profili social disegnate in JSX con i dati aggiornati (dicembre 2026), al posto degli screenshot
 * che invecchiano: Instagram (feed che scorre), TikTok e canale YouTube.
 */
const covers = ["zQh5H5XNnAU", "JdV7PWI6scI", "sEheZcbLfDA", "jiIA2eXGs94", "HDfqacDx5Dk", "5DwUruCjs0I", "BonGFmWcrYk", "FBabno7gJlg", "Xh9CnwCHgIs"].map((id) => `/social/yt/s-${id}.webp`);

export const socialNumbers = site.footer.follow.numbers;

function Counter({ v, l, dark }: { v: string; l: string; dark?: boolean }) {
  return (
    <span className="flex flex-col items-center leading-tight">
      <strong className={`text-[0.8125rem] font-bold ${dark ? "text-white" : "text-[#111]"}`}>{v}</strong>
      <span className={`text-[0.5625rem] ${dark ? "text-white/60" : "text-[#555]"}`}>{l}</span>
    </span>
  );
}

/** Profilo Instagram in un telefono: intestazione con i numeri e feed che scorre piano. */
export function InstagramProfileMock({ className = "", lang }: { className?: string; lang?: Lang }) {
  const t = tomasoT(lang);
  const n = socialNumbers.instagram;
  return (
    <div className={`flex flex-col overflow-hidden bg-white text-[#111] ${className}`} aria-hidden="true">
      <div className="flex items-center justify-between px-3 pb-1 pt-2.5">
        <span className="text-[0.75rem] font-bold">triskell_ecosystem</span>
        <span className="h-1.5 w-4 rounded-full bg-[#111]/80" />
      </div>
      <div className="flex items-center gap-3 px-3 pt-1">
        <span className="relative h-12 w-12 shrink-0 rounded-full bg-[conic-gradient(#feda75,#fa7e1e,#d62976,#962fbf,#4f5bd5,#feda75)] p-[2px]">
          <Image src="/social/ig-avatar.webp" alt="" width={96} height={96} className="h-full w-full rounded-full border-2 border-white object-cover" />
        </span>
        <span className="grid min-w-0 flex-1 grid-cols-3 gap-1">
          <Counter v={n.posts} l={t("post")} />
          <Counter v={n.followers} l={t("follower")} />
          <Counter v={n.following} l={t("seguiti")} />
        </span>
      </div>
      <div className="px-3 pt-2 text-[0.625rem] leading-snug">
        <p className="font-bold">Triskell Ecosystem</p>
        <p>{t("🚀 METODO TRISKELL: più clienti, meno lavoro")}</p>
        <p>{t("🤖 AI • Advertising • Automazioni")}</p>
        <p>{t("📈 Facciamo crescere il tuo business")}</p>
      </div>
      <div className="flex gap-1.5 px-3 py-2">
        <span className="flex-1 rounded-md bg-[#0095f6] py-1 text-center text-[0.625rem] font-bold text-white">{t("Segui")}</span>
        <span className="flex-1 rounded-md bg-[#efefef] py-1 text-center text-[0.625rem] font-bold">{t("Messaggio")}</span>
      </div>
      <div className="relative min-h-0 flex-1 overflow-hidden border-t border-[#dbdbdb]">
        <div className="ig-feed-scroll grid grid-cols-3 gap-px">
          {[...covers, ...covers].map((src, i) => (
            <span key={i} className="relative block aspect-[3/4] bg-[#eee]">
              <Image src={src} alt="" fill sizes="5rem" className="object-cover" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Profilo TikTok compatto, scuro. */
export function TikTokProfileMock({ className = "", lang }: { className?: string; lang?: Lang }) {
  const t = tomasoT(lang);
  const n = socialNumbers.tiktok;
  return (
    <div className={`flex flex-col overflow-hidden bg-[#121212] text-white ${className}`} aria-hidden="true">
      <div className="flex flex-col items-center px-3 pt-3">
        <Image src="/social/ig-avatar.webp" alt="" width={80} height={80} className="h-11 w-11 rounded-full object-cover" />
        <p className="mt-1 text-[0.6875rem] font-bold">@triskell.ecosystem</p>
        <span className="mt-1.5 flex w-full justify-center gap-5">
          <Counter dark v={n.following} l={t("Seguiti")} />
          <Counter dark v={n.followers} l="Follower" />
          <Counter dark v={n.likes} l={t("Mi piace")} />
        </span>
        <span className="mt-2 rounded-md bg-[#fe2c55] px-6 py-1 text-[0.625rem] font-bold">{t("Segui")}</span>
      </div>
      <div className="relative mt-2.5 min-h-0 flex-1 overflow-hidden">
        <div className="ig-feed-scroll grid grid-cols-3 gap-px">
          {[...covers.slice(3), ...covers.slice(0, 3), ...covers.slice(3), ...covers.slice(0, 3)].map((src, i) => (
            <span key={i} className="relative block aspect-[3/4] bg-[#222]">
              <Image src={src} alt="" fill sizes="5rem" className="object-cover" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Canale YouTube: banner, avatar, iscritti e alcuni video. */
export function YouTubeChannelMock({ className = "", lang }: { className?: string; lang?: Lang }) {
  const t = tomasoT(lang);
  const n = socialNumbers.youtube;
  const vids = ["fNTLt4TPPK4", "ID8Zu3LF0rc", "QHWrkRwzEDw", "u9gPNDzD498"];
  return (
    <div className={`flex flex-col overflow-hidden bg-[#0f0f0f] text-white ${className}`} aria-hidden="true">
      <div className="h-10 shrink-0 bg-[linear-gradient(120deg,#0a1f3d,#123a6b_45%,#c9962b)]" />
      <div className="flex items-center gap-2.5 px-3 pt-2.5">
        <Image src="/social/ig-avatar.webp" alt="" width={80} height={80} className="h-10 w-10 shrink-0 rounded-full object-cover" />
        <span className="min-w-0 leading-tight">
          <span className="block text-[0.75rem] font-bold">Triskell Ecosystem</span>
          <span className="block truncate text-[0.5625rem] text-white/60">@triskellecosystem · {n.subs} {t("iscritti")} · {n.videos} video</span>
        </span>
        <span className="ml-auto shrink-0 rounded-full bg-white px-2.5 py-1 text-[0.5625rem] font-bold text-[#0f0f0f]">{t("Iscriviti")}</span>
      </div>
      <div className="mt-2.5 grid grid-cols-2 gap-1.5 px-3 pb-3">
        {vids.map((id) => (
          <span key={id} className="relative block aspect-video overflow-hidden rounded-md bg-[#222]">
            <Image src={`/social/yt/${id}.webp`} alt="" fill sizes="8rem" className="object-cover" />
          </span>
        ))}
      </div>
    </div>
  );
}
