"use client";

import { useRef } from "react";
import { PROJECT_TYPES, SITE } from "@/lib/data";
import { useEnquiry } from "@/lib/use-enquiry";
import { Availability } from "@/components/site/nav";

const field =
  "block w-full rounded-none border-0 border-b border-on-ink/25 bg-transparent px-0 py-3 text-[1.05rem] text-on-ink placeholder:text-on-ink/35 transition-colors focus:border-on-ink focus:outline-none focus:ring-0 aria-[invalid=true]:border-[#ff8a7a]";

export default function Contact() {
  const { fields, errors, state, set, submit, reset } = useEnquiry();
  const sentTo = useRef("");

  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-ink text-on-ink">
      <div className="wrap pb-12 pt-20 md:pt-32">
        <h2
          id="contact-title"
          className="wide max-w-[14ch] text-[clamp(2.5rem,7vw,6.5rem)] font-semibold leading-[0.95] tracking-[-0.03em]"
        >
          Have a project in mind?
        </h2>

        <div className="mt-14 grid gap-16 md:mt-20 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-10 lg:col-span-5">
            <p className="max-w-[38ch] text-[1.15rem] leading-relaxed text-on-ink/85">
              Tell me what you&apos;re building and when you need it. I&apos;ll
              reply with questions, a rough timeline and a quote.
            </p>

            <div>
              <p className="mb-2 text-sm text-on-ink-muted">Email</p>
              <a
                href={`mailto:${SITE.email}`}
                className="semi-wide link-draw break-all text-[clamp(1.25rem,2.2vw,1.75rem)] font-semibold tracking-[-0.02em]"
              >
                {SITE.email}
              </a>
            </div>

            <ul className="flex flex-wrap gap-x-8 gap-y-3">
              <li>
                <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="link-draw pb-0.5">
                  LinkedIn <span aria-hidden>↗</span>
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
              <li>
                <a href={SITE.github} target="_blank" rel="noopener noreferrer" className="link-draw pb-0.5">
                  GitHub <span aria-hidden>↗</span>
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            </ul>

            <div className="text-on-ink/85">
              <Availability />
              <p className="mt-1 text-sm text-on-ink-muted">Based in {SITE.location}, working with clients anywhere.</p>
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            {state === "sent" ? (
              <div role="status" className="border-t border-on-ink/25 pt-8">
                <p className="semi-wide text-2xl font-semibold tracking-[-0.02em]">Enquiry sent.</p>
                <p className="mt-3 max-w-[40ch] leading-relaxed text-on-ink/80">
                  Thanks — I&apos;ll reply to {sentTo.current || "your email"} soon.
                  If it&apos;s urgent, email {SITE.email} directly.
                </p>
                <button
                  type="button"
                  onClick={reset}
                  className="link-draw mt-6 pb-0.5"
                >
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form
                noValidate
                onSubmit={(e) => {
                  sentTo.current = fields.email;
                  submit(e);
                }}
                className="space-y-8"
                aria-describedby={state === "error" ? "form-error" : undefined}
              >
                <div className="grid gap-8 sm:grid-cols-2">
                  <Field label="Your name" id="name" error={errors.name}>
                    <input
                      id="name"
                      name="name"
                      autoComplete="name"
                      value={fields.name}
                      onChange={(e) => set("name", e.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "name-error" : undefined}
                      className={field}
                    />
                  </Field>
                  <Field label="Email" id="email" error={errors.email}>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      value={fields.email}
                      onChange={(e) => set("email", e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "email-error" : undefined}
                      className={field}
                    />
                  </Field>
                </div>

                <fieldset>
                  <legend className="mb-3 text-sm text-on-ink-muted">What do you need?</legend>
                  <div className="flex flex-wrap gap-2">
                    {PROJECT_TYPES.map((t) => (
                      <label key={t} className="cursor-pointer">
                        <input
                          type="radio"
                          name="project"
                          value={t}
                          checked={fields.project === t}
                          onChange={() => set("project", t)}
                          className="peer sr-only"
                        />
                        <span className="inline-flex h-10 items-center rounded-full border border-on-ink/25 px-4 text-[0.95rem] transition-colors hover:border-on-ink peer-checked:border-on-ink peer-checked:bg-on-ink peer-checked:text-ink peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#8ea6ff]">
                          {t}
                        </span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <Field label="About the project" id="message" error={errors.message}>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    placeholder="What it is, roughly when you need it, anything you already have."
                    value={fields.message}
                    onChange={(e) => set("message", e.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "message-error" : undefined}
                    className={`${field} resize-y`}
                  />
                </Field>

                <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
                  <label htmlFor="website">Website</label>
                  <input
                    id="website"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={fields.website}
                    onChange={(e) => set("website", e.target.value)}
                  />
                </div>

                {state === "error" && (
                  <p id="form-error" role="alert" className="text-[#ffb3a8]">
                    Your enquiry didn&apos;t send. Try again, or email{" "}
                    <a href={`mailto:${SITE.email}`} className="underline">
                      {SITE.email}
                    </a>
                    .
                  </p>
                )}

                <button
                  type="submit"
                  disabled={state === "sending"}
                  className="inline-flex h-13 items-center rounded-full bg-on-ink px-8 text-[1rem] font-semibold text-ink transition-colors hover:bg-[#8ea6ff] disabled:cursor-wait disabled:opacity-60"
                >
                  {state === "sending" ? "Sending enquiry…" : "Send enquiry"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  id,
  error,
  children,
}: {
  label: string;
  id: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-sm text-on-ink-muted">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm text-[#ffb3a8]">
          {error}
        </p>
      )}
    </div>
  );
}
