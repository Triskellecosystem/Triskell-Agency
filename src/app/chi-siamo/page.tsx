import type { Metadata } from "next";
import { ContactLinks } from "@/components/sections/ContactLinks";
import { CtaBand } from "@/components/sections/CtaBand";
import { PersonScroll } from "@/components/sections/PersonScroll";
import { StepRail } from "@/components/sections/StepRail";
import { TeamIntro } from "@/components/sections/TeamIntro";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/motion/Reveal";
import Link from "next/link";
import { site } from "@/content/site";
import { SectionBg } from "@/components/ui/SectionBg";

export const metadata: Metadata = {
  title: "Chi siamo",
  description: "Il team di Triskell Agency, agenzia di marketing e AI: Tomaso, founder (marketing e AI), Gregorio, crescita organica e viralità, e William, web designer e creative developer.",
  alternates: { canonical: "/chi-siamo" },
};

export default function AboutPage() {
  const { about } = site;
  const m = about.method;
  return (
    <>
      <TeamIntro />
      {about.people.map((p, i) => (
        <PersonScroll key={p.id} person={p} index={i} />
      ))}
      <div className="container-x py-6 text-center">
        <Link href="/tomaso-forno" className="inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-gold-300/[0.06] px-5 py-2.5 text-small font-semibold text-gold-300 transition-colors hover:bg-gold-300/[0.12]">
          Leggi la storia completa di Tomaso →
        </Link>
      </div>
      <Section id="come-lavoriamo" labelledBy="metodo-title">
        <SectionBg kind="c-chip" />
        <SectionHeading id="metodo-title" overline={m.overline} title={m.title} line={m.line} align="center" />
        <Reveal y={16} blur={0} className="mt-12">
          <StepRail steps={m.steps.map((s) => ({ icon: s.icon, title: s.title, get: s.text }))} />
        </Reveal>
      </Section>
      <CtaBand content={site.cta.generic} />
      <ContactLinks />
    </>
  );
}
