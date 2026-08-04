export type NavLink = {
  label: string;
  href: string;
};

export const mainNav: NavLink[] = [
  { label: "Domov", href: "/" },
  { label: "Colná deklarácia", href: "/colna-deklaracia" },
  { label: "INTRASTAT-SK", href: "/intrastat" },
  { label: "Zastupovanie", href: "/zastupovanie" },
  { label: "Kontakt", href: "/kontakt" },
];

export type FooterColumn = {
  title: string;
  links: NavLink[];
};

export const footerColumns: FooterColumn[] = [
  {
    title: "Služby",
    links: [
      { label: "Colná deklarácia", href: "/colna-deklaracia" },
      { label: "INTRASTAT-SK", href: "/intrastat" },
      { label: "Zastupovanie", href: "/zastupovanie" },
    ],
  },
  {
    title: "Firma",
    links: [
      { label: "Domov", href: "/" },
      { label: "Kontakt", href: "/kontakt" },
      { label: "Potrebné doklady", href: "/kontakt" },
    ],
  },
];
