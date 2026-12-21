"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Dettagli "premium" leggeri, su tutto il sito:
 * - le animazioni infinite delle sezioni fuori schermo vanno in pausa (scroll più fluido, soprattutto da telefono);
 * - sulle card con `.tf-card-dark`, `.tf-stat`, `.tf-card-light` una luce segue il puntatore (solo con mouse).
 */
export function PremiumFx() {
  const path = usePathname();
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const en of entries) {
          if (en.isIntersecting) en.target.removeAttribute("data-anim-off");
          else en.target.setAttribute("data-anim-off", "");
        }
      },
      { rootMargin: "200px 0px" },
    );
    const t = window.setTimeout(() => document.querySelectorAll("main section").forEach((s) => io.observe(s)), 300);

    let raf = 0;
    let last: PointerEvent | null = null;
    const apply = () => {
      raf = 0;
      if (!last) return;
      const el = (last.target as Element | null)?.closest?.<HTMLElement>(".tf-card-dark, .tf-stat, .tf-card-light");
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${last.clientX - r.left}px`);
      el.style.setProperty("--my", `${last.clientY - r.top}px`);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      last = e;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (fine) document.addEventListener("pointermove", move, { passive: true });
    return () => {
      window.clearTimeout(t);
      io.disconnect();
      if (fine) document.removeEventListener("pointermove", move);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [path]);
  return null;
}
