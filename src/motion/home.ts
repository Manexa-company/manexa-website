import { gsap } from "gsap";
import { drawFrom, headerOffset, isRtl, MQ, prepareDraw } from "./utils";

const q = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => root.querySelector<T>(sel);
const qa = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => Array.from(root.querySelectorAll<T>(sel));

function logoParts(id: string) {
  const svg = q<SVGSVGElement>(`svg[data-logo="${id}"]`);
  const part = (n: string) => svg?.querySelector<SVGElement>(`[data-part="${n}"]`) ?? null;
  return {
    svg,
    sq: [part("sq-tl"), part("sq-tr"), part("sq-bl"), part("sq-br")],
    bars: { top: part("bar-top"), left: part("bar-left"), right: part("bar-right"), bottom: part("bar-bottom") },
    dot: part("dot"),
  };
}

/** Bars grow from the joint they start at (the logo never mirrors). */
function barsFrom(b: ReturnType<typeof logoParts>["bars"]) {
  return [
    [b.top, { scaleX: 0, transformOrigin: "0% 50%" }],
    [b.right, { scaleY: 0, transformOrigin: "50% 0%" }],
    [b.bottom, { scaleX: 0, transformOrigin: "100% 50%" }],
    [b.left, { scaleY: 0, transformOrigin: "50% 100%" }],
  ] as const;
}

// ───────────────────────── 4.1 Hero intro (plays once on load) ─────────────────────────
function hero() {
  const L = logoParts("hero");
  if (!L.svg) return;
  const scatter = [[-60, -45, -18], [70, -55, 22], [-75, 50, 15], [55, 60, -24]];
  const tl = gsap.timeline({ delay: 0.1 });
  L.sq.forEach((s, i) => {
    if (!s) return;
    const [x, y, r] = scatter[i];
    tl.from(s, { x, y, rotation: r, scale: 0.6, opacity: 0, transformOrigin: "50% 50%", duration: 0.65, ease: "back.out(1.4)" }, i * 0.07);
  });
  barsFrom(L.bars).forEach(([el, from], i) => el && tl.from(el, { ...from, duration: 0.25, ease: "power2.out" }, 0.72 + i * 0.06));
  if (L.dot) tl.from(L.dot, { scale: 0, transformOrigin: "50% 50%", duration: 0.35, ease: "back.out(3)" }, 1.0);
  tl.from(qa("[data-hero-tag]"), { opacity: 0, y: 6, duration: 0.3, stagger: 0.05 }, 1.0);
}

// ───────────────────────── Pixel bands: light up, then gather into the logo ─────────────────────────
function pixelBands(desktop: boolean) {
  qa('[data-anim="pixel-band"]').forEach((band) => {
    const cells = qa("span", q(".pixel-grid", band)!);
    const logo = q(".pixel-logo", band);
    const cols = Number(getComputedStyle(band).getPropertyValue("--cols")) || 36;
    const tl = gsap.timeline({
      scrollTrigger: { trigger: band, start: "top 90%", end: desktop ? "bottom 30%" : "bottom 60%", scrub: 0.6 },
    });
    tl.fromTo(
      cells,
      { opacity: 0.1 },
      { opacity: 1, duration: 1, ease: "none", stagger: { each: 1 / cells.length, from: isRtl() ? "end" : "start", grid: [cells.length / cols, cols], axis: "x" } },
    );
    if (desktop && logo) {
      const lr = logo.getBoundingClientRect();
      const cx = lr.left + lr.width / 2;
      const cy = lr.top + lr.height / 2;
      tl.to(cells, {
        x: (_i: number, el: Element) => { const r = el.getBoundingClientRect(); return (cx - (r.left + r.width / 2)) * 0.9; },
        y: (_i: number, el: Element) => { const r = el.getBoundingClientRect(); return (cy - (r.top + r.height / 2)) * 0.9; },
        scale: 0.2,
        opacity: 0,
        duration: 0.8,
        ease: "power2.in",
        stagger: { each: 0.4 / cells.length, from: "edges" },
      }, ">-0.1");
      tl.from(logo, { scale: 0.2, opacity: 0, duration: 0.35, ease: "back.out(1.6)" }, ">-0.35");
    } else if (logo) {
      tl.from(logo, { scale: 0.6, opacity: 0, duration: 0.3 }, 0.5);
    }
  });
}

// ───────────────────────── 4.2 Vision: cards and statement fade in (no pin) ─────────────────────────
function visionReveal() {
  const section = q('[data-anim="vision"]');
  if (!section) return;
  qa("[data-vcard], [data-vstatement]", section).forEach((el) =>
    gsap.from(el, { opacity: 0, y: 24, duration: 0.6, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 85%", once: true } }),
  );
}

// ───────────────────────── 4.3 Services illustrations ─────────────────────────
function moneyFormat(n: number, template: string) {
  const unit = template.replace(/[\d\s  ]+/, "").trim();
  return `${Math.round(n).toLocaleString("fr-FR").replace(/ /g, " ")} ${unit}`;
}

function illusTimeline(root: Element): gsap.core.Timeline {
  const tl = gsap.timeline({ defaults: { ease: "power2.out" } });
  const kind = (root as HTMLElement).dataset.illus;
  if (kind === "visibility") {
    const qr = qa("[data-qr]", root);
    tl.fromTo(q(".pin-unknown", root), { opacity: 1, scale: 1 }, { opacity: 0, scale: 0.6, duration: 0.3 }, 0.3)
      .from(q(".pin-known", root), { scale: 0, opacity: 0, transformOrigin: "50% 100%", duration: 0.35, ease: "back.out(2)" }, 0.45)
      .from(q(".place-card", root), { y: 40, opacity: 0, duration: 0.5 }, 0.6)
      .from(qa(".place-card > *", root), { opacity: 0, y: 8, duration: 0.3, stagger: 0.06 }, 0.75)
      .from(q(".qr-card", root), { opacity: 0, scale: 0.9, duration: 0.3 }, 1.0)
      .from(qr, { scale: 0, opacity: 0, transformOrigin: "50% 50%", duration: 0.2, stagger: { each: 0.6 / qr.length, from: "start" } }, 1.1);
  } else if (kind === "management") {
    const total = q("[data-total]", root);
    const template = total?.textContent ?? "0";
    const value = Number(template.replace(/[^\d]/g, "")) || 0;
    const counter = { v: 0 };
    tl.fromTo(q(".notebook", root), { x: 60 * (isRtl() ? -1 : 1), y: 20, rotation: -2, scale: 1.05, opacity: 1, zIndex: 3 }, { x: 0, y: 0, rotation: -7, scale: 1, opacity: 0.55, zIndex: 0, duration: 0.7, clearProps: "zIndex" }, 0.2)
      .from(q(".ledger", root), { opacity: 0, y: 30, duration: 0.5 }, 0.5)
      .from(qa("[data-row]", root), { opacity: 0, x: -12 * (isRtl() ? -1 : 1), duration: 0.25, stagger: 0.1 }, 0.7)
      .to(counter, { v: value, duration: 0.6, ease: "power1.out", onUpdate: () => { if (total) total.textContent = moneyFormat(counter.v, template); } }, 1.1)
      .from(q(".chart-card", root), { opacity: 0, y: 20, duration: 0.4 }, 1.2)
      .from(qa("[data-bar]", root), { scaleY: 0, transformOrigin: "50% 100%", duration: 0.35, stagger: 0.06 }, 1.35)
      .from(q("[data-pop]", root), { scale: 0, opacity: 0, duration: 0.4, ease: "back.out(2.5)" }, 1.8);
  } else if (kind === "software") {
    const wires = qa<SVGGeometryElement>("[data-wire]", root);
    prepareDraw(wires);
    tl.fromTo(q(".fields-fr", root), { opacity: 1, x: 0 }, { opacity: 0, x: -20, duration: 0.35 }, 0.4)
      .from(q(".fields-ar", root), { opacity: 0, x: 20, duration: 0.4 }, 0.6)
      .from(q("[data-newfield]", root), { opacity: 0, y: -10, scale: 0.95, duration: 0.35 }, 1.0)
      .from(wires, { ...drawFrom(wires), duration: 0.5, stagger: 0.15 }, 1.2)
      .from(qa("[data-device]", root), { scale: 0, opacity: 0, duration: 0.35, ease: "back.out(2)", stagger: 0.15 }, 1.5);
  } else if (kind === "whatsapp") {
    tl.from(qa("[data-bubble]", root), { opacity: 0, y: 14, scale: 0.97, duration: 0.35, stagger: 0.45 }, 0.2);
  }
  return tl;
}

/** Each service illustration plays once when it comes into view (home and service pages, no pin). */
export function initIllustrations() {
  qa("[data-svc] [data-illus]").forEach((illus) => {
    const tl = illusTimeline(illus);
    tl.pause();
    gsap.timeline({ scrollTrigger: { trigger: illus, start: "top 75%", once: true, onEnter: () => { tl.play(0); } } });
  });
  const outro = q("[data-svc-outro]");
  if (outro) gsap.from(outro, { opacity: 0, y: 20, duration: 0.6, scrollTrigger: { trigger: outro, start: "top 85%", once: true } });
}

// ───────────────────────── 4.4 Software: horizontal track ─────────────────────────
function softwareDesktop() {
  const viewport = q("[data-sw-viewport]");
  const track = q("[data-sw-track]");
  if (!viewport || !track) return;
  const distance = () => Math.max(track.scrollWidth - viewport.clientWidth, 0);
  gsap.to(track, {
    x: () => distance() * (isRtl() ? 1 : -1),
    ease: "none",
    scrollTrigger: { trigger: viewport, start: () => `top top+=${headerOffset()}`, end: () => `+=${distance()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true, anticipatePin: 1 },
  });
}

// ───────────────────────── 4.5 Assistant: pinned phone, scrubbed conversation ─────────────────────────
function assistant(desktop: boolean) {
  const section = q('[data-anim="assistant"]');
  if (!section) return;
  const pinEl = desktop ? q("[data-as-pin]", section) : q("[data-phones]", section);
  const msgs = qa("[data-msg]", section);
  const points = qa("[data-point]", section);
  const staff = q("[data-staff-phone]", section);
  const notif = q("[data-notif]", section);
  if (!pinEl) return;
  const tl = gsap.timeline({
    defaults: { ease: "power2.out" },
    scrollTrigger: {
      trigger: pinEl,
      start: () => (desktop ? `top top+=${headerOffset()}` : `top top+=${headerOffset() + 8}`),
      end: desktop ? "+=2200" : "+=1100",
      pin: true,
      scrub: 0.6,
      anticipatePin: 1,
    },
  });
  // the first message and the first point are there from the start (the phone never looks empty)
  if (desktop) tl.from(points.slice(1), { opacity: 0.2, duration: 0.01 }, 0);
  msgs.forEach((m, i) => {
    if (i === 0) return;
    tl.from(m, { opacity: 0, y: 16, scale: 0.98, duration: 0.5 }, i * 0.8);
    const pi = Math.floor(i / 2); // point 1 with message 2, point 2 with message 4
    if (desktop && pi > 0 && i % 2 === 0 && points[pi]) tl.to(points[pi], { opacity: 1, duration: 0.4 }, i * 0.8);
  });
  const end = msgs.length * 0.8;
  // desktop: slides in from the side; mobile: from below (never wider than the screen)
  if (staff) tl.from(staff, desktop ? { x: 40 * (isRtl() ? -1 : 1), opacity: 0, duration: 0.6 } : { y: 30, opacity: 0, duration: 0.6 }, end - 0.6);
  if (notif) tl.from(notif, { scale: 0.85, opacity: 0, duration: 0.4, ease: "back.out(2)" }, end - 0.1);
  tl.to({}, { duration: 0.6 });
}

export function initHome(mm: gsap.MatchMedia) {
  mm.add(MQ.motion, () => {
    hero();
    visionReveal();
  });
  mm.add(MQ.desktop, () => {
    pixelBands(true);
    softwareDesktop();
    assistant(true);
  });
  mm.add(MQ.mobileMotion, () => {
    pixelBands(false);
    if (window.innerHeight >= 600) assistant(false);
  });
}
