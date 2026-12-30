"use client";

import { EMAIL_RE, NOT_CONNECTED, useLocalForm } from "@/components/forms/use-form";

export function EarlyAccessForm() {
  const { values, errors, submitted, set, onSubmit, formRef } = useLocalForm(
    { email: "", cranes: "" },
    (v) => ({
      email: !v.email.trim()
        ? "Enter your work email."
        : !EMAIL_RE.test(v.email.trim())
          ? "Enter an email address like name@company.com."
          : undefined,
      cranes: !v.cranes.trim()
        ? "Enter how many cranes you run."
        : !/^\d{1,4}$/.test(v.cranes.trim()) || Number(v.cranes) < 1
          ? "Enter a whole number, 1 or more."
          : undefined,
    }),
  );

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate aria-labelledby="early-access-heading" className="grid gap-5">
      <div>
        <label htmlFor="ea-email" className="field-label">
          Work email
        </label>
        <input
          id="ea-email"
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          value={values.email}
          onChange={set("email")}
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? "ea-email-error" : undefined}
          className="field-input"
        />
        {errors.email && (
          <p id="ea-email-error" className="field-error">
            {errors.email}
          </p>
        )}
      </div>
      <div className="max-w-[14rem]">
        <label htmlFor="ea-cranes" className="field-label">
          Number of cranes
        </label>
        <input
          id="ea-cranes"
          name="cranes"
          type="text"
          inputMode="numeric"
          autoComplete="off"
          value={values.cranes}
          onChange={set("cranes")}
          aria-invalid={errors.cranes ? true : undefined}
          aria-describedby={errors.cranes ? "ea-cranes-error" : undefined}
          className="field-input tnum"
        />
        {errors.cranes && (
          <p id="ea-cranes-error" className="field-error">
            {errors.cranes}
          </p>
        )}
      </div>
      <div>
        <button type="submit" className="btn-quiet">
          Join the early access list
        </button>
      </div>
      <p role="status" aria-live="polite" className={submitted ? "border-l-[3px] border-ink pl-3 py-1 font-semibold" : "sr-only"}>
        {submitted ? NOT_CONNECTED : ""}
      </p>
    </form>
  );
}
