import type { Metadata } from "next";
import { CtaBand, PageHero, SectionHead } from "@/components/Marketing";
import { careerPaths } from "@/lib/career-paths";

export const metadata: Metadata = {
  title: "Percorsi professionali",
  description: "Dipendente, freelance o imprenditore: pro e contro per orientarti senza dogmi.",
};

export default function PercorsiPage() {
  return (
    <>
      <PageHero
        eyebrow="Percorsi"
        title="Tre modi di lavorare, a confronto."
        lead="Non esiste la scelta giusta in assoluto: esiste quella coerente con rischio, autonomia e fase di vita."
      />
      <section className="section section--border">
        <div className="container">
          <SectionHead title="Dipendente, freelance, impresa" />
          <div className="hub-grid">
            {careerPaths.map((p) => (
              <article key={p.slug} className="guide-card reveal">
                <h3 style={{ marginTop: 0 }}>{p.title}</h3>
                <p className="lead">{p.lead}</p>
                <p style={{ fontWeight: 600, marginTop: 16 }}>Punti di forza</p>
                <ul>
                  {p.pros.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p style={{ fontWeight: 600, marginTop: 16 }}>Attenzioni</p>
                <ul>
                  {p.cons.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CtaBand title="Ancora indeciso sul percorso?" text="Inizia dalla checklist dei 7 giorni: chiarisci l’ipotesi prima di impegnarti." />
    </>
  );
}
