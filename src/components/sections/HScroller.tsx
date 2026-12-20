"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

/**
 * Carosello orizzontale: le schede scorrono a destra e a sinistra (swipe su telefono, frecce e trascinamento
 * con la rotella orizzontale su desktop), con aggancio a ogni scheda e una barra che mostra a che punto sei.
 * Senza JS resta una fila scorrevole normale.
 */
export function HScroller({ children, label, className, itemClassName, tone = "dark" }: { children: React.ReactNode[]; label: string; className?: string; itemClassName?: string; tone?: "dark" | "light" }) {
  const track = useRef<HTMLUListElement>(null);
  const [p, setP] = useState(0);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () => {
      const max = el.scrollWidth - el.clientWidth;
      setP(max > 0 ? el.scrollLeft / max : 1);
      setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft > max - 8 });
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const first = el.querySelector<HTMLElement>("li");
    const step = first ? first.getBoundingClientRect().width + 20 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  const btn = cn(
    "grid h-11 w-11 place-items-center rounded-full border transition-[opacity,background-color,border-color] disabled:pointer-events-none disabled:opacity-30",
    tone === "light" ? "border-line-strong bg-white text-fg hover:border-gold-600" : "border-line-strong bg-surface/80 text-fg hover:border-gold-400/70",
  );

  return (
    <div className={cn("relative", className)} role="region" aria-roledescription="carosello" aria-label={label}>
      <ul ref={track} className="hs-track -mx-[var(--gutter,1.25rem)] flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-[var(--gutter,1.25rem)] px-[var(--gutter,1.25rem)] pb-2 pt-1">
        {children.map((c, i) => (
          <li key={i} className={cn("shrink-0 snap-start", itemClassName)}>
            {c}
          </li>
        ))}
      </ul>
      <div className="mt-6 flex items-center gap-4">
        <span aria-hidden="true" className={cn("relative h-1 flex-1 overflow-hidden rounded-full", tone === "light" ? "bg-line" : "bg-line-strong")}>
          <span className="absolute inset-y-0 left-0 w-full origin-left rounded-full bg-[image:var(--gradient-gold-btn)] transition-transform duration-200" style={{ transform: `scaleX(${Math.max(0.08, p)})` }} />
        </span>
        <button type="button" className={btn} onClick={() => go(-1)} disabled={edge.start} aria-label="Scheda precedente">
          <Icon name="chevron-left" className="h-5 w-5" />
        </button>
        <button type="button" className={btn} onClick={() => go(1)} disabled={edge.end} aria-label="Scheda successiva">
          <Icon name="chevron-right" className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
