export type ProcessStep = {
  number: string;
  title: string;
  description: string;
  /** background shade of the chevron header, from lightest (1) to darkest (4) */
  shade: "sky-50" | "sky-100" | "navy-700" | "navy-950";
  /** whether the step number uses the accent color (true) or brand blue (false) */
  accentNumber: boolean;
  /** whether the title text is light (on dark chevrons) */
  lightTitle: boolean;
};

export const processSteps: ProcessStep[] = [
  {
    number: "1",
    title: "Zašlete\ndoklady",
    description:
      "E-mailom alebo osobne — stačia podklady k tovaru, formuláre riešime my.",
    shade: "sky-50",
    accentNumber: false,
    lightTitle: false,
  },
  {
    number: "2",
    title: "Spracujeme\na vystavíme",
    description:
      "Colné vyhlásenia, hlásenia INTRASTAT a sprievodné doklady v najkratšom čase.",
    shade: "sky-100",
    accentNumber: false,
    lightTitle: false,
  },
  {
    number: "3",
    title: "Zastúpime\nvás na úrade",
    description:
      "Ako priamy zástupca, vrátane úhrady a záruk za colný dlh.",
    shade: "navy-700",
    accentNumber: true,
    lightTitle: true,
  },
  {
    number: "4",
    title: "Tovar je\nprepustený",
    description:
      "Legislatívu a lehoty ďalej strážime za vás — upozorníme vás včas.",
    shade: "navy-950",
    accentNumber: true,
    lightTitle: true,
  },
];
