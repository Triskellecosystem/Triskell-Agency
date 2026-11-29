"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Icon } from "@/components/ui/Icon";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { site } from "@/content/site";
import Link from "next/link";
import { FIT_VSL_YOUTUBE_ID, readFitLocal, saveFitLocal } from "@/lib/fitLead";
import { FIT_QUIZ_PATH } from "@/lib/fitQuiz";

const CHAPTERS = [
  { t: 0, label: "Per chi è" },
  { t: 29, label: "Perché i centri restano fermi" },
  { t: 66, label: "Quanto ti costa ogni mese" },
  { t: 101, label: "Come cambiare le cose" },
  { t: 142, label: "Esempi reali" },
  { t: 195, label: "La call gratuita" },
];

const mmss = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

function useLead() {
  const [lead, setLead] = useState<{ name?: string; gym?: string }>({});
  useEffect(() => {
    const l = readFitLocal();
    saveFitLocal({ sawVideo: true });
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLead({ name: l.firstName, gym: l.gym });
  }, []);
  return lead;
}

/** Titolo con il nome di chi ha compilato il modulo (se c'è). */
export function FitVslTitle() {
  const { name } = useLead();
  return (
    <h1 id="vsl-title" className="fit-h mt-5 text-[clamp(2rem,1.2rem+3.2vw,4rem)] leading-[0.95] text-white">
      {name ? <>{name}, guarda questo video </> : <>Guarda questo video </>}
      <span className="fit-glow">prima della call</span>
    </h1>
  );
}

/** Lettore della VSL: copertina leggera, YouTube (no-cookie) si carica solo al clic. I capitoli fanno partire il video dal punto scelto. */
export function FitVslPlayer() {
  const [start, setStart] = useState<number | null>(null);
  const play = (t = 0) => setStart(t);
  return (
    <div>
      <div className="fit-vsl-frame relative">
        <div className="fit-vsl-screen relative aspect-video overflow-hidden rounded-[1.25rem] sm:rounded-[1.5rem]">
          {start === null ? (
            <button type="button" onClick={() => play(0)} className="group absolute inset-0 block" aria-label="Guarda il video (3 minuti e 47 secondi)">
              <Image src="/fitness/vsl-cover.webp" alt="" fill priority sizes="(min-width: 1024px) 56rem, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
              <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/20" />
              <span className="fit-vsl-play absolute left-1/2 top-1/2 grid h-24 w-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full sm:h-28 sm:w-28">
                <Icon name="play" className="ml-1.5 h-10 w-10 sm:h-12 sm:w-12" strokeWidth={2.2} />
              </span>
              <span className="absolute bottom-4 left-4 flex items-center gap-2 rounded-lg bg-black/70 px-3 py-1.5 text-[0.8125rem] font-bold text-white backdrop-blur">
                <Icon name="volume" className="h-4 w-4 text-fit-300" strokeWidth={2.4} /> Attiva l&apos;audio · 3:47
              </span>
            </button>
          ) : (
            <iframe
              key={start}
              className="absolute inset-0 h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${FIT_VSL_YOUTUBE_ID}?autoplay=1&rel=0&modestbranding=1&playsinline=1&start=${start}`}
              title="Come trovare nuovi iscritti per la tua palestra"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          )}
        </div>
      </div>
      <ol className="mt-5 flex flex-wrap justify-center gap-2" aria-label="Capitoli del video">
        {CHAPTERS.map((c) => (
          <li key={c.t}>
            <button type="button" onClick={() => play(c.t)} className="fit-chap">
              <span className="font-mono text-fit-300">{mmss(c.t)}</span> {c.label}
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Dopo il video: scegliere l'orario della call su WhatsApp (messaggio già scritto con nome e palestra). */
export function FitVslBook() {
  const { name, gym } = useLead();
  const text = `Ciao Triskell! Sono ${name || "…"}${gym ? ` di ${gym}` : ""}. Ho visto il video e vorrei fissare la call gratuita di 30 minuti. Sono libero:`;
  const href = `${site.brand.whatsapp}?text=${encodeURIComponent(text)}`;
  return (
    <div className="flex flex-col items-center gap-3">
      <a href={href} target="_blank" rel="noopener noreferrer" className="fit-btn fit-btn--pulse text-[1rem]">
        <SocialIcon id="whatsapp" className="h-5 w-5" /> Scegli l&apos;orario su WhatsApp
      </a>
      <p className="max-w-md text-center text-[0.875rem] text-white/60">
        Preferisci aspettare? Ti chiamiamo noi entro 24 ore al numero che ci hai lasciato.
      </p>
      <div className="mt-4 w-full max-w-xl rounded-2xl border border-fit-300/25 bg-black/30 p-4 text-center sm:p-5">
        <p className="text-[0.9375rem] font-semibold text-white">Vuoi arrivare alla call già preparati?</p>
        <p className="mt-1 text-[0.8125rem] text-white/60">Rispondi a 12 domande veloci su palestra, budget e obiettivi: ci bastano 2 minuti.</p>
        <Link href={FIT_QUIZ_PATH} className="fit-btn fit-btn--ghost fit-btn--sm mt-3">
          <Icon name="check" className="h-4 w-4" strokeWidth={2.8} /> Compila il questionario
        </Link>
      </div>
    </div>
  );
}
