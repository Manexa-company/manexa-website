"use client";

import { useState, type FormEvent } from "react";
import type { Dict, Locale } from "@/i18n";
import { Icon } from "@/components/ui/Icon";

/**
 * v1: the form does not post anywhere. On submit it builds a WhatsApp message with every field
 * and opens wa.me. Hook for a real backend later: set FORM_ENDPOINT and the fields are POSTed there first.
 * Without JavaScript, visitors use the WhatsApp button and the phone number shown next to the form.
 */
export const FORM_ENDPOINT: string | null = null; // TODO (optionnel) : URL d'un service de formulaire

export function ContactForm({ labels, whatsapp, locale }: { labels: Dict["contactPage"]; whatsapp: string; locale: Locale }) {
  const [sent, setSent] = useState(false);
  const f = labels.fields;

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const needs = fd.getAll("need").map(String);
    const lines = [
      labels.waIntro,
      `${f.name} : ${fd.get("name") ?? ""}`,
      `${f.business} : ${fd.get("business") ?? ""}`,
      `${f.wilaya} : ${fd.get("wilaya") ?? ""}`,
      `${f.phone} : ${fd.get("phone") ?? ""}`,
      needs.length ? `${f.need} : ${needs.join(", ")}` : "",
      `${f.message} : ${fd.get("message") ?? ""}`,
    ].filter(Boolean);
    const text = locale === "ar" ? lines.map((l) => l.replace(" : ", ": ")).join("\n") : lines.join("\n");
    if (FORM_ENDPOINT) {
      try {
        await fetch(FORM_ENDPOINT, { method: "POST", body: fd });
      } catch {
        /* the WhatsApp step below still works */
      }
    }
    window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    setSent(true);
  }

  return (
    <form className="contact-form" onSubmit={onSubmit} aria-labelledby="form-title">
      <h2 id="form-title">{labels.formTitle}</h2>
      <p className="form-note" style={{ marginTop: 0 }}>{labels.formNote}</p>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="cf-name">{f.name} <small>({labels.required})</small></label>
          <input id="cf-name" name="name" required autoComplete="name" />
        </div>
        <div className="field">
          <label htmlFor="cf-business">{f.business}</label>
          <input id="cf-business" name="business" autoComplete="organization" />
        </div>
        <div className="field">
          <label htmlFor="cf-wilaya">{f.wilaya}</label>
          <input id="cf-wilaya" name="wilaya" autoComplete="address-level1" />
        </div>
        <div className="field">
          <label htmlFor="cf-phone">{f.phone} <small>({labels.required})</small></label>
          <input id="cf-phone" name="phone" type="tel" required autoComplete="tel" inputMode="tel" dir="ltr" />
        </div>
        <div className="field full">
          <fieldset>
            <legend>{f.need}</legend>
            <div className="checks">
              {labels.needs.map((n) => (
                <label key={n}><input type="checkbox" name="need" value={n} />{n}</label>
              ))}
            </div>
          </fieldset>
        </div>
        <div className="field full">
          <label htmlFor="cf-message">{f.message}</label>
          <textarea id="cf-message" name="message" />
        </div>
      </div>
      <div className="btn-row" style={{ marginTop: 20 }}>
        <button className="btn btn-primary" type="submit">
          <Icon name="chat" className="ico-accent" />
          {labels.submit}
        </button>
      </div>
      <p className="sr-only" aria-live="polite">{sent ? "WhatsApp" : ""}</p>
    </form>
  );
}
