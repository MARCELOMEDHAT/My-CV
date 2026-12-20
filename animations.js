/* ============================================================
   animations.js — GSAP cinematic animation system
   · Hero entrance timeline (fires after preloader)
   · Split-text reveals for every section title
   · ScrollTrigger reveals (sections, cards, stagger)
   · Timeline rail draw · counters · parallax · marquee
   · Lenis-friendly (ScrollTrigger.update handled in script.js)
   ============================================================ */

(() => {
  "use strict";

  const hasGSAP = typeof window.gsap !== "undefined";
  const hasST = hasGSAP && typeof window.ScrollTrigger !== "undefined";
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!hasGSAP || reducedMotion) {
    // No cinematic layer — leave all content visible and static.
    window.addEventListener("site:ready", () => {
      document.querySelectorAll(".hero-scroll, .site-nav").forEach((el) => (el.style.opacity = 1));
    }, { once: true });
    return;
  }
  if (hasST) gsap.registerPlugin(ScrollTrigger);

  const $ = (s, ctx = document) => ctx.querySelector(s);
  const $$ = (s, ctx = document) => Array.from(ctx.querySelectorAll(s));

  /* ---------- split helpers ---------- */
  const splitToChars = (el) => {
    if (!el || el.dataset.split === "done") return [];
    el.dataset.split = "done";
    const text = el.textContent;
    el.textContent = "";
    const chars = [];
    text.split("").forEach((ch) => {
      const span = document.createElement("span");
      span.className = "char";
      if (ch === " ") {
        span.innerHTML = "&nbsp;";
        span.style.display = "inline-block";
        span.style.width = "0.28em";
      } else {
        span.textContent = ch;
      }
      el.appendChild(span);
      chars.push(span);
    });
    return chars;
  };

  /* ============================================================
     INITIAL STATES (preloader covers the page while these set)
     ============================================================ */
  gsap.set(".hero-name .char", { yPercent: 120, opacity: 0 });
  gsap.set([".hero-tag", ".hero-title", ".hero-headline", ".hero-desc", ".hero-actions"],
    { y: 34, opacity: 0 });
  gsap.set(".hero-stats .stat", { y: 26, opacity: 0 });
  gsap.set([".site-nav", ".hero-scroll", ".hero-hud"], { opacity: 0 });
  gsap.set("#neural-canvas", { opacity: 0, scale: 1.08 });
  gsap.set(".marquee", { opacity: 0 });

  /* data-reveal / data-stagger initial states */
  gsap.set("[data-reveal]", { y: 44, opacity: 0 });
  gsap.set("[data-stagger]", { y: 54, opacity: 0, scale: 0.98 });
  gsap.set(".timeline-fill", { height: "0%" });

  /* ============================================================
     HERO ENTRANCE — plays when the preloader lifts
     ============================================================ */
  window.addEventListener("site:ready", () => {
    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

    tl.to("#neural-canvas", { opacity: 1, scale: 1, duration: 1.6, ease: "power2.out" }, 0)
      .to(".site-nav", { opacity: 1, y: 0, duration: 0.9 }, 0.15)
      .to(".hero-tag", { y: 0, opacity: 1, duration: 0.7 }, 0.25)
      .to(".hero-name .line-1 .char", { yPercent: 0, opacity: 1, duration: 1.05, stagger: 0.035 }, 0.35)
      .to(".hero-name .line-2 .char", { yPercent: 0, opacity: 1, duration: 1.05, stagger: 0.035 }, 0.55)
      .to(".hero-title", { y: 0, opacity: 1, duration: 0.8 }, 0.95)
      .to(".hero-headline", { y: 0, opacity: 1, duration: 0.8 }, 1.05)
      .to(".hero-desc", { y: 0, opacity: 1, duration: 0.8 }, 1.15)
      .to(".hero-actions", { y: 0, opacity: 1, duration: 0.7 }, 1.3)
      .to(".hero-stats .stat", { y: 0, opacity: 1, duration: 0.7, stagger: 0.12,
        onStart: startCounters }, 1.45)
      .to(".hero-scroll", { opacity: 1, duration: 0.8 }, 1.7)
      .to(".hero-hud", { opacity: 1, duration: 0.8 }, 1.75)
      .to(".marquee", { opacity: 1, duration: 0.9 }, 1.5);
  }, { once: true });

  /* ---------- animated counters (derived from real config data) ---------- */
  function startCounters() {
    $$(".stat").forEach((stat) => {
      const target = parseInt(stat.dataset.count, 10) || 0;
      const suffix = stat.dataset.suffix || "";
      const numEl = stat.querySelector("[data-stat-target]");
      const state = { v: 0 };
      gsap.to(state, {
        v: target,
        duration: 1.8,
        ease: "power3.out",
        onUpdate: () => { numEl.textContent = Math.round(state.v) + suffix; }
      });
    });
  }

  /* ============================================================
     SECTION HEADS — index line + split title reveal
     ============================================================ */
  const headData = [];
  $$("[data-head]").forEach((head) => {
    const title = head.querySelector(".section-title");
    const chars = splitToChars(title);
    const idx = head.querySelector(".section-index");
    const sub = head.querySelector(".section-sub");
    if (chars.length) gsap.set(chars, { yPercent: 110, opacity: 0 });
    gsap.set([idx, sub].filter(Boolean), { opacity: 0, y: 18 });
    headData.push({ head, chars, idx, sub });
  });

  /* contact big title (pre-split in render as .char-i) */
  const contactChars = $$("#contactTitle .char-i");
  gsap.set(contactChars, { yPercent: 110, opacity: 0, rotateX: -55 });
  gsap.set("#contactSub", { opacity: 0, y: 20 });

  /* ============================================================
     SCROLLTRIGGER REVEALS
     ============================================================ */
  if (hasST) {

    /* section heads */
    headData.forEach(({ head, chars, idx, sub }) => {
      ScrollTrigger.create({
        trigger: head,
        start: "top 82%",
        once: true,
        onEnter: () => {
          if (idx) gsap.to(idx, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" });
          if (chars.length) gsap.to(chars, { yPercent: 0, opacity: 1, duration: 0.9, stagger: 0.02, ease: "power4.out", delay: 0.1 });
          if (sub) gsap.to(sub, { opacity: 1, y: 0, duration: 0.8, delay: 0.35, ease: "power3.out" });
        }
      });
    });

    /* contact title */
    ScrollTrigger.create({
      trigger: "#contactTitle",
      start: "top 85%",
      once: true,
      onEnter: () => {
        gsap.to(contactChars, { yPercent: 0, opacity: 1, rotateX: 0, duration: 1, stagger: 0.018, ease: "power4.out" });
        gsap.to("#contactSub", { opacity: 1, y: 0, duration: 0.8, delay: 0.5, ease: "power3.out" });
      }
    });

    /* generic reveals */
    ScrollTrigger.batch("[data-reveal]", {
      start: "top 88%",
      once: true,
      onEnter: (batch) => gsap.to(batch, { y: 0, opacity: 1, duration: 0.9, stagger: 0.09, ease: "power3.out", overwrite: true })
    });

    /* staggered cards (skills · projects) */
    ScrollTrigger.batch("[data-stagger]", {
      start: "top 90%",
      once: true,
      onEnter: (batch) => gsap.to(batch, { y: 0, opacity: 1, scale: 1, duration: 0.9, stagger: 0.08, ease: "power3.out", overwrite: true })
    });

    /* timeline — rail draws as you scroll + items pop in */
    (() => {
      const rail = $(".timeline");
      if (rail) {
        gsap.to(".timeline-fill", {
          height: "100%",
          ease: "none",
          scrollTrigger: { trigger: ".timeline", start: "top 72%", end: "bottom 55%", scrub: 0.6 }
        });
      }
      $$(".tl-item").forEach((item, i) => {
        gsap.fromTo(item,
          { y: 48, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 0.9, ease: "power3.out", delay: (i % 2) * 0.08,
            scrollTrigger: { trigger: item, start: "top 88%", once: true }
          });
      });
    })();

    /* project image parallax */
    $$(".project-media img").forEach((img) => {
      gsap.fromTo(img, { yPercent: -5 }, {
        yPercent: 5, ease: "none",
        scrollTrigger: { trigger: img.closest(".project-card"), start: "top bottom", end: "bottom top", scrub: 1 }
      });
    });

    /* parallax orbs drift against scroll */
    gsap.utils.toArray(".orb").forEach((orb) => {
      gsap.to(orb, {
        y: -140,
        ease: "none",
        scrollTrigger: { trigger: orb.parentElement, start: "top bottom", end: "bottom top", scrub: 1.2 }
      });
    });

    /* hero cinematic exit — content drifts up & fades as you leave */
    gsap.to(".hero-copy", {
      y: -90, opacity: 0.25, ease: "none",
      scrollTrigger: { trigger: "#home", start: "top top", end: "bottom 35%", scrub: 0.8 }
    });
    gsap.to("#neural-canvas", {
      y: 110, ease: "none",
      scrollTrigger: { trigger: "#home", start: "top top", end: "bottom top", scrub: 1 }
    });

    /* marquee — infinite loop + scroll-velocity coupling */
    (() => {
      const track = $("#marqueeTrack");
      if (!track) return;
      const loop = gsap.to(track, { xPercent: -50, repeat: -1, duration: 26, ease: "none" });

      let boost = 1;
      const speedUp = (v) => {
        boost = 1 + Math.min(Math.abs(v) / 1400, 4);
        gsap.to(loop, { timeScale: boost, duration: 0.25, overwrite: true });
        gsap.to(loop, { timeScale: 1, duration: 1.6, delay: 0.35, overwrite: false });
      };

      if (window.Lenis) {
        window.__lenisHook = true; // marker (lenis instance is in script.js scope)
      }
      ScrollTrigger.create({
        onUpdate: (self) => speedUp(self.getVelocity())
      });
    })();

    /* footer gentle rise */
    gsap.from(".footer-top > *", {
      y: 26, opacity: 0, stagger: 0.08, duration: 0.8, ease: "power3.out",
      scrollTrigger: { trigger: ".footer", start: "top 88%", once: true }
    });
  }

  /* ============================================================
     REFRESH — after everything (fonts, images) settles
     ============================================================ */
  window.addEventListener("load", () => {
    if (hasST) ScrollTrigger.refresh();
  });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => { if (hasST) ScrollTrigger.refresh(); });
  }
})();
