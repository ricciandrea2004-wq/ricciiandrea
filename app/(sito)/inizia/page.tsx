import type { Metadata } from "next";
import AccessForm from "@/components/AccessForm";
import { PageHero } from "@/components/Marketing";
import { checklistDays } from "@/lib/checklist";

export const metadata: Metadata = {
  title: "Checklist 7 giorni",
  description: "Lead magnet Competia: checklist pratica per i primi sette giorni di orientamento carriera.",
};

export default function IniziaPage() {
  return (
    <>
      <PageHero
        eyebrow="Checklist"
        title="I primi 7 giorni, senza confusione"
        lead="Lascia l’email: ti mandiamo la checklist e un messaggio di conferma. Poi la trovi anche qui sotto, subito."
      >
        <div style={{ maxWidth: 520 }}>
          <AccessForm />
        </div>
      </PageHero>

      <section className="section section--border">
        <div className="container" style={{ maxWidth: 720 }}>
          <h2>Anteprima della checklist</h2>
          <p className="muted">Puoi già leggere i sette giorni. L’email serve per riceverli in posta e i prossimi spunti.</p>
          {checklistDays.map((d) => (
            <div key={d.day} className="checklist-day">
              <p className="checklist-day__day">Giorno {d.day}</p>
              <h3 style={{ margin: "6px 0 8px", fontSize: "var(--text-h4)" }}>{d.title}</h3>
              <ul>
                {d.actions.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </div>
          ))}
          <p className="site-disclaimer">
            Contenuto educativo. Non sostituisce un orientamento personalizzato o una consulenza professionale.
          </p>
        </div>
      </section>
    </>
  );
}
