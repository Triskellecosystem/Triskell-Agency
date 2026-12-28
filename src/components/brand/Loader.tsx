import Image from "next/image";
import { LoaderControl } from "@/components/brand/LoaderControl";

/**
 * Schermata di caricamento, stile tecnologico e pulito: blu notte con una griglia sottile, il simbolo dorato dentro
 * quattro angoli da mirino, una linea di scansione che lo attraversa, TRISKELL AGENCY e una barra sottile con la
 * percentuale. Niente fasci di luce. HTML/CSS puro: compare al primo paint e <LoaderControl /> la chiude a pagina
 * caricata. Una volta per sessione.
 */
export function Loader() {
  return (
    <div id="tk-loader" className="loader ld3" role="status" aria-live="polite" aria-label="Caricamento in corso">
      <span aria-hidden="true" className="ld3-grid" />
      <div className="ld3-center">
        <div className="ld3-target">
          {["tl", "tr", "bl", "br"].map((c) => <span key={c} aria-hidden="true" className={`ld3-c ld3-c--${c}`} />)}
          <Image src="/brand/triskell-layer-coils-256.webp" alt="" width={360} height={360} sizes="6rem" priority className="ld3-mark" />
          <span aria-hidden="true" className="ld3-scan" />
        </div>
        <p className="ld3-name">
          <span>TRISKELL</span>
          <span>AGENCY</span>
        </p>
        <div className="ld3-foot">
          <span aria-hidden="true" className="ld3-bar"><i /></span>
          <p className="ld3-meta"><span>Caricamento</span><span className="ld3-pct" aria-hidden="true" /></p>
        </div>
      </div>
      <LoaderControl />
    </div>
  );
}
