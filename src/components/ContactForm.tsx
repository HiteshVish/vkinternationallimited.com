"use client";

import { useId, useState } from "react";
import { Button } from "./Button";

type Status = "idle" | "loading" | "success" | "error";

export function ContactForm() {
  const id = useId();
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setErrors({});
    setFormError("");
    const form = new FormData(event.currentTarget);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.get("name"),
          email: form.get("email"),
          message: form.get("message"),
        }),
      });
      const data = (await response.json()) as { ok: boolean; errors?: Record<string, string>; error?: string };
      if (!response.ok || !data.ok) {
        setErrors(data.errors ?? {});
        setFormError(data.error ?? "We could not send your message. Try again.");
        setStatus("error");
        return;
      }
      setStatus("success");
      if (typeof window.gtag === "function") window.gtag("event", "contact_form_submit", { form: "contact" });
      event.currentTarget.reset();
    } catch {
      setFormError("Network error. Check your connection and try again.");
      setStatus("error");
    }
  }

  const field = "w-full rounded-xl border border-border bg-surface-2 px-4 py-3 text-[16px] text-text outline-none placeholder:text-muted/60 focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent";

  return (
    <form className="flex flex-col gap-4" onSubmit={onSubmit} noValidate aria-busy={status === "loading"}>
      <div className="flex flex-col gap-1.5">
        <label htmlFor={`${id}-name`} className="font-[family-name:var(--font-jetbrains)] text-[12px] font-medium uppercase tracking-[0.08em] text-muted">Your Name</label>
        <input id={`${id}-name`} name="name" autoComplete="name" placeholder="Alex Wong" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? `${id}-name-error` : undefined} className={field} />
        {errors.name ? <p id={`${id}-name-error`} className="text-[14px] text-error">{errors.name}</p> : null}
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor={`${id}-email`} className="font-[family-name:var(--font-jetbrains)] text-[12px] font-medium uppercase tracking-[0.08em] text-muted">Email Address *</label>
        <input id={`${id}-email`} name="email" type="email" autoComplete="email" required placeholder="alex@company.hk" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? `${id}-email-error` : undefined} className={field} />
        {errors.email ? <p id={`${id}-email-error`} className="text-[14px] text-error">{errors.email}</p> : null}
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor={`${id}-message`} className="font-[family-name:var(--font-jetbrains)] text-[12px] font-medium uppercase tracking-[0.08em] text-muted">Message *</label>
        <textarea id={`${id}-message`} name="message" required rows={3} placeholder="Tell us about your hardware, support, or relocation timeline..." aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? `${id}-message-error` : undefined} className={field} />
        {errors.message ? <p id={`${id}-message-error`} className="text-[14px] text-error">{errors.message}</p> : null}
      </div>
      <div className="pt-2">
        <Button type="submit" disabled={status === "loading"} className="disabled:cursor-not-allowed disabled:opacity-60">{status === "loading" ? "Sending…" : "Submit"}</Button>
      </div>
      <div role="status" aria-live="polite" className="text-[14px]">
        {status === "success" ? <p className="text-accent">Thanks. We received your message and will reply from the Hong Kong desk.</p> : null}
        {status === "error" && formError ? <p className="text-error">{formError}</p> : null}
      </div>
    </form>
  );
}
