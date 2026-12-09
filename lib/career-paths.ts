export type CareerPath = {
  slug: string;
  title: string;
  lead: string;
  pros: string[];
  cons: string[];
};

export const careerPaths: CareerPath[] = [
  {
    slug: "dipendente",
    title: "Dipendente",
    lead: "Stabilità, formazione sul campo e una struttura già definita.",
    pros: ["Reddito regolare e tutele contrattuali", "Crescita dentro un’organizzazione", "Colleghi e processi già pronti"],
    cons: ["Meno controllo su orari e clienti", "Percorso spesso vincolato al ruolo", "Cambi di direzione più lenti"],
  },
  {
    slug: "freelance",
    title: "Freelance o consulente",
    lead: "Autonomia e flessibilità, con più responsabilità su clienti e conti.",
    pros: ["Scelta di progetti e clienti", "Orari e focus più flessibili", "Competenze che si vendono in più mercati"],
    cons: ["Gestione di fisco, fatturazione e pipeline", "Reddito più variabile nei primi anni", "Serve disciplina commerciale"],
  },
  {
    slug: "imprenditore",
    title: "Imprenditore",
    lead: "Costruire qualcosa di proprio, accettando un rischio maggiore.",
    pros: ["Potenziale di crescita e controllo", "Possibilità di costruire un team", "Valore che può restare oltre il tempo lavorato"],
    cons: ["Capitale e tempo spesi prima dei ricavi", "Incertezza alta all’inizio", "Serve validare il mercato prima di investire molto"],
  },
];
