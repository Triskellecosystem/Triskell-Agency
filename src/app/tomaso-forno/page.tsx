import type { Metadata } from "next";
import { TomasoProfile } from "@/components/sections/TomasoProfile";

export const metadata: Metadata = {
  title: "Tomaso Forno · Founder",
  description:
    "Chi è Tomaso Forno, founder di Triskell Ecosystem: laureato in chimica, da 10x Marketing Lab a Digital Coach (oltre 8 milioni di vendite in un anno), FutureVox e Social Fit, fino a Triskell Agency, Triskell Academy e AI Lab.",
  alternates: { canonical: "/tomaso-forno", languages: { it: "/tomaso-forno", en: "/tomaso-forno/en" } },
};

export default function TomasoPage() {
  return <TomasoProfile lang="it" />;
}
