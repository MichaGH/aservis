export type FeatureIcon = "shield" | "bolt" | "package";

export type Feature = {
  title: string;
  description: string;
  icon: FeatureIcon;
};

export const features: Feature[] = [
  {
    title: "Prax priamo z colníctva",
    description:
      "Pracovníci s niekoľkoročnou praxou v colníctve, ktorí sa v problematike výborne orientujú.",
    icon: "shield",
  },
  {
    title: "Najrýchlejšie spracovanie",
    description:
      "Doklady k prejednaniu tovaru na colnom úrade spracujeme v najkratšom možnom čase.",
    icon: "bolt",
  },
  {
    title: "Aj poštové zásielky",
    description:
      "Balíky podliehajúce colnej kontrole odbavíme tak, aby k vám dorazili čo najskôr.",
    icon: "package",
  },
];
