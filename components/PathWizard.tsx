"use client";

import Link from "next/link";
import { useState } from "react";

const OPTIONS = [
  {
    id: "lavoro",
    title: "Devo entrare nel mondo del lavoro",
    text: "Direzione, CV, colloqui e rete: parti dalle guide carriera.",
    href: "/guide?hub=carriera",
    cta: "Vai alle guide carriera",
  },
  {
    id: "soldi",
    title: "Voglio capire meglio i soldi",
    text: "Bilancio, fondo emergenza e basi prima di investire.",
    href: "/guide?hub=finanza",
    cta: "Vai alle guide finanza",
  },
  {
    id: "contesto",
    title: "Voglio capire il contesto economico",
    text: "PIL, inflazione e potere d’acquisto senza jargon.",
    href: "/guide?hub=economia",
    cta: "Vai alle guide economia",
  },
] as const;

export default function PathWizard() {
  const [active, setActive] = useState<(typeof OPTIONS)[number]["id"] | null>(null);
  const selected = OPTIONS.find((o) => o.id === active);

  return (
    <div>
      <div className="path-picker" role="list">
        {OPTIONS.map((o) => (
          <button
            key={o.id}
            type="button"
            className="path-picker__btn"
            data-active={active === o.id}
            onClick={() => setActive(o.id)}
          >
            <strong>{o.title}</strong>
            <span>{o.text}</span>
          </button>
        ))}
      </div>
      {selected && (
        <div className="card" style={{ marginTop: 24 }}>
          <p className="lead" style={{ margin: 0 }}>
            {selected.text}
          </p>
          <div className="hero__actions" style={{ marginTop: 20 }}>
            <Link href={selected.href} className="btn btn-primary">
              {selected.cta}
            </Link>
            <Link href="/inizia" className="btn btn-secondary">
              Oppure scarica la checklist
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
