import type { Metadata } from "next";
import { checklistDays } from "@/lib/checklist";

export const metadata: Metadata = {
  title: "Checklist stampabile",
  description: "Checklist Competia — primi 7 giorni di carriera (versione stampabile).",
};

export default function ChecklistPrintPage() {
  return (
    <section className="section" style={{ paddingTop: 64 }}>
      <div className="container" style={{ maxWidth: 720 }}>
        <p className="eyebrow">Competia</p>
        <h1 className="display" style={{ marginTop: 12 }}>
          Checklist — primi 7 giorni
        </h1>
        <p className="lead">Orientamento carriera pratico. Stampa o salva in PDF dal browser.</p>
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
        <p className="site-disclaimer">© Competia · Andrea Ricci — contenuto educativo.</p>
      </div>
    </section>
  );
}
