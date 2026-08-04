export type Service = {
  number: string;
  title: string;
  description: string;
  href: string;
  /** dark = filled navy card (variant with lighter theme), light = pale card */
  variant: "light" | "dark";
  /** tag pills OR a single highlighted badge (for the dark card) */
  tags?: string[];
  badge?: string;
};

export const services: Service[] = [
  {
    number: "01",
    title: "Colná deklarácia",
    description:
      "Vystavenie JCD, JCDd a deklarácie colnej hodnoty. CMR, karnety TIR a ATA, EUR 1, tranzity T1 / T2 aj režimy s ekonomickým účinkom vrátane evidencie a vyúčtovania.",
    href: "/colna-deklaracia",
    variant: "light",
    tags: ["JCD", "CMR", "TIR", "ATA", "EUR 1", "T1/T2"],
  },
  {
    number: "02",
    title: "INTRASTAT-SK",
    description:
      "Kompletné plnenie spravodajskej povinnosti o prijatiach a odoslaniach tovaru v rámci EÚ — spracovanie dokladov, vystavenie, zaslanie aj evidencia hlásení.",
    href: "/intrastat",
    variant: "dark",
    badge: "POVINNOSŤ PLATITEĽOV DPH",
  },
  {
    number: "03",
    title: "Zastupovanie v colnom konaní",
    description:
      "Priamy zástupca pred colným úradom. Úhrada a záruky za colný dlh, zatriedenie podľa TARIC, dovozné kvóty aj colné konanie pri poštových zásielkach.",
    href: "/zastupovanie",
    variant: "light",
    tags: ["TARIC", "COLNÝ DLH", "KVÓTY"],
  },
];
