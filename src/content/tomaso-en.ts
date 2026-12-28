import type { CtaContent } from "@/content/site";

/**
 * Versione inglese della pagina di presentazione di Tomaso (/tomaso-forno/en).
 * I testi italiani restano la chiave: `tomasoT("en")` restituisce la traduzione, `tomasoT("it")` il testo com'è.
 * Le parole tra [quadre] diventano oro nei titoli, come in italiano.
 */
export type Lang = "it" | "en";
export type T = (s: string) => string;

const EN: Record<string, string> = {
  // Hero
  "Founder · Triskell": "Founder · Triskell",
  "Tomaso [Forno]": "Tomaso [Forno]",
  "Laureato in chimica, oggi guida un ecosistema di progetti tra marketing e AI. Dalle campagne porta a porta a Genova agli oltre 8 milioni di vendite con Digital Coach.":
    "A chemistry graduate who now leads an ecosystem of marketing and AI projects. From door-to-door campaigns in Genoa to over €8 million in sales with Digital Coach.",
  "Chi siamo": "About us",
  "Tomaso Forno": "Tomaso Forno",
  "Tomaso Forno, ritratto professionale": "Tomaso Forno, professional portrait",
  "lead generati": "leads generated",
  Founder: "Founder",

  // Numeri
  "I numeri e le aziende del percorso": "The numbers and companies along the way",
  "di vendite in un anno": "in sales in one year",
  "firme online in poco più di un mese": "online signatures in just over a month",
  "di views nell'ultimo mese con i canali social Triskell": "views last month on Triskell's social channels",
  "account pubblicitari gestiti in parallelo": "ad accounts managed at the same time",
  "siti web, CRM e web app sviluppati": "websites, CRMs and web apps built",
  "attività gestite in 4 anni": "businesses managed in 4 years",
  "imprenditori seguiti one-to-one": "entrepreneurs coached one-to-one",
  "di budget ADV gestito in 3-4 anni": "in ad budget managed over 3–4 years",
  "di budget ADV gestito": "in ad budget managed",
  "Social Triskell": "Triskell socials",
  "Siti e web app": "Websites & web apps",
  "Meta e Google Ads": "Meta & Google Ads",
  "Genova · 2019": "Genoa · 2019",
  "Italia · Spagna": "Italy · Spain",
  Genova: "Genoa",
  "Fitness marketing": "Fitness marketing",
  "Ha lavorato con e per": "Has worked with and for",
  "Tra le altre: Digital Coach, FutureVox, 10x Marketing Lab, Social Fit, Urban Fitness, ForMe Fitness.":
    "Among others: Digital Coach, FutureVox, 10x Marketing Lab, Social Fit, Urban Fitness, ForMe Fitness.",
  "E molti altri": "And many more",

  // Percorso
  "Il percorso": "The journey",
  "Passo dopo [passo]": "Step by [step]",
  "Otto tappe, una competenza in più ogni volta. Scorri: ogni scheda si appoggia sulla precedente.":
    "Eight stages, one new skill each time. Scroll: every card builds on the one before.",
  "tappe del percorso": "stages of the journey",
  "progetti Triskell": "Triskell projects",
  "Inizi": "Beginnings",
  "Laurea in chimica": "Chemistry degree",
  "Dalla chimica al digitale": "From chemistry to digital",
  "Il metodo scientifico applicato al marketing, imparato sul campo tra stage e agenzie.":
    "The scientific method applied to marketing, learned in the field through internships and agencies.",
  "Metodo scientifico": "Scientific method",
  "Stage in agenzia": "Agency internship",
  "10x Marketing Lab · Genova": "10x Marketing Lab · Genoa",
  "La prima agenzia, con Cian Pacifico": "The first agency, with Cian Pacifico",
  "Clienti trovati di persona, porta a porta: le prime campagne e i primi siti per attività reali.":
    "Clients found in person, door to door: the first campaigns and the first websites for real businesses.",
  "Prime campagne": "First campaigns",
  "Primi siti web": "First websites",
  "Oltre 8 milioni di vendite in un anno": "Over €8 million in sales in one year",
  "Da Sales Manager a business intelligence e operatività, poi campagne e contenuti per l'Italia e la sede in Spagna.":
    "From Sales Manager to business intelligence and operations, then campaigns and content for Italy and the Spanish office.",
  "8M€+ in un anno": "€8M+ in one year",
  "IT + ES": "IT + ES",
  "~1 anno": "~1 year",
  "FutureVox · Genova": "FutureVox · Genoa",
  "Campagne che hanno cambiato le leggi": "Campaigns that changed the law",
  "Campagne politiche e petizioni con budget fino a 10.000 € al giorno.":
    "Political campaigns and petitions with budgets of up to €10,000 a day.",
  "500K firme": "500K signatures",
  "10K€ / giorno": "€10K / day",
  "~1,5 anni": "~1.5 years",
  "Fino a 50 account fitness in parallelo": "Up to 50 fitness accounts at once",
  "Campagne per palestre e coaching online, più academy e piattaforme: da WordPress al vibe coding con l'AI.":
    "Campaigns for gyms and online coaching, plus academies and platforms: from WordPress to vibe coding with AI.",
  "50 account": "50 accounts",
  "Vibe coding": "Vibe coding",
  "Nasce l'agenzia, con i primi 20 clienti": "The agency is born, with its first 20 clients",
  "Campagne, social, siti e AI per attività locali: i primi 20 clienti acquisiti nel primo anno, oggi soprattutto fitness e wellness.":
    "Campaigns, social media, websites and AI for local businesses: the first 20 clients won in year one, today mostly fitness and wellness.",
  "Primi 20 clienti": "First 20 clients",
  "Fitness e wellness": "Fitness & wellness",
  "La formazione diventa un progetto": "Training becomes a project",
  "Corsi registrati su AI e marketing e percorsi one-to-one per imprenditori. Nel 2027 la parte premium con le live.":
    "Recorded courses on AI and marketing, and one-to-one programmes for entrepreneurs. The premium tier with live sessions arrives in 2027.",
  "12 corsi": "12 courses",
  "10+ one-to-one": "10+ one-to-one",
  Oggi: "Today",
  "Competenze digitali, AI e persone": "Digital skills, AI and people",
  "Agency, Academy e AI Lab insieme: agenti AI, automazioni e contenuti che ogni mese raggiungono oltre un milione di views.":
    "Agency, Academy and AI Lab together: AI agents, automations and content that reach over a million views every month.",
  "1M+ views al mese": "1M+ views a month",
  "nasce Triskell Agency": "Triskell Agency is founded",

  // Formazione
  "Formazione digitale": "Digital training",
  "Esperienza [nella formazione]": "Experience [in training]",
  "Academy, corsi e coaching online costruiti sul campo, per altri e per i clienti. Oggi tutto confluisce in Triskell Academy.":
    "Academies, courses and online coaching built in the field, for others and for clients. Today it all comes together in Triskell Academy.",
  "1 anno e mezzo": "A year and a half",
  "+8M€ in un anno": "+€8M in one year",
  "Sales Manager, poi la parte operativa: campagne e contenuti social per vendere i corsi.":
    "Sales Manager, then operations: campaigns and social content to sell the courses.",
  "Vendita corsi": "Course sales",
  Academy: "Academy",
  "Oltre alle campagne, abbiamo costruito l'Academy di FutureVox.": "Beyond the campaigns, we built the FutureVox Academy.",
  "Formazione online": "Online training",
  "Academy online": "Online academy",
  "Academy online realizzata su WordPress con MemberPress, con corsi e aree riservate.":
    "Online academy built on WordPress with MemberPress, with courses and members-only areas.",
  WordPress: "WordPress",
  MemberPress: "MemberPress",
  "Cliente · Varese": "Client · Varese",
  "App e coaching online": "App & online coaching",
  "Prima su WordPress con MemberPress, poi ricreata come app in vibe coding con l'AI.":
    "First on WordPress with MemberPress, then rebuilt as an app through vibe coding with AI.",
  App: "App",
  "Coaching online": "Online coaching",
  "Progetto realizzato da noi": "A project we built",
  "L'app ForMe Fitness at Home": "The ForMe Fitness at Home app",
  "Allenamento, posturologia, nutrizione, psicologia, corsa e pre e post parto: il coaching online di ForMe in un'unica app, nata su WordPress con MemberPress e poi ricreata in vibe coding.":
    "Training, posture, nutrition, psychology, running and pre- and post-natal: ForMe's online coaching in a single app, born on WordPress with MemberPress and then rebuilt through vibe coding.",
  "Guarda l'app": "See the app",
  "Guarda la pagina dell'app": "See the app page",
  "Il progetto su cui spingiamo": "The project we're pushing",
  "Tutta l'esperienza nella formazione digitale in un unico percorso per imprenditori, freelance e creator: marketing, AI e vibe coding, con corsi pratici da applicare subito.":
    "All our digital training experience in one programme for entrepreneurs, freelancers and creators: marketing, AI and vibe coding, with practical courses you can apply straight away.",
  "corsi pubblicati": "courses published",
  "lezioni disponibili": "lessons available",
  "corsi gratuiti": "free courses",
  "imprenditori one-to-one": "one-to-one entrepreneurs",
  "Percorsi one-to-one": "One-to-one programmes",
  "Più di 10 imprenditori già seguiti nel loro progetto digitale.": "More than 10 entrepreneurs already coached on their digital project.",
  Attivo: "Active",
  "Corsi registrati": "Recorded courses",
  "Advertising, Claude, ChatGPT e Codex, vibe coding, YouTube, immagini e video con l'AI.":
    "Advertising, Claude, ChatGPT and Codex, vibe coding, YouTube, AI images and video.",
  "Già accessibili": "Available now",
  "Premium con le live": "Premium with live sessions",
  "La parte premium: lezioni live insieme ai corsi registrati.": "The premium tier: live lessons alongside the recorded courses.",
  "Live da gennaio 2027": "Live from January 2027",
  "Apri Triskell Academy": "Open Triskell Academy",
  "Anteprima della home di Triskell Academy": "Preview of the Triskell Academy home page",
  "Anteprima del catalogo corsi di Triskell Academy": "Preview of the Triskell Academy course catalogue",

  // Progetti
  "Triskell Ecosystem": "Triskell Ecosystem",
  "Un ecosistema [di progetti]": "An ecosystem [of projects]",
  "Prima l'agenzia, un anno dopo l'Academy, oggi anche l'AI Lab.": "First the agency, a year later the Academy, and now the AI Lab too.",
  "Campagne, social, siti e AI fatti per te. Oggi soprattutto fitness e wellness.":
    "Campaigns, social media, websites and AI done for you. Today mostly fitness and wellness.",
  "Più di 10 imprenditori già seguiti one-to-one, corsi registrati già accessibili. Nel 2027 la parte premium con le live.":
    "More than 10 entrepreneurs already coached one-to-one, recorded courses available now. The premium tier with live sessions arrives in 2027.",
  "Il progetto madre: marketing, AI, automazioni e formazione.": "The parent project: marketing, AI, automation and training.",
  "Il laboratorio dove sviluppiamo e lanciamo progetti AI interni.": "The lab where we build and launch our own AI projects.",

  // Clienti
  "Campagne e clienti": "Campaigns & clients",
  "Risultati [reali]": "Real [results]",
  "Alcune attività seguite con Triskell, con i loro numeri. Scorri a destra.":
    "Some of the businesses we've worked with at Triskell, with their numbers. Scroll right.",
  "Clienti e risultati": "Clients and results",
  Milano: "Milan",
  "Meta Ads": "Meta Ads",
  "Meta Ads · Lead Ads": "Meta Ads · Lead Ads",
  "Meta Ads · CRM": "Meta Ads · CRM",
  "Meta Ads · Social": "Meta Ads · Social",
  "Meta Ads locali": "Local Meta Ads",
  "Sito · Meta Ads": "Website · Meta Ads",
  "lead al mese, da tre anni": "leads a month, for three years",
  "~10K€": "~€10K",
  "in 2 mesi con meno di 1.500 € di ADV": "in 2 months on under €1,500 of ad spend",
  "~1 su 3": "~1 in 3",
  "contatti che prenotano la prova": "leads book a trial session",
  "contatti e 30 nuovi clienti in 8 mesi": "leads and 30 new clients in 8 months",
  "3 anni": "3 years",
  "di collaborazione, con l'AI che segue i contatti": "working together, with AI following up the leads",
  "10K€": "€10K",
  "nei primi 4 mesi con 1.200 € di ADV": "in the first 4 months on €1,200 of ad spend",
  "contatti in un anno": "leads in one year",
  "nuove iscrizioni a settembre": "new sign-ups in September",
  "Da 0": "From 0",
  "a piattaforma con percorsi in vendita": "to a platform selling programmes",
  Piattaforma: "Platform",
  "richieste di appuntamento al mese": "appointment requests a month",
  "contatti a campagna": "leads per campaign",
  "Molte altre attività che stiamo aggiornando": "Many more businesses we're adding",
  "Il prossimo potrebbe essere il tuo": "The next one could be yours",
  "Prenota una call gratuita →": "Book a free call →",
  "Tutti i casi studio": "All case studies",

  // Contenuti
  "Crescita organica": "Organic growth",
  "Oltre 1 milione [di views]": "Over 1 million [views]",
  "Contenuti che superano le decine di migliaia di visualizzazioni e clienti arrivati dal profilo, senza pubblicità. Lo stesso approccio lo portiamo ai clienti.":
    "Content that reaches tens of thousands of views and brings in clients from the profile, with no ads. We bring the same approach to our clients.",
  "views negli ultimi 28 giorni": "views in the last 28 days",
  "commenti su un post": "comments on one post",
  "Reel e Shorts": "Reels & Shorts",
  "Reel e Shorts più visti": "Most-viewed Reels and Shorts",
  "più visti": "most viewed",
  "Profilo Instagram @triskell_ecosystem": "Instagram profile @triskell_ecosystem",
  "@triskell_ecosystem": "@triskell_ecosystem",
  "@TriskellEcosystem · i video più visti": "@TriskellEcosystem · most-viewed videos",
  "Guardali su YouTube": "Watch them on YouTube",
  "959 commenti": "959 comments",
  "506 like": "506 likes",
  "143 commenti": "143 comments",
  "YouTube Shorts": "YouTube Shorts",
  "Meta MUSE: tutto quello che puoi fare con l'AI di Meta": "Meta MUSE: everything you can do with Meta's AI",
  "Le persone usano Claude per cose assurde adesso": "People are using Claude for crazy things now",
  "9 nuove mod per Claude che cambiano il modo di lavorare": "9 new Claude mods that change the way you work",
  "Le persone usano Claude per cose ancora più assurde": "People are using Claude for even crazier things",
  "Chi usa Claude sul serio ha installato questi 5 connettori": "Serious Claude users have installed these 5 connectors",
  "Un batterio dalla pancia di una raganella contro il tumore": "A bacterium from a tree frog's gut against cancer",
  "Ho chiesto a ChatGPT di vendere la roba che avevo in casa": "I asked ChatGPT to sell the stuff I had at home",
  "Claude ha appena ucciso gli architetti": "Claude just killed architects",
  "Dalla pancia di una rana, un batterio contro il tumore": "From a frog's gut, a bacterium against cancer",
  "Due AI lasciate sole: cosa si dicono?": "Two AIs left alone: what do they say?",
  "Grok ha cancellato tutti gli dèi falsi. Tranne uno": "Grok deleted every false god. Except one",
  "Tesla Roadster: la nuova macchina volante di Elon Musk": "Tesla Roadster: Elon Musk's new flying car",
  "Come far crescere il tuo business con la pubblicità online": "How to grow your business with online advertising",
  "UFO con i tentacoli in Alaska: vero o falso?": "A UFO with tentacles in Alaska: real or fake?",
  "Triskell Ecosystem | Tommy": "Triskell Ecosystem | Tommy",

  // Strumenti
  "Gli strumenti": "The tools",
  "Quello che usa [ogni giorno]": "What he uses [every day]",
  "Solo alcuni degli strumenti con cui lavoriamo: advertising, AI, vibe coding e agenti. Ne proviamo di nuovi ogni settimana.":
    "Just some of the tools we work with: advertising, AI, vibe coding and agents. We try new ones every week.",
  Advertising: "Advertising",
  "AI e assistenti": "AI & assistants",
  "Vibe coding e siti": "Vibe coding & websites",
  "Agenti AI e automazioni": "AI agents & automation",
  "Social e contenuti": "Social & content",
  "E non solo": "And more",
  "Questi sono solo alcuni. Testiamo ogni settimana nuovi strumenti e agenti AI e li raccontiamo sui canali Triskell.":
    "These are just a few. Every week we test new tools and AI agents and share them on Triskell's channels.",

  // Team
  "Il team": "The team",
  "Non è [da solo]": "He's not [alone]",
  "Collaboratori interni e partner esterni, sempre più dentro il team.": "In-house collaborators and external partners, more and more part of the team.",
  "Web Designer & Creative Developer": "Web Designer & Creative Developer",
  LyamFlow: "LyamFlow",
  "Progetta e sviluppa siti ed esperienze digitali su misura.": "Designs and builds custom websites and digital experiences.",
  "Partner storico · Marketer": "Long-time partner · Marketer",
  "Dal 2019": "Since 2019",
  "Con Tomaso ha fondato 10x Marketing Lab. 400+ progetti in 11 paesi, anche per Beast Philanthropy, la fondazione di MrBeast.":
    "Co-founded 10x Marketing Lab with Tomaso. 400+ projects in 11 countries, including for Beast Philanthropy, MrBeast's foundation.",
  "Crescita organica e viralità": "Organic growth & virality",
  "60 canali": "60 channels",
  "Legge dati e trend per far crescere i canali in modo organico. Oltre 100.000 € in 2 anni con la YouTube Automation e un canale a 200.000+ visualizzazioni in 28 giorni.":
    "Reads data and trends to grow channels organically. Over €100,000 in 2 years with YouTube Automation, and a channel that hit 200,000+ views in 28 days.",
  Partner: "Partner",
  "Collabora con il team sui progetti dei clienti.": "Works with the team on client projects.",
  "Altri collaboratori": "More collaborators",
  "in espansione": "on the way",
  "Il team si sta allargando: nuovi collaboratori entrano ogni mese nei progetti dei clienti, dell'Academy e dell'AI Lab.":
    "The team is growing: new collaborators join client, Academy and AI Lab projects every month.",
  "Vuoi collaborare?": "Want to work with us?",

  // Creator
  Partnership: "Partnerships",
  "Creator [di spessore]": "Creators [of substance]",
  "Collaboratori stretti: contenuti, idee e crescita fatti insieme.": "Close collaborators: content, ideas and growth, built together.",
  "Creator partner": "Partner creator",

  // Visione / social
  "La visione": "The vision",
  "«L'AI ti permette di donare al mondo [ogni idea] che prima avresti messo nel cassetto.»": "“AI lets you give the world [every idea] you would once have left in a drawer.”",
  Social: "Social",
  Campagne: "Campaigns",
  Triskell: "Triskell",

  // Mock social, anteprima ecosistema, fascia prenota
  post: "posts",
  follower: "followers",
  seguiti: "following",
  Seguiti: "Following",
  Follower: "Followers",
  "Mi piace": "Likes",
  Segui: "Follow",
  Messaggio: "Message",
  iscritti: "subscribers",
  Iscriviti: "Subscribe",
  corsi: "courses",
  "🚀 METODO TRISKELL: più clienti, meno lavoro": "🚀 TRISKELL METHOD: more clients, less work",
  "🤖 AI • Advertising • Automazioni": "🤖 AI • Advertising • Automation",
  "📈 Facciamo crescere il tuo business": "📈 We grow your business",
  "Apri Triskell Ecosystem in una nuova scheda": "Open Triskell Ecosystem in a new tab",
  "Anteprima del sito Triskell Ecosystem": "Preview of the Triskell Ecosystem website",
  "Esplora il sito Triskell Ecosystem qui dentro": "Explore the Triskell Ecosystem website right here",
  "Esplora l'ecosistema": "Explore the ecosystem",
  " · Agency, Academy e AI Lab": " · Agency, Academy and AI Lab",
  "Apri il sito": "Open the site",
  "Prenota ora": "Book now",
  "Prenota la call gratuita": "Book the free call",
  "Consulenza gratuita": "Free consultation",
  "30 minuti": "30 minutes",
  "Nessun impegno": "No commitment",
  "Posti limitati: seguiamo poche attività per volta, accettiamo solo alcune richieste al mese":
    "Limited spots: we work with a few businesses at a time and only take on a handful of requests each month",

  // Seguici (site.footer.follow)
  Seguici: "Follow us",
  "Resta con [noi]": "Stay with [us]",
  "Video, novità sull'AI e idee per far crescere il tuo business. Scegli dove seguirci.":
    "Videos, AI news and ideas to grow your business. Choose where to follow us.",
  Oltre: "Over",
  "persone ci seguono su tutti i nostri profili": "people follow us across all our profiles",
  "follower su Instagram": "Instagram followers",
  "follower su TikTok": "TikTok followers",
  "iscritti su YouTube": "YouTube subscribers",
  "16,7 mila": "16.7K",
  "2,6 mila": "2.6K",
  "11,2 mila": "11.2K",
  "Il nostro canale YouTube": "Our YouTube channel",
  "Tutorial e novità sull'AI, spiegati semplici.": "AI tutorials and news, explained simply.",
  "Iscriviti al canale": "Subscribe to the channel",
  "1.520 iscritti · 282 video": "1,520 subscribers · 282 videos",
  "Seguici su Instagram": "Follow us on Instagram",
  "Seguici su TikTok": "Follow us on TikTok",
  "mi piace": "likes",
  "98.517 visualizzazioni sul video più visto": "98,517 views on the most-watched video",
  "Corsi pratici su AI e marketing: 12 corsi e 141 lezioni.": "Practical courses on AI and marketing: 12 courses and 141 lessons.",
  "Scopri l'Academy": "Discover the Academy",
  "Anteprima di Triskell Academy: corsi pratici su AI e marketing": "Preview of Triskell Academy: practical courses on AI and marketing",
  "Contattaci direttamente su WhatsApp": "Contact us directly on WhatsApp",
  "Scrivici: ti rispondiamo noi.": "Message us: we'll get back to you.",
  Email: "Email",
  "3 progetti": "3 projects",
  "agenzie e aziende": "agencies and companies",
  "Tomaso Forno · Founder di Triskell Ecosystem": "Tomaso Forno · Founder of Triskell Ecosystem",
};

export const tomasoT = (lang: Lang = "it"): T => (lang === "en" ? (s) => EN[s] ?? s : (s) => s);

/** Chiavi senza traduzione (per controllo in sviluppo). */
export const missingEn = (keys: string[]) => keys.filter((k) => !(k in EN));

export const ctaEn: CtaContent = {
  title: "Ready to grow your business?",
  lines: ["Ready to grow", "your business?"],
  text: "Book a free call with the team now.",
};
