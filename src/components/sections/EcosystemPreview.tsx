"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { Icon } from "@/components/ui/Icon";
import { tomasoT, type Lang } from "@/content/tomaso-en";

/**
 * Anteprima "viva" del sito Triskell Ecosystem in una finestra del browser.
 * Il sito vero viene caricato solo quando la finestra arriva vicino allo schermo; prima del tocco scorre da solo,
 * piano, e non cattura lo scroll della pagina. Con "Esplora" diventa navigabile dentro la finestra.
 */
export function EcosystemPreview({ className = "", lang }: { className?: string; lang?: Lang }) {
  const t = tomasoT(lang);
  const url = site.brand.ecosystemUrl;
  const host = url.replace(/^https?:\/\//, "").replace(/\/$/, "");
  const box = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [ready, setReady] = useState(false);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e?.isIntersecting) {
        setNear(true);
        io.disconnect();
      }
    }, { rootMargin: "300px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className={`eco-prev group/eco relative ${className}`}>
      <div className="eco-prev-frame relative overflow-hidden rounded-[1.25rem] bg-[#06121f]">
        {/* barra del browser */}
        <div className="relative z-[2] flex items-center gap-2 border-b border-white/10 bg-[#0b1a2b] px-3 py-2">
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          </span>
          <span className="mx-auto flex min-w-0 items-center gap-1.5 rounded-md bg-white/[0.06] px-2.5 py-1 text-[0.6875rem] text-white/70">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#28c840] shadow-[0_0_6px_#28c840]" aria-hidden="true" />
            <span className="truncate">{host}</span>
          </span>
          <a href={url} target="_blank" rel="noopener noreferrer" aria-label={t("Apri Triskell Ecosystem in una nuova scheda")} className="grid h-6 w-6 place-items-center rounded-md text-white/60 transition-colors hover:bg-white/10 hover:text-white">
            <Icon name="arrow-up-right" className="h-3.5 w-3.5" />
          </a>
        </div>

        <div ref={box} className="relative h-[clamp(15rem,32vh,19rem)] overflow-hidden bg-[radial-gradient(80%_70%_at_50%_0%,rgb(30_86_160/0.45),transparent_70%),#06121f]">
          {/* segnaposto mentre il sito carica */}
          <div aria-hidden="true" className={`absolute inset-0 grid place-items-center transition-opacity duration-700 ${ready ? "opacity-0" : "opacity-100"}`}>
            <span className="h-7 w-7 animate-spin rounded-full border-2 border-gold-300/30 border-t-gold-300" />
          </div>
          {near && (
            <iframe
              src={url}
              title={t("Anteprima del sito Triskell Ecosystem")}
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
              onLoad={() => setReady(true)}
              tabIndex={live ? 0 : -1}
              className={`eco-prev-iframe absolute left-0 top-0 origin-top-left border-0 transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"} ${live ? "is-live" : ""}`}
            />
          )}
          {!live && (
            <button
              type="button"
              onClick={() => setLive(true)}
              className="absolute inset-0 z-[1] flex items-end justify-center bg-gradient-to-t from-[#06121f] via-[#06121f]/10 to-transparent pb-4"
              aria-label={t("Esplora il sito Triskell Ecosystem qui dentro")}
            >
              <span className="eco-prev-cta inline-flex items-center gap-2 rounded-full border border-gold-300/60 bg-[#0a1626]/85 px-4 py-2 text-[0.8125rem] font-semibold text-gold-200 backdrop-blur transition-transform duration-300 group-hover/eco:scale-[1.04]">
                <Icon name="compass" className="h-4 w-4" /> {t("Esplora l'ecosistema")}
              </span>
            </button>
          )}
        </div>
      </div>
      <p className="mt-3 flex items-center justify-between gap-3 text-[0.8125rem] text-fg-3">
        <span>
          <strong className="font-semibold text-fg">Triskell Ecosystem</strong><span className="max-sm:hidden">{t(" · Agency, Academy e AI Lab")}</span>
        </span>
        <a href={url} target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center gap-1 font-semibold text-gold-300 hover:underline">
          {t("Apri il sito")} <Icon name="arrow-up-right" className="h-3.5 w-3.5" />
        </a>
      </p>
    </div>
  );
}
