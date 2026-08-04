export type HeroStat = {
  value: string;
  /** two-line description; \n splits the lines */
  label: string;
};

export const heroStats: HeroStat[] = [
  { value: "24/7", label: "telefonicky aj e-mailom,\nvrátane víkendov" },
  { value: "EÚ", label: "okamžité prepustenie tovaru\ndo voľného obehu" },
  { value: "0 €", label: "colné poradenstvo\npre zmluvných klientov" },
];
