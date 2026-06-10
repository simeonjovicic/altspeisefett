"use client";

import { useEffect } from "react";

/**
 * Global scroll-reveal: observes all [data-reveal] elements and adds
 * .revealed when they enter the viewport. CSS is gated behind html.anim
 * so content stays visible without JS, and prefers-reduced-motion
 * disables everything.
 */
export function ScrollFx() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.documentElement.classList.add("anim");
    const els = Array.from(document.querySelectorAll("[data-reveal]"));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("revealed");
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );
    els.forEach((el) => io.observe(el));

    // hero recycle ring slowly rotates with scroll
    const ring = document.querySelector<SVGElement>(".hero-ring");
    let raf = 0;
    const onScroll = () => {
      if (!ring) return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        ring.style.transform = `rotate(${window.scrollY * 0.06}deg)`;
      });
    };
    if (ring) {
      window.addEventListener("scroll", onScroll, { passive: true });
    }
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return null;
}
