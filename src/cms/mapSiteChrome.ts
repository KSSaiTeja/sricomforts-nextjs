import { contactOffices, type ContactOffice } from "@/data/contact";
import { footerSection as staticFooter } from "@/data/homepage";
import {
  navigation as staticNavigation,
  siteContact as staticSiteContact,
  type NavMenuItem,
  type NavSection,
} from "@/data/navigation";

import type {
  FooterLink,
  FooterNetwork,
  FooterSectionData,
  SiteChromeData,
  SiteContactData,
} from "./types";

function asLinks(
  rows: Array<{ label?: string | null; href?: string | null } | null> | null | undefined,
): FooterLink[] {
  if (!rows?.length) return [];
  return rows
    .filter((row): row is { label: string; href: string } =>
      Boolean(row?.label && row?.href),
    )
    .map((row) => ({ label: row.label, href: row.href }));
}

export function mapNavigationDoc(doc: {
  items?: Array<{
    label?: string | null;
    href?: string | null;
    sections?: Array<{
      title?: string | null;
      links?: Array<{ label?: string | null; href?: string | null } | null> | null;
    } | null> | null;
  } | null> | null;
} | null): NavMenuItem[] | null {
  if (!doc?.items?.length) return null;

  const items: NavMenuItem[] = [];

  for (const item of doc.items) {
    if (!item?.label) continue;
    const sectionsRaw = item.sections ?? [];
    const sections: NavSection[] = [];

    for (const section of sectionsRaw) {
      if (!section?.title) continue;
      const links = asLinks(section.links);
      if (!links.length) continue;
      sections.push({ title: section.title, links });
    }

    if (sections.length > 0) {
      items.push({ label: item.label, sections });
    } else if (item.href) {
      items.push({ label: item.label, href: item.href });
    }
  }

  return items.length > 0 ? items : null;
}

export function mapSiteSettingsDoc(doc: {
  phoneDisplay?: string | null;
  phoneHref?: string | null;
  contactHref?: string | null;
  serviceRequestHref?: string | null;
} | null): SiteContactData | null {
  if (!doc?.phoneDisplay || !doc.phoneHref || !doc.contactHref || !doc.serviceRequestHref) {
    return null;
  }
  return {
    phoneDisplay: doc.phoneDisplay,
    phoneHref: doc.phoneHref,
    contactHref: doc.contactHref,
    serviceRequestHref: doc.serviceRequestHref,
  };
}

export function mapFooterDoc(doc: {
  title?: string | null;
  cta?: { label?: string | null; href?: string | null } | null;
  credentials?: Array<{ line?: string | null } | null> | null;
  technologyLinks?: Array<{ label?: string | null; href?: string | null } | null> | null;
  serviceLinks?: Array<{ label?: string | null; href?: string | null } | null> | null;
  companyLinks?: Array<{ label?: string | null; href?: string | null } | null> | null;
  contact?: {
    label?: string | null;
    href?: string | null;
    phone?: string | null;
    phoneHref?: string | null;
    text?: string | null;
  } | null;
  networks?: Array<{
    label?: string | null;
    href?: string | null;
    network?: string | null;
  } | null> | null;
  offices?: Array<{
    officeId?: string | null;
    title?: string | null;
    address?: string | null;
    mapsUrl?: string | null;
  } | null> | null;
  copyright?: string | null;
  creditsByline?: string | null;
  creditsHref?: string | null;
} | null): { footer: FooterSectionData; offices: ContactOffice[] } | null {
  if (!doc?.title || !doc.cta?.label || !doc.cta.href || !doc.contact || !doc.copyright) {
    return null;
  }

  const contact = doc.contact;
  if (
    !contact.label ||
    !contact.href ||
    !contact.phone ||
    !contact.phoneHref ||
    !contact.text
  ) {
    return null;
  }

  const networks: FooterNetwork[] = (doc.networks ?? [])
    .filter(
      (
        row,
      ): row is {
        label: string;
        href: string;
        network: FooterNetwork["network"];
      } =>
        Boolean(row?.label && row.href) &&
        (row?.network === "facebook" ||
          row?.network === "twitter" ||
          row?.network === "instagram" ||
          row?.network === "linkedin"),
    )
    .map((row) => ({
      label: row.label,
      href: row.href,
      network: row.network,
    }));

  const offices: ContactOffice[] = (doc.offices ?? [])
    .filter(
      (
        row,
      ): row is {
        officeId: string;
        title: string;
        address: string;
        mapsUrl: string;
      } => Boolean(row?.officeId && row.title && row.address && row.mapsUrl),
    )
    .map((row) => ({
      id: row.officeId,
      title: row.title,
      address: row.address,
      mapsUrl: row.mapsUrl,
    }));

  const footer: FooterSectionData = {
    title: doc.title,
    cta: { label: doc.cta.label, href: doc.cta.href },
    technologyLinks: asLinks(doc.technologyLinks),
    serviceLinks: asLinks(doc.serviceLinks),
    companyLinks: asLinks(doc.companyLinks),
    contact: {
      label: contact.label,
      href: contact.href,
      phone: contact.phone,
      phoneHref: contact.phoneHref,
      text: contact.text,
    },
    credentials: (doc.credentials ?? [])
      .map((row) => row?.line)
      .filter((line): line is string => Boolean(line)),
    networks,
    copyright: doc.copyright,
    creditsByline: doc.creditsByline ?? "",
    creditsHref: doc.creditsHref ?? "",
  };

  return { footer, offices: offices.length ? offices : contactOffices };
}

export function staticSiteChrome(): SiteChromeData {
  return {
    navigation: [...staticNavigation] as NavMenuItem[],
    siteContact: { ...staticSiteContact },
    footerSection: {
      title: staticFooter.title,
      cta: { ...staticFooter.cta },
      technologyLinks: staticFooter.technologyLinks.map((l) => ({ ...l })),
      serviceLinks: staticFooter.serviceLinks.map((l) => ({ ...l })),
      companyLinks: staticFooter.companyLinks.map((l) => ({ ...l })),
      contact: { ...staticFooter.contact },
      credentials: [...staticFooter.credentials],
      networks: staticFooter.networks.map((n) => ({ ...n })),
      copyright: staticFooter.copyright,
      creditsByline: staticFooter.creditsByline,
      creditsHref: staticFooter.creditsHref,
    },
    offices: contactOffices.map((o) => ({ ...o })),
    source: "static",
  };
}
