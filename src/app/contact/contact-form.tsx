"use client";

import { EMAIL_RE, NOT_CONNECTED, useLocalForm } from "@/components/forms/use-form";

export function ContactForm() {
  const { values, errors, submitted, set, onSubmit, formRef } = useLocalForm(
    { name: "", email: "", company: "", message: "" },
    (v) => ({
      name: v.name.trim() ? undefined : "Enter your name.",
      email: !v.email.trim()
        ? "Enter your work email."
        : !EMAIL_RE.test(v.email.trim())
          ? "Enter an email address like name@company.com."
          : undefined,
      message: !v.message.trim()
        ? "Write a message."
        : v.message.trim().length < 10
          ? "Write a few more words, at least 10 characters."
          : undefined,
    }),
  );

  const field = (
    name: "name" | "email" | "company",
    label: string,
    opts: { type?: string; autoComplete?: string; optional?: boolean } = {},
  ) => (
    <div>
      <label htmlFor={`contact-${name}`} className="field-label">
        {label}
        {opts.optional && <span className="font-normal text-ink-muted"> (optional)</span>}
      </label>
      <input
        id={`contact-${name}`}
        name={name}
        type={opts.type ?? "text"}
        autoComplete={opts.autoComplete}
        value={values[name]}
        onChange={set(name)}
        aria-invalid={errors[name] ? true : undefined}
        aria-describedby={errors[name] ? `contact-${name}-error` : undefined}
        className="field-input"
      />
      {errors[name] && (
        <p id={`contact-${name}-error`} className="field-error">
          {errors[name]}
        </p>
      )}
    </div>
  );

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate aria-label="Contact" className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        {field("name", "Name", { autoComplete: "name" })}
        {field("email", "Work email", { type: "email", autoComplete: "email" })}
      </div>
      {field("company", "Company", { autoComplete: "organization", optional: true })}
      <div>
        <label htmlFor="contact-message" className="field-label">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={6}
          value={values.message}
          onChange={set("message")}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          className="field-input resize-y"
        />
        {errors.message && (
          <p id="contact-message-error" className="field-error">
            {errors.message}
          </p>
        )}
      </div>
      <div>
        <button type="submit" className="btn-quiet">
          Send message
        </button>
      </div>
      <p
        role="status"
        aria-live="polite"
        className={submitted ? "border-l-[3px] border-ink bg-tint pl-3 pr-3 py-3 font-semibold text-[1.05rem]" : "sr-only"}
      >
        {submitted ? NOT_CONNECTED : ""}
      </p>
    </form>
  );
}
