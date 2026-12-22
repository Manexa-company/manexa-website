import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { initHome, initIllustrations } from "./home";
import { drawFrom, headerOffset, isRtl, MQ, prepareDraw } from "./utils";

/**
 * Motion rules (see README):
 * - HTML/CSS is the final state; GSAP only animates FROM a "before" state → no content hidden without JS.
 * - prefers-reduced-motion: nothing here runs (no Lenis, no pin, no scrub): pages stay in their final state.
 * - Only transform / opacity (and SVG stroke-dashoffset) are animated.
 * - Desktop / mobile variants through gsap.matchMedia(); everything is reverted on cleanup.
 */

function initCommon(mm: gsap.MatchMedia) {
  mm.add(MQ.motion, () => {
    // segmented dividers: segments slide in from alternating sides
    gsap.utils.toArray<HTMLElement>('[data-anim="seg"]').forEach((seg) => {
      gsap.from(seg.children, {
        scaleX: 0,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: { trigger: seg, start: "top 92%", once: true },
      });
    });

    // counters (real figures only)
    gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
      const target = Number(el.dataset.count);
      const obj = { v: 0 };
      gsap.to(obj, {
        v: target,
        duration: 1.1,
        ease: "power2.out",
        snap: { v: 1 },
        onUpdate: () => { el.textContent = String(obj.v); },
        scrollTrigger: { trigger: el, start: "top 90%", once: true },
      });
    });

    // requirement checklist ticks itself
    const req = document.querySelector('[data-anim="requirements"]');
    if (req) {
      const items = gsap.utils.toArray<HTMLElement>("[data-req]", req);
      const checks = items.map((i) => i.querySelector("path") as SVGGeometryElement);
      prepareDraw(checks);
      const tl = gsap.timeline({ scrollTrigger: { trigger: req, start: "top 70%", once: true } });
      items.forEach((item, i) => {
        tl.from(item, { opacity: 0.35, duration: 0.25 }, i * 0.14)
          .from(checks[i], { ...drawFrom([checks[i]]), duration: 0.3, ease: "power2.out" }, i * 0.14 + 0.08)
          .from(item.querySelector(".req-box"), { scale: 0.6, duration: 0.3, ease: "back.out(2)" }, i * 0.14);
      });
    }

    // how we work: the line draws, step squares fill
    const how = document.querySelector('[data-anim="how"]');
    if (how) {
      const line = how.querySelector("[data-how-line]");
      const vertical = window.matchMedia("(max-width: 767px)").matches;
      const fills = gsap.utils.toArray<HTMLElement>(".how-fill", how);
      const tl = gsap.timeline({ scrollTrigger: { trigger: how, start: "top 75%", end: "bottom 60%", scrub: 0.5 } });
      tl.from(line, vertical ? { scaleY: 0, ease: "none", duration: 1 } : { scaleX: 0, ease: "none", duration: 1 }, 0);
      fills.forEach((f, i) => tl.from(f, { scale: 0, duration: 0.12, ease: "back.out(2)" }, (i / Math.max(fills.length - 1, 1)) * 0.88));
    }

    // who we help: icons light up in sequence
    const who = document.querySelector('[data-anim="who"]');
    if (who) {
      gsap.from(gsap.utils.toArray("[data-who]", who), {
        opacity: 0.25,
        duration: 0.35,
        stagger: 0.12,
        ease: "power1.out",
        scrollTrigger: { trigger: who, start: "top 70%", once: true },
      });
      gsap.from(gsap.utils.toArray("[data-who] svg", who), {
        scale: 0.6,
        duration: 0.4,
        stagger: 0.12,
        ease: "back.out(2.2)",
        scrollTrigger: { trigger: who, start: "top 70%", once: true },
      });
    }

    // assistant diagram: arrows draw on scroll
    gsap.utils.toArray<HTMLElement>('[data-anim="diagram"]').forEach((dg) => {
      const paths = gsap.utils.toArray<SVGGeometryElement>("[data-draw]", dg);
      prepareDraw(paths);
      const tl = gsap.timeline({ scrollTrigger: { trigger: dg, start: "top 80%", end: "center 50%", scrub: 0.5 } });
      tl.from(dg.querySelector(".dg-in"), { opacity: 0, y: 16, duration: 0.2 })
        .from(dg.querySelectorAll(".dg-a1 [data-draw]"), { ...drawFrom(paths), duration: 0.25 })
        .from(dg.querySelector(".dg-core"), { opacity: 0, scale: 0.9, duration: 0.2 })
        .from(dg.querySelectorAll(".dg-a2 [data-draw]"), { ...drawFrom(paths), duration: 0.3, stagger: 0.05 })
        .from(dg.querySelectorAll(".dg-out"), { opacity: 0, x: 16 * (isRtl() ? -1 : 1), duration: 0.2, stagger: 0.06 }, "<0.1");
    });
  });
}

export function start(): () => void {
  const html = document.documentElement;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  gsap.registerPlugin(ScrollTrigger);

  let lenis: Lenis | null = null;
  let raf: ((t: number) => void) | null = null;
  if (!reduced) {
    html.classList.add("motion");
    lenis = new Lenis({ autoRaf: false, anchors: { offset: -headerOffset() }, duration: 1.05 });
    lenis.on("scroll", ScrollTrigger.update);
    raf = (time: number) => lenis?.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
  }

  const mm = gsap.matchMedia();
  initCommon(mm);
  mm.add(MQ.motion, () => initIllustrations());
  if (document.querySelector('[data-page="home"]')) initHome(mm);

  // fonts can change heights: refresh once they are ready
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  // a hash in the URL (language switch keeps the section): jump there after pins are measured
  if (location.hash) {
    const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (target) requestAnimationFrame(() => (lenis ? lenis.scrollTo(target, { immediate: true, offset: -headerOffset() }) : target.scrollIntoView()));
  }

  return () => {
    mm.revert();
    ScrollTrigger.getAll().forEach((t) => t.kill());
    if (raf) gsap.ticker.remove(raf);
    lenis?.destroy();
    html.classList.remove("motion");
  };
}
