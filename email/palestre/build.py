"""Sequenza email Brevo per i contatti della landing palestre (lista #8 "Lista Contatti Optin Palestre").

Genera 4 file HTML (stile nero/verde della landing) da incollare in Brevo, editor "Incolla il codice":
  1-benvenuto.html  subito dopo l'iscrizione
  2-il-conto.html   dopo 2 giorni
  3-casi-reali.html dopo 4 giorni
  4-la-call.html    dopo 7 giorni
Uso: python3 email/palestre/build.py  (scrive gli HTML accanto a questo file)
Dati dei casi: copione della VSL (portfolio verificato). Variabili Brevo: {{ contact.FIRSTNAME }}, {{ contact.PALESTRA }}, {{ unsubscribe }}.
"""
from pathlib import Path
from urllib.parse import quote

SITE = "https://www.triskellagency.com"
IMG = f"{SITE}/fitness/email"
GREEN = "#a6ff00"
BG = "#030503"
CARD = "#0b130a"
TEXT = "#e9f0e4"
MUTED = "#9aa894"
FONT = "Arial, Helvetica, sans-serif"
NAME = '{{ contact.FIRSTNAME | default : "" }}'
GYM = "{{ contact.PALESTRA | default : 'il tuo centro' }}"
WA_TEXT = "Ciao Triskell! Ho ricevuto la vostra email e vorrei fissare la call gratuita di 30 minuti. Sono libero:"
WA = f"https://wa.me/393484301500?text={quote(WA_TEXT)}"


def utm(path: str, step: str) -> str:
    sep = "&" if "?" in path else "?"
    return f"{SITE}{path}{sep}utm_source=brevo&utm_medium=email&utm_campaign=palestre_benvenuto&utm_content={step}"


def p(html: str) -> str:
    return f'<p style="margin:0 0 18px;font:16px/1.6 {FONT};color:{TEXT};">{html}</p>'


def h(text: str) -> str:
    return f'<h1 style="margin:0 0 20px;font:800 italic 28px/1.15 {FONT};color:#ffffff;text-transform:uppercase;letter-spacing:-0.5px;">{text}</h1>'


def btn(label: str, href: str) -> str:
    return (
        f'<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:8px 0 26px;"><tr>'
        f'<td bgcolor="{GREEN}" style="border-radius:12px;">'
        f'<a href="{href}" target="_blank" style="display:inline-block;padding:16px 26px;font:800 italic 16px/1 {FONT};'
        f'color:#000000;text-decoration:none;text-transform:uppercase;border-radius:12px;">{label}</a>'
        f"</td></tr></table>"
    )


def link(label: str, href: str) -> str:
    return f'<a href="{href}" target="_blank" style="color:{GREEN};font-weight:bold;text-decoration:underline;">{label}</a>'


def steps(items: list[str]) -> str:
    rows = "".join(
        f'<tr><td valign="top" style="padding:0 14px 14px 0;"><div style="width:30px;height:30px;border-radius:15px;background:{GREEN};'
        f'color:#000;font:800 15px/30px {FONT};text-align:center;">{i}</div></td>'
        f'<td valign="top" style="padding:4px 0 14px;font:16px/1.5 {FONT};color:{TEXT};">{t}</td></tr>'
        for i, t in enumerate(items, 1)
    )
    return f'<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 12px;">{rows}</table>'


def bullets(items: list[str]) -> str:
    rows = "".join(
        f'<tr><td valign="top" style="padding:0 12px 10px 0;font:800 16px/1.5 {FONT};color:{GREEN};">&#10003;</td>'
        f'<td valign="top" style="padding:0 0 10px;font:16px/1.5 {FONT};color:{TEXT};">{t}</td></tr>'
        for t in items
    )
    return f'<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 16px;">{rows}</table>'


def case(title: str, place: str, text: str) -> str:
    return (
        f'<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 14px;">'
        f'<tr><td style="background:{CARD};border:1px solid #23361a;border-left:4px solid {GREEN};border-radius:12px;padding:18px 20px;">'
        f'<div style="font:800 italic 17px/1.2 {FONT};color:#ffffff;text-transform:uppercase;">{title}'
        f' <span style="color:{GREEN};font-style:normal;font-weight:bold;font-size:13px;letter-spacing:1px;">&middot; {place}</span></div>'
        f'<div style="margin-top:8px;font:15px/1.55 {FONT};color:{TEXT};">{text}</div>'
        f"</td></tr></table>"
    )


def bignum(num: str, label: str) -> str:
    return (
        f'<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:6px 0 24px;">'
        f'<tr><td align="center" style="background:{CARD};border:1px solid #2c4a12;border-radius:16px;padding:26px 16px;">'
        f'<div style="font:900 italic 46px/1 {FONT};color:{GREEN};letter-spacing:-1px;">{num}</div>'
        f'<div style="margin-top:10px;font:bold 14px/1.4 {FONT};color:{MUTED};text-transform:uppercase;letter-spacing:1.5px;">{label}</div>'
        f"</td></tr></table>"
    )


def video(step: str) -> str:
    return (
        f'<a href="{utm("/palestre/video", step)}" target="_blank" style="display:block;margin:4px 0 22px;">'
        f'<img src="{IMG}/video.jpg" width="536" alt="Guarda il video: come trovare nuovi iscritti per la tua palestra (3:47)" '
        f'style="display:block;width:100%;max-width:536px;height:auto;border:0;border-radius:14px;"></a>'
    )


def sign(ps: str = "") -> str:
    out = p("A presto,<br><strong style=\"color:#ffffff;\">Tommy</strong><br><span style=\"color:%s;\">Triskell Agency &middot; Fitness</span>" % MUTED)
    if ps:
        out += f'<p style="margin:22px 0 0;padding-top:18px;border-top:1px solid #1d2b17;font:15px/1.6 {FONT};color:{MUTED};"><strong style="color:{TEXT};">P.S.</strong> {ps}</p>'
    return out


def page(title: str, preheader: str, body: str) -> str:
    return f"""<!DOCTYPE html>
<html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="dark"><meta name="supported-color-schemes" content="dark"><title>{title}</title></head>
<body style="margin:0;padding:0;background:{BG};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:{BG};">{preheader}&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="{BG}" style="background:{BG};">
<tr><td align="center" style="padding:28px 12px;">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;">
<tr><td align="center" style="padding:0 0 18px;">
<a href="{SITE}/palestre" target="_blank"><img src="{IMG}/logo.png" width="120" height="120" alt="Triskell Agency Fitness" style="display:block;border:0;width:120px;height:120px;"></a>
</td></tr>
<tr><td style="background:#070c06;border:1px solid #1d2f12;border-radius:20px;padding:34px 32px 30px;">
{body}
</td></tr>
<tr><td align="center" style="padding:22px 16px 8px;font:12px/1.6 {FONT};color:#6f7c6a;">
Ricevi questa email perch&eacute; hai chiesto il video per la tua palestra su triskellagency.com.<br>
Triskell Agency &middot; un ramo di Triskell Ecosystem &middot; Genova<br>
<a href="{{{{ unsubscribe }}}}" style="color:#9aa894;text-decoration:underline;">Non voglio pi&ugrave; ricevere queste email</a>
</td></tr>
</table>
</td></tr></table>
</body></html>
"""


EMAILS = {
    "1-benvenuto": dict(
        subject=f"{NAME}, ecco il tuo video (meno di 4 minuti)",
        preheader="Perché tanti centri restano fermi, e come cambiare le cose senza promo continue.",
        body=h(f"Ciao {NAME}, ecco il video")
        + p("Grazie per averci lasciato i tuoi dati. Sono Tommy di Triskell Agency: lavoriamo con palestre, centri fitness e centri wellness.")
        + p("Come promesso, ecco il video. In meno di 4 minuti ti spiego perché tanti centri come il tuo restano fermi, quanto costa ogni mese che passa e come cambiare le cose <strong style=\"color:#ffffff;\">senza sconti e senza promo continue</strong>.")
        + video("e1-img")
        + btn("Guarda il video", utm("/palestre/video", "e1-btn"))
        + f'<h2 style="margin:6px 0 16px;font:800 italic 19px/1.2 {FONT};color:{GREEN};text-transform:uppercase;">Cosa succede adesso</h2>'
        + steps([
            "Guardi il video (3:47).",
            "Entro 24 ore ti chiamiamo al numero che ci hai lasciato per fissare la <strong style=\"color:#ffffff;\">call gratuita di 30 minuti</strong>.",
            f"Se vuoi fare prima, scegli tu l'orario: {link('scrivici su WhatsApp', WA)}.",
        ])
        + p(f"Vuoi arrivare alla call già preparato? {link('Rispondi a 12 domande veloci', utm('/palestre/questionario', 'e1-quiz'))}: ci bastano 2 minuti per capire la tua situazione.")
        + sign("Se hai una domanda, rispondi pure a questa email: la leggo io."),
    ),
    "2-il-conto": dict(
        subject="Il conto che pochi titolari di palestra fanno",
        preheader="10 iscritti in meno al mese valgono 72.000 € all'anno.",
        body=h("Il conto che pochi titolari fanno")
        + p(f"Ciao {NAME},")
        + p("oggi ti propongo un conto semplice, lo stesso che faccio nel video.")
        + p("Mettiamo che ogni mese entrino dalla tua porta <strong style=\"color:#ffffff;\">10 iscritti in meno</strong> di quelli che potresti avere. Se un iscritto vale 50 € al mese e resta un anno, sono 6.000 € che non entrano. Ogni mese.")
        + bignum("72.000 €", "che non entrano in un anno")
        + p("E non sono solo soldi. È la sala mezza vuota alle sei di un martedì. Sono gli istruttori pagati per ore con poche persone. Sei tu che resti in palestra la sera a rispondere ai messaggi, invece di stare con la tua famiglia.")
        + p("Di solito il problema non è la palestra: funziona. Manca un sistema che:")
        + bullets([
            "porti contatti nuovi tutti i mesi, non solo a gennaio e settembre;",
            "attiri chi cerca la palestra giusta, non solo il prezzo più basso;",
            "risponda subito, anche quando i messaggi arrivano alle nove di sera, mentre sei in sala.",
        ])
        + p("È quello che costruiamo con i centri che seguiamo. Nella call gratuita di 30 minuti facciamo questo conto con i tuoi numeri veri.")
        + btn("Scegli l'orario su WhatsApp", WA)
        + sign(f"Non hai ancora visto il video? {link('Eccolo qui', utm('/palestre/video', 'e2-ps'))}, dura meno di 4 minuti."),
    ),
    "3-casi-reali": dict(
        subject="Da 2.000 a 10.000 € al mese: 4 centri come il tuo",
        preheader="Lecco, Varese, Monza, Avellino. Grandi centri e piccoli studi, stesso sistema.",
        body=h("4 centri come il tuo")
        + p(f"Ciao {NAME},")
        + p("non devi credermi sulla parola. Ecco quattro centri che seguiamo:")
        + case("Urban Fitness", "Lecco", "Partiva quasi da zero online. Oggi riceve <strong style=\"color:#ffffff;\">30–60 contatti al mese</strong>, circa uno su tre prenota la prova, e le vendite ricorrenti sono passate <strong style=\"color:#ffffff;\">da 2.000 a 10.000 € al mese</strong>.")
        + case("Forme Fitness", "Varese", "Con circa 500 € al mese di pubblicità genera <strong style=\"color:#ffffff;\">tra 5.000 e 25.000 € al mese</strong> dalle campagne. Davide, il titolare: <em>“Se devo consigliare, lo consiglio assolutamente.”</em>")
        + case("Vip Fit", "Monza", "In media <strong style=\"color:#ffffff;\">70–90 contatti qualificati al mese</strong>.")
        + case("Mela Med &amp; Fitness", "Avellino", "Stava attraversando un momento difficile. Oggi, con 200–250 € al mese di pubblicità, porta <strong style=\"color:#ffffff;\">1.000–1.500 € al mese</strong> di vendite da nuovi clienti.")
        + p("Grandi centri e piccoli studi, Nord e Sud. Il sistema è lo stesso.")
        + p(f"Vuoi capire se può funzionare anche per {GYM}? Prenota la call gratuita di 30 minuti: guardiamo insieme la tua zona e i tuoi numeri.")
        + btn("Prenota la call gratuita", WA)
        + sign(),
    ),
    "4-la-call": dict(
        subject=f"{NAME}, cosa succede nella call di 30 minuti",
        preheader="Guardiamo i tuoi numeri e ti diciamo con sincerità cosa si può fare nei prossimi 90 giorni.",
        body=h("Cosa succede nella call")
        + p(f"Ciao {NAME},")
        + p("questa è l'ultima email di questa serie, quindi vado dritto al punto. Nella call gratuita di 30 minuti:")
        + steps([
            "guardiamo insieme la tua palestra, la tua zona e i tuoi numeri;",
            "ti diciamo con sincerità cosa si può fare nei <strong style=\"color:#ffffff;\">prossimi 90 giorni</strong>;",
            "se pensiamo di non poterti aiutare, te lo diciamo.",
        ])
        + p("Nessun impegno e nessuna promo da accettare al volo.")
        + p("Le persone della tua zona che vogliono rimettersi in forma ci sono già. <strong style=\"color:#ffffff;\">Facciamo in modo che trovino te.</strong>")
        + btn("Scegli l'orario su WhatsApp", WA)
        + p(f"Preferisci che ti chiamiamo noi? {link('Compila il questionario', utm('/palestre/questionario', 'e4-quiz'))} (2 minuti) e ti richiamiamo entro 24 ore.")
        + sign("Se adesso non è il momento giusto, nessun problema: rispondi “più avanti” e ti ricontatto quando vuoi tu."),
    ),
}

if __name__ == "__main__":
    here = Path(__file__).parent
    lines = ["# Oggetti e anteprime (da copiare in Brevo)", ""]
    for slug, e in EMAILS.items():
        (here / f"{slug}.html").write_text(page(e["subject"], e["preheader"], e["body"]), encoding="utf-8")
        lines += [f"## {slug}", f"Oggetto: {e['subject']}", f"Anteprima: {e['preheader']}", ""]
    (here / "oggetti.md").write_text("\n".join(lines), encoding="utf-8")
    print("ok", ", ".join(EMAILS))
