import type { IconName } from "@/components/Icon";

export type NavLink = { href: string; label: string; description?: string; icon?: IconName };

export const hubLinks: NavLink[] = [
  { href: "/guide?hub=carriera", label: "Carriera", description: "Direzione, CV, colloqui, rete", icon: "target" },
  { href: "/guide?hub=finanza", label: "Finanza", description: "Soldi, bilancio, basi di investimento", icon: "layers" },
  { href: "/guide?hub=economia", label: "Economia", description: "PIL, inflazione, contesto", icon: "signal" },
];

export const headerLinks: NavLink[] = [
  { href: "/percorso", label: "Percorso" },
  { href: "/guide", label: "Guide" },
  { href: "/risorse", label: "Risorse" },
  { href: "/percorsi", label: "Percorsi" },
  { href: "/chi-siamo", label: "Andrea" },
];

export const footerGroups: { title: string; links: NavLink[] }[] = [
  {
    title: "Orientamento",
    links: [
      { href: "/percorso", label: "Da dove inizio" },
      { href: "/guide", label: "Tutte le guide" },
      { href: "/risorse", label: "Risorse" },
      { href: "/percorsi", label: "Dipendente, freelance, impresa" },
    ],
  },
  {
    title: "Competia",
    links: [
      { href: "/chi-siamo", label: "Chi siamo · Andrea Ricci" },
      { href: "/contatti", label: "Contatti" },
      { href: "/inizia", label: "Checklist 7 giorni" },
    ],
  },
  {
    title: "Legale",
    links: [
      { href: "/legale/privacy", label: "Privacy" },
      { href: "/legale/cookie", label: "Cookie" },
      { href: "/legale/termini", label: "Termini di servizio" },
    ],
  },
];

/** Legacy workspace nav — kept for /app routes, not used on public marketing. */
export const workspaceLinks: (NavLink & { icon: IconName })[] = [
  { href: "/app/segnali", label: "Segnali", icon: "signal" },
  { href: "/app/fonti", label: "Fonti", icon: "source" },
  { href: "/app/competitor", label: "Competitor", icon: "target" },
  { href: "/app/briefing", label: "Briefing", icon: "doc" },
];

/** @deprecated B2B product nav — redirects handle old URLs */
export const productLinks: NavLink[] = hubLinks;
