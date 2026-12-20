import { site } from "@/content/site";
import { SocialIcon } from "@/components/ui/SocialIcon";

/**
 * Pulsante WhatsApp fisso in basso a sinistra (a destra c'è Triskello, l'assistente AI).
 * Apre la chat con Martina con un messaggio già scritto. Il numero non compare mai nel testo:
 * sta solo nel link di site.brand.whatsapp.
 */
export function WhatsAppFloat() {
  const href = `${site.brand.whatsapp}?text=${encodeURIComponent("Ciao Martina, ti scrivo dal sito Triskell Agency.")}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Scrivi a Martina su WhatsApp"
      className="group fixed bottom-3 left-3 z-[60] flex items-center gap-2 rounded-full border-2 border-white/20 bg-[#25D366] p-3 text-white shadow-[0_14px_36px_-10px_rgb(37_211_102/0.6)] transition-transform duration-300 hover:-translate-y-0.5 hover:bg-[#20BA5A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:bottom-5 sm:left-5 sm:py-3 sm:pl-3.5 sm:pr-5"
    >
      <SocialIcon id="whatsapp" className="h-6 w-6" />
      <span className="hidden font-display text-[0.9375rem] font-semibold sm:inline">Scrivi a Martina</span>
    </a>
  );
}
