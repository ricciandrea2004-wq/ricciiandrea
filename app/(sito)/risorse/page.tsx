import type { Metadata } from "next";
import { CtaBand, PageHero, SectionHead } from "@/components/Marketing";
import { resources } from "@/lib/resources";

export const metadata: Metadata = {
  title: "Risorse",
  description: "Link curati italiani per lavoro, formazione, finanza ed economia — selezionati da Competia.",
};

const hubLabel = {
  carriera: "Carriera",
  finanza: "Finanza",
  economia: "Economia",
  formazione: "Formazione",
} as const;

export default function RisorsePage() {
  return (
    <>
      <PageHero
        eyebrow="Risorse"
        title="Strumenti pubblici, senza rumore."
        lead="Una selezione corta di siti istituzionali e portali utili. Preferiamo fonti primarie alle liste infinite."
      />
      <section className="section section--border">
        <div className="container">
          <SectionHead title="Elenco curato" lead="Apri, verifica, usa. Nessuna affiliazione." />
          <div className="resource-list">
            {resources.map((r) => (
              <a key={r.href} href={r.href} className="resource-item reveal" target="_blank" rel="noopener noreferrer">
                <strong>
                  {r.title} · {hubLabel[r.hub]}
                </strong>
                <span>{r.description}</span>
              </a>
            ))}
          </div>
          <p className="site-disclaimer">
            I link esterni possono cambiare. Competia non è responsabile dei contenuti di terzi.
          </p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
