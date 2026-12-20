/* ============================================================
   cursor.js — Custom cursor + magnetic buttons (desktop only)
   · Dot (instant) + lagging ring + ambient mouse glow
   · Hover / press / label states via data-cursor attributes
   · Magnetic pull for .magnetic elements
   ============================================================ */

(() => {
  "use strict";

  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const wide = window.innerWidth >= 1024;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!fine || !wide || reducedMotion || typeof window.gsap === "undefined") return;

  const dot = document.querySelector(".cursor-dot");
  const ring = document.querySelector(".cursor-ring");
  const glow = document.querySelector(".cursor-glow");
  const label = document.getElementById("cursorLabel");
  if (!dot || !ring || !glow) return;

  document.body.classList.add("has-cursor");

  /* ---------- positioning ---------- */
  const dotX = gsap.quickTo(dot, "x", { duration: 0.08, ease: "power2.out" });
  const dotY = gsap.quickTo(dot, "y", { duration: 0.08, ease: "power2.out" });

  const ringX = gsap.quickTo(ring, "x", { duration: 0.42, ease: "power3.out" });
  const ringY = gsap.quickTo(ring, "y", { duration: 0.42, ease: "power3.out" });

  const glowX = gsap.quickTo(glow, "x", { duration: 0.9, ease: "power2.out" });
  const glowY = gsap.quickTo(glow, "y", { duration: 0.9, ease: "power2.out" });

  let seen = false;
  window.addEventListener("pointermove", (e) => {
    if (!seen) {
      seen = true;
      gsap.set([dot, ring, glow], { x: e.clientX, y: e.clientY });
      gsap.to([dot, ring], { opacity: 1, duration: 0.3 });
    }
    dotX(e.clientX);
    dotY(e.clientY);
    ringX(e.clientX);
    ringY(e.clientY);
    glowX(e.clientX);
    glowY(e.clientY);
  }, { passive: true });

  /* start hidden until first move */
  gsap.set([dot, ring], { opacity: 0 });
  gsap.set(glow, { opacity: 0.85, scale: 0.9 });

  /* enter / leave window */
  document.documentElement.addEventListener("pointerleave", () => {
    gsap.to([dot, ring], { opacity: 0, duration: 0.3 });
    gsap.to(glow, { opacity: 0, duration: 0.4 });
  });
  document.documentElement.addEventListener("pointerenter", () => {
    gsap.to([dot, ring], { opacity: 1, duration: 0.3 });
    gsap.to(glow, { opacity: 0.85, duration: 0.4 });
  });

  /* ---------- interactive states ---------- */
  const HOVER_SEL = "a, button, [data-cursor], input, textarea, .filter-btn, .swiper-btn";
  const LABEL_SEL = '[data-cursor="view"]';

  document.addEventListener("pointerover", (e) => {
    const lblEl = e.target.closest(LABEL_SEL);
    if (lblEl) {
      label.textContent = lblEl.dataset.label || "VIEW";
      ring.classList.add("has-label");
      return;
    }
    if (e.target.closest(HOVER_SEL)) ring.classList.add("is-hover");
  });

  document.addEventListener("pointerout", (e) => {
    if (e.target.closest(LABEL_SEL)) ring.classList.remove("has-label");
    if (e.target.closest(HOVER_SEL)) ring.classList.remove("is-hover");
  });

  document.addEventListener("pointerdown", () => ring.classList.add("is-press"));
  document.addEventListener("pointerup", () => ring.classList.remove("is-press"));

  /* ---------- magnetic elements ---------- */
  const magnets = document.querySelectorAll(".magnetic");
  magnets.forEach((el) => {
    const strength = 0.35;

    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      const relX = e.clientX - (r.left + r.width / 2);
      const relY = e.clientY - (r.top + r.height / 2);
      gsap.to(el, {
        x: relX * strength,
        y: relY * strength,
        duration: 0.4,
        ease: "power3.out"
      });
    });

    el.addEventListener("pointerleave", () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1, 0.4)" });
    });
  });
})();
