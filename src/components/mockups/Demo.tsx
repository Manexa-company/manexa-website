"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";

type Props = {
  steps: string[];
  label: string; // accessible description of the demo
  pauseLabel: string;
  playLabel: string;
  stepMs?: number;
  color?: string;
  children: ReactNode; // the app window (server-rendered), elements use data-show / data-hide / data-cursor-step
};

/**
 * Scripted product demo: app window + animated cursor + step pills that fill like progress bars.
 * - Server HTML shows the LAST step (complete, readable without JS).
 * - Autoplays only when ≥ 50 % visible; pauses off-screen; visible pause button.
 * - prefers-reduced-motion: never autoplays (pills still let you browse the steps).
 */
export function Demo({ steps, label, pauseLabel, playLabel, stepMs = 2400, color, children }: Props) {
  const last = steps.length - 1;
  const [step, setStep] = useState(last);
  const [playing, setPlaying] = useState(false);
  const [mode, setMode] = useState<"auto" | "paused" | "play">("auto"); // "auto" = play when visible unless reduced motion
  const [inView, setInView] = useState(false);
  const [reduced, setReduced] = useState(true);
  const root = useRef<HTMLDivElement>(null);
  const win = useRef<HTMLDivElement>(null);
  const cursor = useRef<HTMLSpanElement>(null);
  const fills = useRef<(HTMLSpanElement | null)[]>([]);
  const elapsed = useRef(0);
  const started = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.intersectionRatio >= 0.5), { threshold: [0, 0.5, 1] });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // start / pause depending on visibility, user choice and reduced motion
  useEffect(() => {
    const should = mode === "play" ? inView : mode === "paused" ? false : inView && !reduced;
    if (should && !started.current) {
      started.current = true;
      elapsed.current = 0;
      setStep(0);
    }
    setPlaying(should);
  }, [inView, mode, reduced]);

  // progress loop (no React re-render per frame: pill fills are updated directly)
  useEffect(() => {
    fills.current.forEach((f, i) => {
      if (f) f.style.transform = `scaleX(${i < step ? 1 : i === step && !started.current ? 1 : 0})`;
    });
    if (!playing) {
      const f = fills.current[step];
      if (f && started.current) f.style.transform = `scaleX(${Math.min(elapsed.current / stepMs, 1)})`;
      return;
    }
    let raf = 0;
    let prev = performance.now();
    const hold = step === last ? stepMs * 1.4 : stepMs;
    const tick = (now: number) => {
      elapsed.current += now - prev;
      prev = now;
      const f = fills.current[step];
      if (f) f.style.transform = `scaleX(${Math.min(elapsed.current / hold, 1)})`;
      if (elapsed.current >= hold) {
        elapsed.current = 0;
        setStep((s) => (s >= last ? 0 : s + 1));
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, step, last, stepMs]);

  // move the cursor to the element targeted by this step
  useEffect(() => {
    const w = win.current;
    const c = cursor.current;
    if (!w || !c) return;
    const target = w.querySelector<HTMLElement>(`[data-cursor-step="${step}"]`);
    if (!target || !started.current) {
      c.style.opacity = "0";
      return;
    }
    const wr = w.getBoundingClientRect();
    const tr = target.getBoundingClientRect();
    const x = tr.left - wr.left + tr.width * 0.6;
    const y = tr.top - wr.top + tr.height * 0.55;
    c.style.opacity = "1";
    c.style.transform = `translate(${x}px, ${y}px)`;
    c.classList.remove("click");
    const t = window.setTimeout(() => c.classList.add("click"), 650);
    return () => window.clearTimeout(t);
  }, [step]);

  const goTo = useCallback((i: number) => {
    started.current = true;
    elapsed.current = 0;
    setStep(i);
  }, []);

  return (
    <div className={`demo ${playing ? "is-playing" : "is-paused"}`} ref={root} data-step={step} style={color ? { ["--c" as string]: color } : undefined}>
      <div className="demo-window graph" ref={win} role="img" aria-label={`${label} : ${steps.join(" → ")}`}>
        <div aria-hidden="true" className="demo-inner">{children}</div>
        <span className="demo-cursor" ref={cursor} aria-hidden="true">
          <svg viewBox="0 0 24 24"><path d="M5 3l14 8-6.5 1.5L10 19z" /></svg>
        </span>
      </div>
      <div className="demo-controls">
        <ol className="demo-pills">
          {steps.map((s, i) => (
            <li key={s}>
              <button type="button" onClick={() => goTo(i)} aria-current={i === step ? "step" : undefined}>
                <span className="pill-fill" ref={(el) => { fills.current[i] = el; }} aria-hidden="true" />
                <span className="pill-text"><span className="num">{i + 1}</span> {s}</span>
              </button>
            </li>
          ))}
        </ol>
        <button
          type="button"
          className="icon-btn demo-toggle"
          onClick={() => setMode(playing ? "paused" : "play")}
          aria-pressed={!playing}
          aria-label={playing ? pauseLabel : playLabel}
          title={playing ? pauseLabel : playLabel}
        >
          <Icon name={playing ? "pause" : "play"} />
        </button>
      </div>
    </div>
  );
}
