import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { site } from "@/content/site";
import { FitGrid } from "@/components/fitness/FitGrid";
import { FitQuiz } from "@/components/fitness/FitQuiz";

/**
 * Questionario per titolari di palestre, centri wellness, studi e personal trainer.
 * Pagina da link diretto (campagne, messaggi): non è nel menu, nel footer né nella sitemap e non va indicizzata.
 */
export const metadata: Metadata = {
  title: "Questionario per palestre e personal trainer",
  description: "Due minuti di domande per capire cosa serve alla tua palestra, al tuo studio o alla tua attività da personal trainer per avere più clienti.",
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
};

export default function PalestreQuestionarioPage() {
  return (
    <div className="fit fit-page">
      <div className="fit-bar fixed inset-x-0 top-0 z-50">
        <div className="container-x flex h-16 items-center justify-between gap-4">
          <Link href="/palestre" className="flex items-center gap-2.5" aria-label="Triskell Agency Fitness">
            <Image src="/fitness/mark.webp" alt="" width={40} height={38} className="h-9 w-auto mix-blend-screen" priority />
            <span className="leading-none">
              <span className="block font-display text-[0.9375rem] font-bold tracking-[0.12em] text-white">TRISKELL</span>
              <span className="fit-h block text-[0.625rem] tracking-[0.3em] text-fit-300">AGENCY · FITNESS</span>
            </span>
          </Link>
          <a href={site.brand.whatsapp} target="_blank" rel="noopener noreferrer" className="fit-btn fit-btn--ghost fit-btn--sm">
            <SocialIcon id="whatsapp" className="h-4 w-4 text-[#25d366]" /> <span className="max-sm:hidden">Scrivici su WhatsApp</span><span className="sm:hidden">WhatsApp</span>
          </a>
        </div>
      </div>

      <section aria-label="Questionario" className="fit-hero relative isolate flex min-h-[100svh] items-start overflow-hidden pb-16 pt-24 sm:items-center sm:pt-28">
        <FitGrid />
        <span aria-hidden="true" className="fit-hero-glow" />
        <div className="container-x relative w-full">
          <FitQuiz />
        </div>
      </section>

      <footer className="border-t border-fit-300/15 bg-black py-8">
        <div className="container-x flex flex-wrap items-center justify-between gap-4 text-[0.8125rem] text-white/50">
          <span>© {new Date().getFullYear()} Triskell Agency · Fitness. Un ramo di Triskell Ecosystem.</span>
          <Link href="/privacy" className="hover:text-fit-300">Privacy</Link>
        </div>
      </footer>
    </div>
  );
}
