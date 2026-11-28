"use client";

import { useCmsSite } from "@/components/cms/CmsSiteProvider";
import type { ContactContent } from "@/cms/content/types";
import { contactWaysNotches } from "@/data/contact";
import { ContactWaysCardAction } from "@/components/contact/ContactWaysCardAction";
import { ContactWaysCardLink } from "@/components/contact/ContactWaysCardLink";
import { ContactWaysCardSubscribe } from "@/components/contact/ContactWaysCardSubscribe";

export function ContactWaysGrid({ content }: { content: ContactContent["ways"] }) {
  // The "call us" card always uses the phone number from Site settings.
  const { siteContact } = useCmsSite();

  return (
    <section className="contact-ways-grid">
      <div className="contact-ways-grid__inner">
        <header className="contact-ways-grid__header">
          <p className="body-4">{content.eyebrow}</p>
          <h3 className="title-h3">{content.title}</h3>
        </header>

        <div className="contact-ways-grid__cards">
          {content.cards.map((card, index) => {
            const notch = contactWaysNotches[index];
            const key = `${card.type}-${card.title}`;

            if (card.type === "link") {
              return (
                <ContactWaysCardLink
                  key={key}
                  title={card.title}
                  description={card.description}
                  icon={card.icon}
                  theme={card.theme}
                  href={card.href}
                  openInNewTab={card.openInNewTab}
                  notch={notch}
                />
              );
            }

            if (card.type === "action") {
              return (
                <ContactWaysCardAction
                  key={key}
                  title={card.title}
                  description={card.description}
                  icon={card.icon}
                  theme={card.theme}
                  phoneHref={siteContact.phoneHref}
                  ariaLabel={card.ariaLabel}
                  notch={notch}
                />
              );
            }

            return (
              <ContactWaysCardSubscribe
                key={key}
                title={card.title}
                theme={card.theme}
                emailLabel={card.emailLabel}
                emailPlaceholder={card.emailPlaceholder}
                submitLabel={card.submitLabel}
                successMessage={card.successMessage}
                notch={notch}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
