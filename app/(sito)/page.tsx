import Link from "next/link";
import AccessForm from "@/components/AccessForm";
import GuideCard from "@/components/GuideCard";
import { CtaBand, SectionHead } from "@/components/Marketing";
import { guidesByCategory } from "@/lib/guides";

const hubs = [
  {
    cat: "carriera" as const,
    title: "Carriera",
    text: "Scegliere una direzione, CV, colloquio, networking e cambio settore.",
  },
  {
    cat: "finanza" as const,
    title: "Finanza",
    text: "Fondo emergenza, bilancio mensile e le domande giuste prima di investire.",
  },
  {
    cat: "economia" as const,
    title: "Economia",
    text: "Leggere PIL, inflazione e tassi senza sentirti fuori posto.",
  },
];

export default function HomePage() {
  const featured = guidesByCategory("carriera").slice(0, 3);

  return (
    <>
      <section className="career-hero">
        <div className="container">
          <div className="ds-stagger">
            <p className="career-hero__brand" style={{ "--i": 0 } as React.CSSProperties}>
              Competia
            </p>
            <h1 className="career-hero__title" style={{ "--i": 1 } as React.CSSProperties}>
              Non sai da dove iniziare la carriera?
            </h1>
            <p className="career-hero__lead" style={{ "--i": 2 } as React.CSSProperties}>
              Una mappa concreta su lavoro, soldi e contesto economico — passi chiari, tono diretto, zero promesse
              miracolose. Firmato Andrea Ricci.
            </p>
            <div className="career-hero__actions" style={{ "--i": 3 } as React.CSSProperties}>
              <Link href="/inizia" className="btn btn-primary btn-lg">
                Checklist 7 giorni gratis
              </Link>
              <Link href="/percorso" className="btn btn-secondary btn-lg">
                Dimmi da dove parto
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead
            title="Tre pilastri, un solo posto."
            lead="Competia riunisce orientamento di carriera, finanza personale ed economia di base — perché partire senza una mappa costa tempo e soldi."
          />
          <div className="hub-grid">
            {hubs.map((h) => (
              <Link key={h.cat} href={`/guide?hub=${h.cat}`} className={`hub-card hub-card--${h.cat} reveal`}>
                <span className="hub-card__label">{h.title}</span>
                <h3>{h.title}</h3>
                <p>{h.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--subtle">
        <div className="container">
          <SectionHead
            title="Parti da qui."
            lead="Tre guide carriera da leggere in pochi minuti e applicare subito."
          />
          <div className="guide-grid">
            {featured.map((g) => (
              <GuideCard key={g.slug} guide={g} />
            ))}
          </div>
          <p style={{ marginTop: 28 }}>
            <Link href="/guide" className="btn btn-secondary">
              Tutte le guide
            </Link>
          </p>
        </div>
      </section>

      <section className="section section--border">
        <div className="container andrea-panel">
          <div className="andrea-portrait reveal">
            <div>
              <p className="andrea-portrait__name">Andrea Ricci</p>
              <p className="andrea-portrait__role">Fondatore di Competia</p>
            </div>
          </div>
          <div className="reveal">
            <p className="eyebrow">Personal brand</p>
            <h2 style={{ marginTop: 12 }}>Costruisco Competia per chi si sente bloccato al via.</h2>
            <p className="lead" style={{ marginTop: 16 }}>
              Troppe risorse parlano a chi è già dentro. Io voglio dare a studenti, neolaureati e chi cambia strada una
              sequenza pratica: cosa fare questa settimana, non un altro pezzo di teoria.
            </p>
            <div className="hero__actions" style={{ marginTop: 24 }}>
              <Link href="/chi-siamo" className="btn btn-primary">
                Conosci Andrea
              </Link>
              <Link href="/contatti" className="btn btn-secondary">
                Scrivimi
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: 640 }}>
          <SectionHead
            title="La checklist dei primi 7 giorni."
            lead="Lascia l’email: ti mandiamo la checklist e i prossimi passi. Niente spam, solo orientamento."
          />
          <AccessForm />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
