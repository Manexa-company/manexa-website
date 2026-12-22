"use client";

import { useState } from "react";
import { Icon } from "./Icon";

/** Phone number as selectable text + copy button (button works only with JS; the number stays selectable). */
export function CopyPhone({ display, tel, copyLabel, copiedLabel }: { display: string; tel: string; copyLabel: string; copiedLabel: string }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(display.replace(/\s/g, ""));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked: the number is still selectable */
    }
  }
  return (
    <span className="copy-phone">
      <a href={`tel:${tel}`} className="phone-number num">{display}</a>
      <button type="button" className="icon-btn" onClick={copy} aria-label={copied ? copiedLabel : copyLabel} title={copyLabel}>
        <Icon name={copied ? "check" : "copy"} />
      </button>
      <span className="sr-only" aria-live="polite">{copied ? copiedLabel : ""}</span>
    </span>
  );
}
