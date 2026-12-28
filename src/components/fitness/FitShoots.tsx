"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { Icon, type IconName } from "@/components/ui/Icon";

type Clip = { src: string; poster: string; tag: string; wide: boolean };
const MODES: Array<{ id: string; icon: IconName; label: string; title: string; points: string[]; clips: Clip[] }> = [
  { id: "noi", icon: "camera", label: "Veniamo noi in palestra", title: "Tu alleni, noi giriamo.", points: ["Riprese professionali", "Coach e clienti veri", "Montaggio e pubblicazione"], clips: [{ src: "/video/riprese-1.mp4", poster: "/video/riprese-1.jpg", tag: "Dietro le quinte", wide: true }, { src: "/video/riprese-2.mp4", poster: "/video/riprese-2.jpg", tag: "Sul set", wide: true }] },
  { id: "tu", icon: "smartphone", label: "Registri tu", title: "Con il telefono. Al resto pensiamo noi.", points: ["Script pronti da leggere", "Indicazioni su luce e inquadrature", "Editing professionale fatto da noi"], clips: [{ src: "/video/fit-raw.mp4", poster: "/video/fit-raw.jpg", tag: "Girato da te", wide: false }, { src: "/video/fit-edited.mp4", poster: "/video/fit-edited.jpg", tag: "Editato da noi", wide: false }] },
];

/** Un video nel suo formato originale, senza audio all'inizio e con il pulsante per attivarlo. */
function Clip({ c, sound, onSound }: { c: Clip; sound: boolean; onSound: () => void }) {
  const v = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const el = v.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => (e?.isIntersecting ? el.play().catch(() => {}) : el.pause()), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, [c.src]);
  useEffect(() => {
    const el = v.current;
    if (!el) return;
    el.muted = !sound;
    if (sound) el.play().catch(() => {});
  }, [sound]);
  return (
    <figure className={cn("fit-phone relative w-full overflow-hidden rounded-[1.25rem]", c.wide ? "aspect-video" : "aspect-[9/16]")}>
      <video ref={v} key={c.src} src={c.src} poster={c.poster} muted loop playsInline preload="metadata" className="absolute inset-0 h-full w-full object-contain" />
      <figcaption className="fit-h absolute right-3 top-3 rounded-md bg-black/70 px-2 py-1 text-[0.625rem] text-fit-300 backdrop-blur">{c.tag}</figcaption>
      <button type="button" onClick={onSound} aria-label={sound ? "Disattiva l'audio" : "Attiva l'audio"} className={cn("absolute bottom-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1.5 text-[0.75rem] font-bold backdrop-blur-md transition-colors", sound ? "border-fit-300 bg-fit-300 text-black" : "border-white/30 bg-black/60 text-white hover:border-fit-300")}>
        <Icon name={sound ? "volume" : "volume-off"} className="h-4 w-4" strokeWidth={2} />
        {sound ? "Audio attivo" : "Attiva audio"}
      </button>
    </figure>
  );
}

/** Titolo di una modalità: icona, nome e una riga sotto. */
function ModeTitle({ icon, label, title }: { icon: IconName; label: string; title: string }) {
  return (
    <div className="flex shrink-0 items-center gap-4">
      <span className="fit-ico grid h-14 w-14 shrink-0 place-items-center rounded-2xl"><Icon name={icon} className="h-7 w-7" strokeWidth={2} /></span>
      <div>
        <h3 className="fit-h text-[clamp(1.3rem,1.1rem+0.9vw,1.85rem)] leading-[1.05] text-white sm:whitespace-nowrap">{label}</h3>
        <p className="mt-1.5 text-[1rem] font-semibold text-fit-300">{title}</p>
      </div>
    </div>
  );
}

/** Riprese: le due modalità una sotto l'altra, già visibili senza cliccare. In "Registri tu" il prima → dopo affiancato. */
export function FitShoots({ heading }: { heading?: React.ReactNode }) {
  const [sound, setSound] = useState<string | null>(null);
  const toggle = (src: string) => setSound((s) => (s === src ? null : src));
  const [noi, tu] = [MODES[0]!, MODES[1]!];
  return (
    <div>
      {heading && <div className="mb-10 text-center lg:mb-14 [&_h2]:mx-auto">{heading}</div>}

      {/* 1 · VENIAMO NOI */}
      <div>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <ModeTitle icon={noi.icon} label={noi.label} title={noi.title} />
          <ul className="flex flex-col gap-x-6 gap-y-2 sm:flex-row sm:flex-wrap">
            {noi.points.map((p) => (
              <li key={p} className="flex items-center gap-3 text-[0.9375rem] text-white/80">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md bg-fit-300/15 text-fit-300"><Icon name="check" className="h-3.5 w-3.5" strokeWidth={3} /></span>{p}
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-7 grid w-full gap-4 sm:grid-cols-2 lg:gap-6">
          {noi.clips.map((c) => <Clip key={c.src} c={c} sound={sound === c.src} onSound={() => toggle(c.src)} />)}
        </div>
      </div>

      <div className="my-12 flex items-center gap-4 text-[0.75rem] font-bold uppercase tracking-[0.2em] text-white/45">
        <span className="h-px flex-1 bg-gradient-to-r from-transparent to-fit-300/40" />oppure<span className="h-px flex-1 bg-gradient-to-l from-transparent to-fit-300/40" />
      </div>

      {/* 2 · REGISTRI TU: prima → dopo */}
      <div className="grid items-center gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-10">
        <div>
          <ModeTitle icon={tu.icon} label={tu.label} title={tu.title} />
          <ul className="mt-6 space-y-2">
            {tu.points.map((p) => (
              <li key={p} className="flex items-center gap-3 text-[0.9375rem] text-white/80">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md bg-fit-300/15 text-fit-300"><Icon name="check" className="h-3.5 w-3.5" strokeWidth={3} /></span>{p}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[0.875rem] text-white/50">Guarda la differenza: a sinistra il video girato col telefono, a destra lo stesso video dopo il nostro montaggio.</p>
          <Link href="#contatti" className="fit-btn fit-btn--pulse mt-6">
            <Icon name="calendar" className="h-5 w-5" strokeWidth={2.2} /> Prenota la call gratuita
          </Link>
        </div>
        <div className="fit-ba mx-auto grid w-full max-w-[44rem] grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-3">
          <div>
            <p className="mb-2 text-center text-[0.6875rem] font-bold uppercase tracking-[0.18em] text-white/55">Prima</p>
            <Clip c={tu.clips[0]!} sound={sound === tu.clips[0]!.src} onSound={() => toggle(tu.clips[0]!.src)} />
          </div>
          <span className="fit-ba-arrow grid h-10 w-10 place-items-center rounded-full"><Icon name="arrow-right" className="h-5 w-5" strokeWidth={2.6} /></span>
          <div>
            <p className="mb-2 text-center text-[0.6875rem] font-bold uppercase tracking-[0.18em] text-fit-300">Dopo · editato da noi</p>
            <Clip c={tu.clips[1]!} sound={sound === tu.clips[1]!.src} onSound={() => toggle(tu.clips[1]!.src)} />
          </div>
        </div>
      </div>
    </div>
  );
}
