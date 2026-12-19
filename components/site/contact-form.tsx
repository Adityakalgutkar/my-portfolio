"use client";

import { useRef } from "react";
import { PROJECT_TYPES, SITE } from "@/lib/data";
import { useEnquiry } from "@/lib/use-enquiry";

const input =
  "form-input mt-2 block w-full rounded-md border border-line-strong bg-white px-3.5 py-3 text-[1rem] text-ink placeholder:text-muted/70 transition-colors focus:border-ink focus:ring-0 aria-[invalid=true]:border-[#b42318]";

export default function ContactForm() {
  const { fields, errors, state, set, submit, reset } = useEnquiry();
  const sentTo = useRef("");

  if (state === "sent") {
    return (
      <div role="status" className="rounded-md border border-line bg-surface p-8">
        <p className="text-[1.15rem] font-semibold text-ink">Thanks, your enquiry has been sent.</p>
        <p className="mt-2 leading-relaxed">
          I&apos;ll reply to {sentTo.current || "your email"} within a day. If it&apos;s urgent,
          email{" "}
          <a href={`mailto:${SITE.email}`} className="text-link">
            {SITE.email}
          </a>
          .
        </p>
        <button type="button" onClick={reset} className="text-link mt-5">
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={(e) => {
        sentTo.current = fields.email;
        submit(e);
      }}
      className="space-y-7"
      aria-describedby={state === "error" ? "form-error" : undefined}
    >
      <div className="grid gap-7 sm:grid-cols-2">
        <Field label="Your name" id="name" error={errors.name}>
          <input
            id="name"
            name="name"
            autoComplete="name"
            value={fields.name}
            onChange={(e) => set("name", e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={input}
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
            className={input}
          />
        </Field>
      </div>

      <Field label="What do you need?" id="project" optional>
        <select
          id="project"
          name="project"
          value={fields.project}
          onChange={(e) => set("project", e.target.value)}
          className={`${input} form-select pr-10`}
        >
          <option value="">Choose one</option>
          {PROJECT_TYPES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </Field>

      <Field label="About the project" id="message" error={errors.message}>
        <textarea
          id="message"
          name="message"
          rows={6}
          placeholder="What it is, roughly when you need it, and anything you already have."
          value={fields.message}
          onChange={(e) => set("message", e.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={`${input} form-textarea resize-y`}
        />
      </Field>

      {/* Honeypot: hidden from people, filled in by bots */}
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
        <p id="form-error" role="alert" className="text-[#b42318]">
          Your enquiry didn&apos;t send. Please try again, or email{" "}
          <a href={`mailto:${SITE.email}`} className="underline">
            {SITE.email}
          </a>
          .
        </p>
      )}

      <button
        type="submit"
        disabled={state === "sending"}
        className="inline-flex h-12 items-center justify-center rounded-md bg-ink px-7 text-[0.95rem] font-medium text-bg transition-colors hover:bg-accent disabled:cursor-wait disabled:opacity-60"
      >
        {state === "sending" ? "Sending…" : "Send enquiry"}
      </button>
    </form>
  );
}

function Field({
  label,
  id,
  error,
  optional,
  children,
}: {
  label: string;
  id: string;
  error?: string;
  optional?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-[0.95rem] font-medium text-ink">
        {label}
        {optional && <span className="font-normal text-muted"> (optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm text-[#b42318]">
          {error}
        </p>
      )}
    </div>
  );
}
