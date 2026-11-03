"use client";

import { useState } from "react";

export type EnquiryFields = {
  name: string;
  email: string;
  project: string;
  message: string;
  /** honeypot — real visitors never see or fill this */
  website: string;
};

export type EnquiryState = "idle" | "sending" | "sent" | "error";

const EMPTY: EnquiryFields = {
  name: "",
  email: "",
  project: "",
  message: "",
  website: "",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateEnquiry(f: EnquiryFields) {
  const errors: Partial<Record<keyof EnquiryFields, string>> = {};
  if (!f.name.trim()) errors.name = "Add your name so I know who to reply to.";
  if (!EMAIL_RE.test(f.email.trim()))
    errors.email = "Enter an email address like name@company.com.";
  if (f.message.trim().length < 10)
    errors.message = "A sentence or two about the project is enough.";
  return errors;
}

/** Shared form logic for the portfolio and chess contact forms. */
export function useEnquiry(defaultProject = "") {
  const [fields, setFields] = useState<EnquiryFields>({
    ...EMPTY,
    project: defaultProject,
  });
  const [errors, setErrors] = useState<
    Partial<Record<keyof EnquiryFields, string>>
  >({});
  const [state, setState] = useState<EnquiryState>("idle");

  const set = (key: keyof EnquiryFields, value: string) => {
    setFields((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validateEnquiry(fields);
    setErrors(found);
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      const el = e.currentTarget.elements.namedItem(firstInvalid);
      if (el instanceof HTMLElement) el.focus();
      return;
    }
    setState("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
      });
      if (!res.ok) throw new Error(String(res.status));
      setState("sent");
      setFields({ ...EMPTY, project: defaultProject });
    } catch {
      setState("error");
    }
  };

  return {
    fields,
    errors,
    state,
    set,
    submit,
    reset: () => setState("idle"),
  };
}
