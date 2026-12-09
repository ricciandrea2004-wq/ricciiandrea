import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, Feature, PageHero, SectionHead } from "@/components/Marketing";

export const metadata: Metadata = {
  title: "Chi siamo · Andrea Ricci",
  description:
    "Andrea Ricci e Competia: personal branding e orientamento pratico per chi inizia la carriera, con finanza ed economia di base.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Chi siamo"
        title="Andrea Ricci. Competia è il progetto con cui aiuto chi deve partire."
        lead="Personal branding chiaro: una voce, un metodo, tre pilastri — carriera, soldi, contesto. Niente guru, niente scorciatoie."
      />

      <section className="section section--border">
        <div className="container andrea-panel">
          <div className="andrea-portrait reveal">
            <div>
              <p className="andrea-portrait__name">Andrea Ricci</p>
              <p className="andrea-portrait__role">Fondatore · Competia</p>
            </div>
          </div>
          <div className="stack reveal">
            <h2>Perché esisto in questo spazio</h2>
            <p className="lead">
              Troppe persone intelligenti restano ferme perché non sanno quale sia il prossimo passo utile. Competia
              nasce per ridurre quel vuoto: guide brevi, un percorso guidato e una checklist che puoi fare in una
              settimana.
            </p>
            <p className="muted">
              Non offro consulenza personalizzata né collocamento. Offro chiarezza, struttura e risorse pubbliche
              selezionate — e un volto (il mio) a cui scrivere se serve un confronto umano.
            </p>
            <div className="hero__actions" style={{ marginTop: 8 }}>
              <Link href="/inizia" className="btn btn-primary">
                Checklist 7 giorni
              </Link>
              <Link href="/contatti" className="btn btn-secondary">
                Scrivimi
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--subtle">
        <div className="container">
          <SectionHead title="Come lavoro" />
          <div className="grid-3">
            <Feature icon="target" title="Passi, non teoria">
              Ogni guida finisce in azioni numerate. Se non si può fare questa settimana, non sta in Competia.
            </Feature>
            <Feature icon="source" title="Fonti primarie">
              Per economia e finanza rimando a ISTAT, Banca d’Italia, Consob e portali pubblici — non a rumor.
            </Feature>
            <Feature icon="users" title="Brand umano">
              Competia porta il mio nome e la mia responsabilità editoriale. Preferisco una voce chiara a un brand
              anonimo.
            </Feature>
          </div>
        </div>
      </section>

      <CtaBand
        title="Se stai iniziando, iniziamo da qui."
        text="Scarica la checklist o esplora le guide. Poi, se vuoi, scrivimi."
      />
    </>
  );
}
