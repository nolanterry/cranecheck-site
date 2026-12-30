"use client";

import { useRef, useState } from "react";

/** Forms are designed and validated but not connected to any service yet. */
export const NOT_CONNECTED = "This form isn't connected yet, so nothing was sent.";

export type Validator<T> = (values: T) => Partial<Record<keyof T, string>>;

/**
 * Local form state with validation. Nothing is stored or transmitted:
 * a valid submit only shows NOT_CONNECTED.
 */
export function useLocalForm<T extends Record<string, string>>(initial: T, validate: Validator<T>) {
  const [values, setValues] = useState<T>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof T, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const set = (name: keyof T) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setValues((v) => ({ ...v, [name]: e.target.value }));
    setSubmitted(false);
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const found = validate(values);
    const keys = Object.keys(found).filter((k) => found[k as keyof T]);
    setErrors(found);
    if (keys.length > 0) {
      setSubmitted(false);
      const first = formRef.current?.querySelector<HTMLElement>(`[name="${keys[0]}"]`);
      first?.focus();
      return;
    }
    setSubmitted(true);
  };

  return { values, errors, submitted, set, onSubmit, formRef };
}

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
