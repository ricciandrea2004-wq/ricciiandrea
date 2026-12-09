export type Resource = {
  title: string;
  description: string;
  href: string;
  hub: "carriera" | "finanza" | "economia" | "formazione";
};

export const resources: Resource[] = [
  {
    title: "ANPAL — servizi per il lavoro",
    description: "Orientamento, politiche attive e strumenti pubblici per chi cerca lavoro in Italia.",
    href: "https://www.anpal.gov.it/",
    hub: "carriera",
  },
  {
    title: "Portale Cliclavoro",
    description: "Annunci e servizi del Ministero del Lavoro per candidature e informazioni contrattuali.",
    href: "https://www.cliclavoro.gov.it/",
    hub: "carriera",
  },
  {
    title: "EURES — lavorare in Europa",
    description: "Offerte e consigli per chi valuta un’esperienza all’estero nell’UE.",
    href: "https://eures.europa.eu/index_it",
    hub: "carriera",
  },
  {
    title: "ISTAT — dati ufficiali",
    description: "Statistiche su prezzi, lavoro e conti nazionali: la fonte primaria per i numeri.",
    href: "https://www.istat.it/",
    hub: "economia",
  },
  {
    title: "Banca d’Italia — educazione finanziaria",
    description: "Materiali istituzionali su risparmio, inflazione e strumenti finanziari di base.",
    href: "https://economiapertutti.bancaditalia.it/",
    hub: "finanza",
  },
  {
    title: "Consob — investire consapevolmente",
    description: "Guide e avvertenze per chi si avvicina agli investimenti senza consulenza personalizzata.",
    href: "https://www.consob.it/",
    hub: "finanza",
  },
  {
    title: "Eurostat",
    description: "Confronti europei su PIL, inflazione e mercato del lavoro.",
    href: "https://ec.europa.eu/eurostat",
    hub: "economia",
  },
  {
    title: "Garanzia Giovani / programmi regionali",
    description: "Verifica sulla regione di residenza tirocini, formazione e incentivi per under 30.",
    href: "https://www.anpal.gov.it/garanzia-giovani",
    hub: "formazione",
  },
];
