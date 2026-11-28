import { contactOffices } from "@/data/contact";
import { footerSection } from "@/data/homepage";
import { navigation, siteContact } from "@/data/navigation";

import { getPayloadClient } from "./getPayloadClient";

/** Idempotent seed of Site settings / Navigation / Footer from `src/data`. */
export async function seedSiteChrome() {
  const payload = await getPayloadClient();

  await payload.updateGlobal({
    slug: "site-settings",
    data: {
      phoneDisplay: siteContact.phoneDisplay,
      phoneHref: siteContact.phoneHref,
      contactHref: siteContact.contactHref,
      serviceRequestHref: siteContact.serviceRequestHref,
    },
    overrideAccess: true,
  });

  await payload.updateGlobal({
    slug: "navigation",
    data: {
      items: navigation.map((item) => {
        if ("sections" in item && item.sections) {
          return {
            label: item.label,
            sections: item.sections.map((section) => ({
              title: section.title,
              links: section.links.map((link) => ({
                label: link.label,
                href: link.href,
              })),
            })),
          };
        }
        return {
          label: item.label,
          href: item.href ?? "",
          sections: [],
        };
      }),
    },
    overrideAccess: true,
  });

  await payload.updateGlobal({
    slug: "footer",
    data: {
      title: footerSection.title,
      cta: {
        label: footerSection.cta.label,
        href: footerSection.cta.href,
      },
      credentials: footerSection.credentials.map((line) => ({ line })),
      technologyLinks: footerSection.technologyLinks.map((link) => ({
        label: link.label,
        href: link.href,
      })),
      serviceLinks: footerSection.serviceLinks.map((link) => ({
        label: link.label,
        href: link.href,
      })),
      companyLinks: footerSection.companyLinks.map((link) => ({
        label: link.label,
        href: link.href,
      })),
      contact: {
        label: footerSection.contact.label,
        href: footerSection.contact.href,
        phone: footerSection.contact.phone,
        phoneHref: footerSection.contact.phoneHref,
        text: footerSection.contact.text,
      },
      networks: footerSection.networks.map((network) => ({
        label: network.label,
        href: network.href,
        network: network.network,
      })),
      offices: contactOffices.map((office) => ({
        officeId: office.id,
        title: office.title,
        address: office.address,
        mapsUrl: office.mapsUrl,
      })),
      copyright: footerSection.copyright,
      creditsByline: footerSection.creditsByline,
      creditsHref: footerSection.creditsHref || undefined,
    },
    overrideAccess: true,
  });

  return { ok: true as const };
}
