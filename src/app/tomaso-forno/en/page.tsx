import type { Metadata } from "next";
import { TomasoProfile } from "@/components/sections/TomasoProfile";

export const metadata: Metadata = {
  title: "Tomaso Forno · Founder",
  description:
    "Who is Tomaso Forno, founder of Triskell Ecosystem: a chemistry graduate, from 10x Marketing Lab to Digital Coach (over €8 million in sales in one year), FutureVox and Social Fit, up to Triskell Agency, Triskell Academy and the AI Lab.",
  alternates: { canonical: "/tomaso-forno/en", languages: { it: "/tomaso-forno", en: "/tomaso-forno/en" } },
  openGraph: { locale: "en_GB" },
};

export default function TomasoPageEn() {
  return <TomasoProfile lang="en" />;
}
