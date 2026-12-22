"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";

/** Continuous strip of EXAMPLE events (clearly labelled as an illustration), with a pause button.
 *  Stops when out of view and never moves with prefers-reduced-motion (CSS). */
export function Ticker({ label, events, bigNumber, bigLabel, pauseLabel, playLabel }: {
  label: string; events: string[]; bigNumber: string; bigLabel: string; pauseLabel: string; playLabel: string;
}) {
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(true);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const running = !paused && visible;
  const items = events.map((e) => {
    const [what, ...rest] = e.split(" · ");
    return { what, rest: rest.join(" · ") };
  });
  return (
    <section className={`ticker ${running ? "" : "is-paused"}`} ref={ref} aria-label={label}>
      <div className="frame ticker-frame">
        <div className="ticker-big">
          <span className="num">{bigNumber}</span>
          <span>{bigLabel}</span>
        </div>
        <div className="ticker-main">
          <div className="ticker-head">
            <span className="ticker-label">{label}</span>
            <button type="button" className="icon-btn" onClick={() => setPaused((p) => !p)} aria-pressed={paused} aria-label={paused ? playLabel : pauseLabel} title={paused ? playLabel : pauseLabel}>
              <Icon name={paused ? "play" : "pause"} />
            </button>
          </div>
          <div className="ticker-window">
            <ul className="ticker-track">
              {[0, 1].map((copy) =>
                items.map((it, i) => (
                  <li key={`${copy}-${i}`} aria-hidden={copy === 1 ? true : undefined} className="ticker-card">
                    <span className="ticker-dot" aria-hidden="true" />
                    <strong>{it.what}</strong>
                    <span>{it.rest}</span>
                  </li>
                )),
              )}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
