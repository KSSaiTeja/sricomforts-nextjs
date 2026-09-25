import { contactMap, contactOffices } from "@/data/contact";

export function ContactMap() {
  return (
    <section className="contact-map" aria-labelledby="contact-map-title">
      <div className="contact-map__inner">
        <header className="contact-map__header">
          <p className="body-4">{contactMap.eyebrow}</p>
          <h2 id="contact-map-title" className="title-h3">
            {contactMap.title}
          </h2>
        </header>

        <ul className="contact-map__offices">
          {contactOffices.map((office) => (
            <li key={office.id} className="contact-map__office">
              <h3 className="contact-map__office-title">{office.title}</h3>
              <p className="contact-map__address">{office.address}</p>
            </li>
          ))}
        </ul>

        <div className="contact-map__frame-wrap">
          <iframe
            className="contact-map__frame"
            title={contactMap.iframeTitle}
            src={contactMap.embedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}
