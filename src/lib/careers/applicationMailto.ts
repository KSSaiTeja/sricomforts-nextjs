export type ApplicationFields = {
  name: string;
  email: string;
  phone: string;
  role: string;
  experience: string;
  noticePeriod: string;
  portfolio: string;
  message: string;
};

/** Keep the whole mailto: link under what common mail clients accept. */
const MAX_HREF_LENGTH = 1900;

function buildBody(fields: ApplicationFields, message: string): string {
  const lines = [
    "Hello Sri Comforts team,",
    "",
    `I would like to apply for: ${fields.role}`,
    "",
    `Name: ${fields.name}`,
    `Email: ${fields.email}`,
    `Phone: ${fields.phone}`,
    `Experience: ${fields.experience}`,
    `Notice period: ${fields.noticePeriod || "—"}`,
    `Portfolio / LinkedIn: ${fields.portfolio || "—"}`,
    "",
    "Message:",
    message || "—",
    "",
    "(I will attach my CV to this email.)",
  ];
  return lines.join("\r\n");
}

/**
 * Build a `mailto:` link with subject + body pre-filled from the application form.
 * The message is shortened only if the link would otherwise be too long.
 */
export function buildApplicationMailto(to: string, fields: ApplicationFields) {
  const subject = `Job application: ${fields.role} — ${fields.name}`;
  const encode = (value: string) => encodeURIComponent(value);
  const href = (message: string) =>
    `mailto:${to}?subject=${encode(subject)}&body=${encode(buildBody(fields, message))}`;

  let message = fields.message.trim();
  let truncated = false;
  let result = href(message);

  while (result.length > MAX_HREF_LENGTH && message.length > 0) {
    message = message.slice(0, Math.max(0, message.length - 100)).trimEnd();
    truncated = true;
    result = href(message ? `${message}…` : "(message shortened — please see attached CV)");
  }

  return { href: result, truncated };
}
