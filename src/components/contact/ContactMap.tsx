"use client";

import { useCmsSite } from "@/components/cms/CmsSiteProvider";
import type { ContactContent } from "@/cms/content/types";

type ContactMapProps = {
  content: ContactContent["map"];
};

export function ContactMap({ content }: ContactMapProps) {
  // Office addresses are shared with the footer (edited under Footer in the CMS).
  const { offices } = useCmsSite();

  return (
    <section className="contact-map" aria-labelledby="contact-map-title">
      <div className="contact-map__inner">
        <header className="contact-map__header">
          <p className="body-4">{content.eyebrow}</p>
          <h2 id="contact-map-title" className="title-h3">
            {content.title}
          </h2>
        </header>

        <ul className="contact-map__offices">
          {offices.map((office) => (
            <li key={office.id} className="contact-map__office">
              <h3 className="contact-map__office-title">{office.title}</h3>
              <p className="contact-map__address">{office.address}</p>
            </li>
          ))}
        </ul>

        <div className="contact-map__frame-wrap">
          <iframe
            className="contact-map__frame"
            title={content.iframeTitle}
            src={content.embedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}
