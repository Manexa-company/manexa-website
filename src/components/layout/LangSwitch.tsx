"use client";

import type { MouseEvent } from "react";
import { withBase } from "@/config/site";

/**
 * Plain link to the same page in the other language. With JavaScript, it also keeps
 * the visitor on the same section: it appends the id of the section currently in view.
 */
export function LangSwitch({ href, label, short, lang }: { href: string; label: string; short: string; lang: string }) {
  function onClick(e: MouseEvent<HTMLAnchorElement>) {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main [id]"));
    const probe = window.innerHeight * 0.35;
    let current = "";
    for (const s of sections) {
      const r = s.getBoundingClientRect();
      if (r.top <= probe && r.bottom > probe) current = s.id;
    }
    if (current && current !== "main") {
      e.preventDefault();
      window.location.href = `${withBase(href)}#${current}`;
    }
  }
  return (
    <a className="lang-link" href={withBase(href)} hrefLang={lang} lang={lang} aria-label={label} title={label} onClick={onClick}>
      <span className="lang-full">{label}</span>
      <span className="lang-short" aria-hidden="true">{short}</span>
    </a>
  );
}
