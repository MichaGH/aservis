import { COMPANY } from "@/constants";

export type ContactRow = {
  label: string;
  value: string;
  href?: string;
  /** slightly larger + bold styling for the primary rows */
  strong?: boolean;
};

export const contactRows: ContactRow[] = [
  { label: "Firma", value: COMPANY.legalName, strong: true },
  { label: "Adresa", value: COMPANY.address },
  {
    label: "Mobil",
    value: COMPANY.phone,
    href: COMPANY.phoneHref,
    strong: true,
  },
  { label: "Tel. / Fax", value: COMPANY.phoneFax, href: COMPANY.phoneFaxHref },
  {
    label: "E-mail",
    value: COMPANY.email,
    href: COMPANY.emailHref,
    strong: true,
  },
];
