"use client";

import { useId, useState } from "react";
import { Button } from "./Button";
import type { SiteLocale } from "@/lib/i18n";

type Status = "idle" | "loading" | "success" | "error";

export function ContactForm({ locale = "en-HK" }: { locale?: SiteLocale }) {
  const zh = locale === "zh-HK";
  const id = useId();
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formElement = event.currentTarget;
    setStatus("loading");
    setErrors({});
    setFormError("");
    const form = new FormData(formElement);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept-Language": locale },
        body: JSON.stringify({
          name: form.get("name"),
          email: form.get("email"),
          message: form.get("message"),
        }),
      });
      const data = (await response.json()) as { ok: boolean; errors?: Record<string, string>; error?: string };
      if (!response.ok || !data.ok) {
        const responseErrors = data.errors ?? {};
        setErrors(responseErrors);
        setFormError(data.error ?? (Object.keys(responseErrors).length ? "" : zh ? "未能傳送訊息，請再試一次。" : "We could not send your message. Try again."));
        setStatus("error");
        return;
      }
      setStatus("success");
      if (typeof window.gtag === "function") window.gtag("event", "contact_form_submit", { form: "contact" });
      formElement.reset();
    } catch {
      setFormError(zh ? "網絡連線有問題，請檢查連線後再試。" : "Network error. Check your connection and try again.");
      setStatus("error");
    }
  }

  const field = "w-full rounded-xl border border-border bg-surface-2 px-4 py-3 text-[16px] text-text outline-none placeholder:text-muted/60 focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent";
  const labels = zh
    ? {
        name: "姓名",
        email: "電郵地址 *",
        message: "訊息 *",
        placeholderName: "陳先生",
        placeholderEmail: "name@company.hk",
        placeholderMessage: "請告訴我們你的硬件、支援或搬遷需要…",
        sending: "傳送中…",
        submit: "提交",
        success: "多謝。我們已收到你的訊息，香港團隊會盡快回覆。",
      }
    : {
        name: "Your Name",
        email: "Email Address *",
        message: "Message *",
        placeholderName: "Alex Wong",
        placeholderEmail: "alex@company.hk",
        placeholderMessage: "Tell us about your hardware, support, or relocation timeline...",
        sending: "Sending…",
        submit: "Submit",
        success: "Thanks. We received your message and will reply from the Hong Kong desk.",
      };

  return (
    <form className="flex flex-col gap-4" onSubmit={onSubmit} noValidate aria-busy={status === "loading"}>
      <div className="flex flex-col gap-1.5">
        <label htmlFor={`${id}-name`} className="font-[family-name:var(--font-jetbrains)] text-[12px] font-medium tracking-[0.08em] text-muted">{labels.name}</label>
        <input id={`${id}-name`} name="name" autoComplete="name" placeholder={labels.placeholderName} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? `${id}-name-error` : undefined} className={field} />
        {errors.name ? <p id={`${id}-name-error`} className="text-[14px] text-error">{errors.name}</p> : null}
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor={`${id}-email`} className="font-[family-name:var(--font-jetbrains)] text-[12px] font-medium tracking-[0.08em] text-muted">{labels.email}</label>
        <input id={`${id}-email`} name="email" type="email" autoComplete="email" required placeholder={labels.placeholderEmail} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? `${id}-email-error` : undefined} className={field} />
        {errors.email ? <p id={`${id}-email-error`} className="text-[14px] text-error">{errors.email}</p> : null}
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor={`${id}-message`} className="font-[family-name:var(--font-jetbrains)] text-[12px] font-medium tracking-[0.08em] text-muted">{labels.message}</label>
        <textarea id={`${id}-message`} name="message" required rows={3} placeholder={labels.placeholderMessage} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? `${id}-message-error` : undefined} className={field} />
        {errors.message ? <p id={`${id}-message-error`} className="text-[14px] text-error">{errors.message}</p> : null}
      </div>
      <div className="pt-2">
        <Button type="submit" disabled={status === "loading"} className="disabled:cursor-not-allowed disabled:opacity-60">{status === "loading" ? labels.sending : labels.submit}</Button>
      </div>
      <div role="status" aria-live="polite" className="text-[14px]">
        {status === "success" ? <p className="text-accent">{labels.success}</p> : null}
        {status === "error" && formError ? <p className="text-error">{formError}</p> : null}
      </div>
    </form>
  );
}
