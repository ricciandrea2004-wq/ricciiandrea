import type { Metadata } from "next";
import { PageHero, SectionHead } from "@/components/Marketing";
import PathWizard from "@/components/PathWizard";

export const metadata: Metadata = {
  title: "Da dove inizio",
  description: "Scegli il punto di partenza: carriera, finanza o economia. Competia ti indirizza alle guide giuste.",
};

export default function PercorsoPage() {
  return (
    <>
      <PageHero
        eyebrow="Percorso"
        title="Da dove vuoi partire?"
        lead="Tre porte, stesso metodo: passi concreti, senza jargon. Scegli ciò che ti blocca di più oggi."
      />
      <section className="section section--border">
        <div className="container">
          <SectionHead title="Scegli una direzione" lead="Poi ti mostriamo le guide e la checklist." />
          <PathWizard />
        </div>
      </section>
    </>
  );
}
