import type { IconName } from "@/components/ui/Icon";

/** Contenuti della landing palestre (pagina non collegata dal sito: si raggiunge solo dal link diretto). */
export const fit = {
  /** Chi non siamo: le alternative che una palestra ha già provato. */
  others: [
    { who: "L'agenzia tuttofare", title: "Un cliente vale l'altro.", text: "Stesso piano per la palestra, il dentista e il negozio di scarpe. Come funziona la tua sala, glielo insegni tu." },
    { who: "L'amico che fa i social", title: "Pubblica quando ha tempo.", text: "Una grafica oggi, una storia tra due settimane. E i corsi restano mezzi vuoti." },
    { who: "L'agenzia delle slide", title: "Tanti grafici, poche iscrizioni.", text: "Report pieni di parole inglesi, ma nessuno ti dice quanti abbonamenti sono entrati." },
  ],

  /** Il sistema in tre passi. */
  steps: [
    { title: "Ti scopre chi abita vicino", text: "Le campagne fanno conoscere la tua palestra a persone della zona che oggi non sanno che esisti." },
    { title: "Capisce cosa trova da te", text: "Coach, ambiente, risultati: i video mostrano com'è allenarsi lì, prima ancora di entrare." },
    { title: "Prova, si iscrive, resta", text: "La segretaria AI lo contatta, tu lo accogli in sala. E ogni mese contiamo insieme i nuovi abbonamenti." },
  ],

  /** Perché solo fitness: cosa sappiamo già di una palestra. */
  know: [
    "Sappiamo quando spingere le iscrizioni e come muoverci nei mesi vuoti",
    "Non spendiamo budget su corsi già al completo",
    "Ragioniamo in prove, abbonamenti e rinnovi",
    "Palestre seguite a Varese, Lecco, Monza e Avellino",
  ],

  /** Gli strumenti che mettiamo in campo. */
  system: [
    { icon: "megaphone", title: "Facebook e Instagram Ads", text: "La tua palestra davanti a chi vive in zona." },
    { icon: "search", title: "Google Ads", text: "Ti trova chi sta già cercando dove allenarsi." },
    { icon: "wand", title: "Video creati con l'AI", text: "Spot e reel d'effetto, senza fermare la sala per girare." },
    { icon: "user", title: "Avatar AI", text: "Un volto digitale che presenta corsi e offerte al posto tuo." },
    { icon: "globe", title: "Sito web", text: "Corsi, orari, coach e prova gratuita da richiedere online." },
    { icon: "send", title: "Email marketing", text: "Offerte, rinnovi e un messaggio a chi non si vede da un po'." },
    { icon: "bot", title: "Segretaria AI", text: "Scrive su WhatsApp a ogni contatto, anche la sera." },
    { icon: "database", title: "CRM", text: "Sai chi richiamare, chi ha provato e chi si è iscritto." },
  ] satisfies Array<{ icon: IconName; title: string; text: string }>,

  /** Oggi → Con Triskell Fitness: ogni problema accanto al vantaggio che lo risolve. */
  compare: [
    { icon: "calendar", now: "Pieno a settembre, vuoto a luglio", next: "Contatti nuovi ogni mese, anche d'estate, con campagne sempre attive" },
    { icon: "smartphone", now: "Social fatti quando c'è tempo", next: "Contenuti pianificati ogni settimana, con script pronti e riprese" },
    { icon: "megaphone", now: "Soldi spesi in pubblicità senza sapere cosa torna", next: "Campagne Meta e Google mirate sulla tua zona, ottimizzate ogni settimana e misurate al centesimo" },
    { icon: "phone", now: "Contatti che nessuno richiama", next: "La segretaria AI scrive a ogni contatto in pochi secondi, anche la sera" },
    { icon: "chart", now: "Non sai quanto ti costa un iscritto", next: "Report mensile: costo per contatto, prove prenotate e iscrizioni" },
    { icon: "users", now: "Concorrenza a ogni angolo", next: "Lavoriamo con una sola palestra per zona: la tua, non quella accanto" },
  ] satisfies Array<{ icon: IconName; now: string; next: string }>,

  numbers: [
    { value: 60, prefix: "30–", suffix: "", label: "lead al mese", note: "Forme Fitness · Urban Fitness" },
    { value: 500, prefix: "", suffix: "+", label: "contatti in un anno", note: "Vip Fit Monza" },
    { value: 3, prefix: "~1 su ", suffix: "", label: "prenota la prova", note: "Urban Fitness Lecco" },
    { value: 25, prefix: "5–", suffix: "K€", label: "fatturato al mese", note: "Forme Fitness" },
  ],

  funnel: [
    { icon: "video", title: "Contenuto", text: "Reel e post che mostrano palestra, coach e risultati veri." },
    { icon: "target", title: "Campagna", text: "Meta e Google Ads mirate sulle persone della tua zona." },
    { icon: "user", title: "Contatto", text: "La persona lascia nome e numero per la prova gratuita." },
    { icon: "bot", title: "Segretaria AI", text: "Gli scrive subito su WhatsApp e fissa quando richiamarlo." },
    { icon: "dumbbell", title: "Prova", text: "Tu lo chiami all'ora giusta e viene in palestra." },
    { icon: "trophy", title: "Iscritto", text: "Un nuovo abbonamento, e il ciclo riparte ogni mese." },
  ] satisfies Array<{ icon: IconName; title: string; text: string }>,

  packages: [
    { name: "Warm Up", contents: 12, perWeek: "3 a settimana", campaigns: "4–5 campagne Meta e Google", points: ["Strategia e piano editoriale", "Script pronti per i video", "Editing e pubblicazione", "Report mensile con i numeri"], tag: "Per partire" },
    { name: "Full Power", contents: 24, perWeek: "6 a settimana", campaigns: "Campagne sempre attive + test continui", points: ["Tutto di Warm Up", "Doppio dei contenuti, presenza costante", "Test continui su offerte e creatività", "Call mensile sui numeri"], tag: "Il più scelto" },
    { name: "Champion", contents: 30, perWeek: "un contenuto nuovo ogni giorno", campaigns: "Campagne continue + segretaria AI", points: ["Tutto di Full Power", "Ogni giorno un contenuto nuovo", "Segretaria AI che scrive a ogni contatto", "CRM per seguire prove e iscrizioni"], tag: "Tutto il mese" },
  ],

  /** Chat dimostrativa della segretaria AI per una palestra (stessa grafica dell'agency). */
  chat: {
    name: "Clara · Segretaria AI",
    status: "risponde H24 per la tua palestra",
    lead: "Nuovo contatto da Meta Ads",
    messages: [
      { from: "ai", text: "Ciao! Sono Clara, l'assistente della palestra 💪 Ho visto che ti interessa la prova gratuita.", time: "21:14" },
      { from: "ai", text: "In che fascia oraria preferisci essere richiamato?", time: "21:14" },
      { from: "user", text: "Domani dopo le 18, grazie!", time: "21:16" },
      { from: "ai", text: "Perfetto! Ti chiamiamo domani tra le 18 e le 19. A presto!", time: "21:16" },
    ],
    booked: "Lead caldo · da richiamare domani 18–19",
    reminder: "Promemoria inviato: prova giovedì 18:30",
  },

  faq: [
    { q: "Ho già provato con un'agenzia e non è servito. Cosa cambia?", a: "Partiamo dai tuoi incassi, non dai post. Guardiamo la palestra, la zona e i concorrenti, poi costruiamo il piano insieme a te. E ogni mese guardiamo i numeri insieme: costo per contatto, prove prenotate e iscrizioni." },
    { q: "Funziona anche per una palestra piccola?", a: "Sì: la maggior parte dei nostri clienti fitness sono palestre e studi locali. Le campagne lavorano sulla tua zona, quindi conta essere i più convincenti lì, non essere grandi." },
    { q: "Quanto devo investire in pubblicità?", a: "Dipende dalla zona e dagli obiettivi. Nei nostri casi fitness il budget va da circa 200–250€ a circa 700€ al mese, a parte il nostro lavoro. Lo definiamo insieme in call." },
    { q: "Devo registrare io i video?", a: "Scegli tu: veniamo noi in palestra a girare, oppure registri tu con script pronti e indicazioni passo passo. L'editing lo facciamo sempre noi." },
    { q: "In quanto tempo arrivano i primi contatti?", a: "Le campagne iniziano a portare contatti già dalle prime settimane. Per avere un sistema stabile e numeri affidabili servono alcuni mesi di rodaggio: per questo consigliamo almeno 6 mesi." },
    { q: "Chi risponde ai contatti che arrivano?", a: "Con la segretaria AI ogni contatto riceve subito un messaggio su WhatsApp, anche di sera e nel weekend. Tu trovi nome, richiesta e orario in cui richiamarlo." },
  ],
};
