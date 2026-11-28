import type { ContactOffice } from "@/data/contact";
import type { NavMenuItem } from "@/data/navigation";

export type SiteContactData = {
  phoneDisplay: string;
  phoneHref: string;
  contactHref: string;
  serviceRequestHref: string;
};

export type FooterLink = { label: string; href: string };

export type FooterNetwork = {
  label: string;
  href: string;
  network: "facebook" | "twitter" | "instagram" | "linkedin";
};

export type FooterSectionData = {
  title: string;
  cta: FooterLink;
  technologyLinks: FooterLink[];
  serviceLinks: FooterLink[];
  companyLinks: FooterLink[];
  contact: {
    label: string;
    href: string;
    phone: string;
    phoneHref: string;
    text: string;
  };
  credentials: string[];
  networks: FooterNetwork[];
  copyright: string;
  creditsByline: string;
  creditsHref: string;
};

export type SiteChromeData = {
  navigation: NavMenuItem[];
  siteContact: SiteContactData;
  footerSection: FooterSectionData;
  offices: ContactOffice[];
  source: "static" | "cms";
};
