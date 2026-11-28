"use client";

import { type FormEvent, useEffect, useId, useRef, useState } from "react";
import type { CareerJob } from "@/data/careers";
import {
  buildApplicationMailto,
  type ApplicationFields,
} from "@/lib/careers/applicationMailto";

type CareerApplyDialogProps = {
  /** The role the applicant clicked. `null` keeps the dialog closed. */
  job: CareerJob | null;
  jobs: CareerJob[];
  email: string;
  intro: string;
  onClose: () => void;
};

export function CareerApplyDialog({ job, ...rest }: CareerApplyDialogProps) {
  if (!job) return null;
  return <ApplyDialogInner key={job.id} job={job} {...rest} />;
}

function ApplyDialogInner({
  job,
  jobs,
  email,
  intro,
  onClose,
}: Omit<CareerApplyDialogProps, "job"> & { job: CareerJob }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const uid = useId();
  const [roleId, setRoleId] = useState(job.id);
  const [mailtoHref, setMailtoHref] = useState<string | null>(null);
  const [truncated, setTruncated] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  const selectedJob = jobs.find((item) => item.id === roleId) ?? job;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = formRef.current;
    if (!form || !form.reportValidity()) return;

    const data = new FormData(form);
    const read = (key: string) => String(data.get(key) ?? "").trim();
    const fields: ApplicationFields = {
      name: read("name"),
      email: read("email"),
      phone: read("phone"),
      role: selectedJob.title,
      experience: read("experience"),
      noticePeriod: read("noticePeriod"),
      portfolio: read("portfolio"),
      message: read("message"),
    };

    const result = buildApplicationMailto(email, fields);
    setMailtoHref(result.href);
    setTruncated(result.truncated);
    window.location.href = result.href;
  };

  const id = (name: string) => `${uid}-${name}`;

  return (
    <dialog
      ref={dialogRef}
      className="career-apply"
      aria-labelledby={id("title")}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) dialogRef.current?.close();
      }}
    >
      <div className="career-apply__panel" data-lenis-prevent>
        <button
          type="button"
          className="career-apply__close"
          aria-label="Close application form"
          onClick={() => dialogRef.current?.close()}
        >
          <span aria-hidden="true">×</span>
        </button>

        {mailtoHref ? (
          <div className="career-apply__done" role="status">
            <h2 id={id("title")} className="career-apply__title">
              Almost there
            </h2>
            <p className="career-apply__intro">
              Your email app should have opened with your application filled in. Attach your CV
              and press send.
              {truncated
                ? " Your message was shortened to fit — add anything missing in the email."
                : ""}
            </p>
            <p className="career-apply__intro">
              Nothing opened?{" "}
              <a href={mailtoHref} className="career-apply__link">
                Open the email again
              </a>{" "}
              or write to{" "}
              <a href={`mailto:${email}`} className="career-apply__link">
                {email}
              </a>
              .
            </p>
            <button
              type="button"
              className="career-apply__submit label-4"
              onClick={() => dialogRef.current?.close()}
            >
              Close
            </button>
          </div>
        ) : (
          <form ref={formRef} onSubmit={handleSubmit}>
            <h2 id={id("title")} className="career-apply__title">
              Apply for {selectedJob.title}
            </h2>
            {intro ? <p className="career-apply__intro">{intro}</p> : null}
            {selectedJob.description ? (
              <p className="career-apply__intro career-apply__role-note">
                {selectedJob.description}
              </p>
            ) : null}

            <div className="fields-grid career-apply__grid">
              <div className="field-col field-col--half">
                <div className="field-wrapper">
                  <label className="label" htmlFor={id("name")}>
                    Full name *
                  </label>
                  <input
                    id={id("name")}
                    name="name"
                    className="field"
                    required
                    autoComplete="name"
                    placeholder="John Doe"
                  />
                </div>
              </div>
              <div className="field-col field-col--half">
                <div className="field-wrapper">
                  <label className="label" htmlFor={id("email")}>
                    Email *
                  </label>
                  <input
                    id={id("email")}
                    name="email"
                    type="email"
                    className="field"
                    required
                    autoComplete="email"
                    placeholder="name@email.com"
                  />
                </div>
              </div>
              <div className="field-col field-col--half">
                <div className="field-wrapper">
                  <label className="label" htmlFor={id("phone")}>
                    Phone *
                  </label>
                  <input
                    id={id("phone")}
                    name="phone"
                    type="tel"
                    className="field"
                    required
                    autoComplete="tel"
                    inputMode="tel"
                    placeholder="+91 98486 29208"
                  />
                </div>
              </div>
              <div className="field-col field-col--half">
                <div className="field-wrapper">
                  <label className="label" htmlFor={id("role")}>
                    Role applied for *
                  </label>
                  <select
                    id={id("role")}
                    name="role"
                    className="field select-field picked"
                    required
                    value={roleId}
                    onChange={(event) => setRoleId(event.currentTarget.value)}
                  >
                    {jobs.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="field-col field-col--half">
                <div className="field-wrapper">
                  <label className="label" htmlFor={id("experience")}>
                    Total experience *
                  </label>
                  <input
                    id={id("experience")}
                    name="experience"
                    className="field"
                    required
                    placeholder="e.g. 4 years"
                  />
                </div>
              </div>
              <div className="field-col field-col--half">
                <div className="field-wrapper">
                  <label className="label" htmlFor={id("notice")}>
                    Notice period
                  </label>
                  <input
                    id={id("notice")}
                    name="noticePeriod"
                    className="field"
                    placeholder="e.g. 30 days"
                  />
                </div>
              </div>
              <div className="field-col field-col--full">
                <div className="field-wrapper">
                  <label className="label" htmlFor={id("portfolio")}>
                    Portfolio / LinkedIn
                  </label>
                  <input
                    id={id("portfolio")}
                    name="portfolio"
                    className="field"
                    autoComplete="url"
                    placeholder="linkedin.com/in/your-name"
                  />
                </div>
              </div>
              <div className="field-col field-col--full">
                <div className="field-wrapper">
                  <label className="label" htmlFor={id("message")}>
                    Message
                  </label>
                  <textarea
                    id={id("message")}
                    name="message"
                    className="textarea"
                    rows={4}
                    placeholder="Tell us a little about yourself"
                  />
                </div>
              </div>
            </div>

            <div className="career-apply__actions">
              <button type="submit" className="career-apply__submit label-4">
                Submit
              </button>
              <p className="career-apply__hint">
                Submitting opens your email app with these details filled in. Attach your CV there.
              </p>
            </div>
          </form>
        )}
      </div>
    </dialog>
  );
}
