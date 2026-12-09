import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/Icon";
import { PageHero } from "@/components/Marketing";

export const metadata: Metadata = {
  title: "Contatti",
  description: "Scrivi ad Andrea Ricci / Competia per una domanda su carriera, guide o collaborazioni.",
};

const CONTACT_EMAIL = "ciao@competia.work";

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contatti"
        title="Scrivimi."
        lead="Domande sulle guide, feedback sul percorso o una collaborazione: rispondo di persona, di solito entro un giorno lavorativo."
      />
      <section className="section section--border">
        <div className="container grid-2">
          <div className="card reveal">
            <span className="feature__icon">
              <Icon name="mail" />
            </span>
            <h2 style={{ fontSize: "var(--text-h4)", marginTop: 12 }}>Email</h2>
            <p className="muted" style={{ marginTop: 6 }}>
              Due righe bastano: chi sei e cosa ti blocca adesso.
            </p>
            <p style={{ marginTop: 16, fontWeight: 500, userSelect: "all" }}>{CONTACT_EMAIL}</p>
            <a href={`mailto:${CONTACT_EMAIL}`} className="btn btn-secondary" style={{ marginTop: 16 }}>
              Scrivi un&apos;email
            </a>
          </div>
          <div className="card reveal">
            <span className="feature__icon">
              <Icon name="calendar" />
            </span>
            <h2 style={{ fontSize: "var(--text-h4)", marginTop: 12 }}>Checklist</h2>
            <p className="muted" style={{ marginTop: 6 }}>
              Se vuoi partire subito senza aspettare una risposta, scarica la checklist dei primi 7 giorni.
            </p>
            <Link href="/inizia" className="btn btn-primary" style={{ marginTop: 16 }}>
              Scarica la checklist
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
