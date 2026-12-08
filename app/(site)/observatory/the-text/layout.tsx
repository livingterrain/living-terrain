import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notoSerifGreek, notoSerifHebrew } from "@/app/fonts/load";
import { SanctuaryInstrumentShell } from "@/components/sanctuary";

export const metadata: Metadata = {
  title: "The Text",
  description:
    "What lies beneath the words we inherit? An ongoing investigation into original languages, the range of meaning within words, historical context, and interpretation.",
};

export default function TheTextLayout({ children }: { children: ReactNode }) {
  return (
    <div
      className={`obs-text-root ${notoSerifHebrew.variable} ${notoSerifGreek.variable}`}
    >
      <SanctuaryInstrumentShell room="observatory-the-text">
        {children}
      </SanctuaryInstrumentShell>
    </div>
  );
}
