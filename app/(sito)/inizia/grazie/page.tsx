import type { Metadata } from "next";
import Link from "next/link";
import { checklistDays } from "@/lib/checklist";

export const metadata: Metadata = {
  title: "Checklist inviata",
  description: "Grazie: ecco la checklist Competia dei primi 7 giorni di carriera.",
  robots: { index: false, follow: false },
};

export default function GraziePage() {
  return (
    <section className="section" style={{ paddingTop: 96 }}>
      <div className="container ds-stagger" style={{ maxWidth: 720, textAlign: "center" }}>
        <p className="eyebrow" style={{ "--i": 0 } as React.CSSProperties}>
          Fatto
        </p>
        <h1 className="display" style={{ "--i": 1 } as React.CSSProperties}>
          Grazie — ecco la tua checklist
        </h1>
        <p className="lead" style={{ "--i": 2, marginInline: "auto" } as React.CSSProperties}>
          Ti abbiamo inviato una conferma via email. Intanto puoi salvare o stampare questa pagina.
        </p>
        <div className="hero__actions" style={{ "--i": 3, justifyContent: "center", marginTop: 24 } as React.CSSProperties}>
          <Link href="/guide?hub=carriera" className="btn btn-primary btn-lg">
            Vai alle guide carriera
          </Link>
          <Link href="/percorso" className="btn btn-secondary btn-lg">
            Scegli un percorso
          </Link>
        </div>
      </div>

      <div className="container" style={{ maxWidth: 720, marginTop: 48, textAlign: "left" }}>
        {checklistDays.map((d) => (
          <div key={d.day} className="checklist-day">
            <p className="checklist-day__day">Giorno {d.day}</p>
            <h2 style={{ margin: "6px 0 8px", fontSize: "var(--text-h4)" }}>{d.title}</h2>
            <ul>
              {d.actions.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
        ))}
        <p style={{ marginTop: 32 }}>
          <Link href="/checklist" className="btn btn-secondary">
            Versione stampabile
          </Link>
        </p>
      </div>
    </section>
  );
}
