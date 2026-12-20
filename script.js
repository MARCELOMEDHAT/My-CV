/* ============================================================
   script.js — Core application logic
   · Renders ALL content from js/config.js (single source of truth)
   · Preloader with animated percentage
   · Lenis smooth scroll + ScrollTrigger sync
   · Nav behavior + mobile menu + active section
   · Three.js neural network (hero)
   · 2D particle field (page background)
   · Skills filter + expandable cards · Swiper interests
   · Contact form validation (honest, no fake backend)
   ============================================================ */

(() => {
  "use strict";

  const C = window.SITE_CONFIG;
  if (!C) {
    console.error("[portfolio] SITE_CONFIG missing — check js/config.js");
    return;
  }

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const esc = (s) =>
    String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  const isTouch = window.matchMedia("(hover: none)").matches;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Prefer native smooth behavior fallback if libs missing */
  const hasGSAP = typeof window.gsap !== "undefined";
  const hasLenis = typeof window.Lenis !== "undefined";
  const hasST = hasGSAP && typeof window.ScrollTrigger !== "undefined";
  if (hasST) gsap.registerPlugin(ScrollTrigger);

  /* ============================================================
     1 · RENDER — build every dynamic block from config
     ============================================================ */

  const renderHero = () => {
    const { identity: I, hero: H } = C;

    $("#heroTag").innerHTML = esc(H.tag);
    $("#heroName").innerHTML =
      `<span class="line line-1">${splitChars(I.nameLine1 || "RAMADAN")}</span>` +
      `<span class="line line-2">${splitChars(I.nameLine2 || "MEDHAT")}</span>`;
    $("#heroTitle").innerHTML =
      `<span class="t-accent">${esc(H.titleAccent)}</span>` +
      `<span class="t-sep">·</span>` +
      `<span class="t-rest">${esc(H.titleRest)}</span>`;
    $("#heroHeadline").textContent = H.headline;
    $("#heroDesc").textContent = I.description;

    // CTAs
    const primary = $(".hero-actions .btn-primary");
    primary.href = H.ctaPrimary.href || "#projects";
    primary.querySelector("span").textContent = H.ctaPrimary.label;

    const cv = $("#cvBtn");
    if (H.ctaSecondary.href === "auto" && I.cvUrl) {
      cv.href = I.cvUrl;
      cv.setAttribute("download", "");
    } else if (H.ctaSecondary.href !== "auto") {
      cv.href = H.ctaSecondary.href || "#";
    }

    $("#hudCoords").textContent = I.metaIndex;

    // Stats — derived from real config data (nothing invented)
    const techCount = C.skills.categories.reduce((n, c) => n + c.skills.length, 0);
    const stats = [
      { num: C.skills.categories.length, label: "Skill Domains" },
      { num: techCount, label: "Tools & Technologies", suffix: "+" },
      { num: C.interests.items.length, label: "Focus Areas" }
    ];
    $("#heroStats").innerHTML = stats.map((s, i) => `
      <div class="stat" data-count="${s.num}" data-suffix="${s.suffix || ""}">
        <span class="stat-num" data-stat-target>0${s.suffix || ""}</span>
        <span class="stat-label">${esc(s.label)}</span>
      </div>`).join("");
  };

  const splitChars = (text) =>
    String(text).split("").map((ch) =>
      ch === " " ? `<span class="char">&nbsp;</span>` : `<span class="char">${esc(ch)}</span>`
    ).join("");

  const renderNav = () => {
    // Mobile menu links mirror the desktop nav
    const links = $$("#navLinks .nav-link").map((a, i) => ({
      href: a.getAttribute("href"),
      label: a.textContent.trim(),
      num: String(i + 1).padStart(2, "0")
    }));
    $(".mm-links").innerHTML = links.map((l) =>
      `<a href="${esc(l.href)}" data-section="${esc(l.href.slice(1))}"><span class="mm-num">${l.num}</span>${esc(l.label)}</a>`
    ).join("");

    // Socials in menu + footer
    const socialHTML = C.socials.map((s) =>
      `<a href="${esc(s.href)}" target="_blank" rel="noopener" aria-label="${esc(s.label)}" data-cursor="link"><i data-lucide="${esc(s.icon)}"></i></a>`
    ).join("");
    $("#mmSocials").innerHTML = socialHTML;
    $("#footerSocials").innerHTML = socialHTML;

    // Footer nav
    $("#footerNav").innerHTML = links.map((l) =>
      `<a href="${esc(l.href)}">${esc(l.label)}</a>`
    ).join("");
  };

  const renderMarquee = () => {
    const chunk = C.marquee.map((w, i) =>
      `<span class="${i % 3 === 1 ? "filled" : ""}">${esc(w)}</span><span class="sep">✦</span>`
    ).join("");
    $("#marqueeTrack").innerHTML =
      `<div class="marquee-chunk">${chunk}</div><div class="marquee-chunk" aria-hidden="true">${chunk}</div>`;
  };

  const renderAbout = () => {
    const A = C.about;
    $("#aboutIndex").textContent = A.index;
    $("#aboutTitle").textContent = A.title;
    $("#aboutSub").textContent = A.sub;

    $("#aboutText").innerHTML = A.blocks.map((b, i) => `
      <div class="about-block" data-reveal>
        <h3><span class="blk-idx">${String(i + 1).padStart(2, "0")}</span>${esc(b.heading)}</h3>
        <p>${placeholderize(b.text)}</p>
      </div>`).join("");

    $("#aboutInfo").innerHTML = A.infoList.map((it) => `
      <li>
        <span class="info-ic"><i data-lucide="${esc(it.icon)}"></i></span>
        <div>
          <div class="info-label">${esc(it.label)}</div>
          <div class="info-value ${isPlaceholder(it.value) ? "ph-text" : ""}">${esc(it.value)}</div>
        </div>
      </li>`).join("");
    $("#aboutNote").textContent = A.note;
  };

  const isPlaceholder = (v) => /^\s*\[/.test(String(v));
  const placeholderize = (text) =>
    isPlaceholder(text) ? `<span class="ph">${esc(text)}</span>` : esc(text);

  const renderSkills = () => {
    const S = C.skills;
    $("#skillsIndex").textContent = S.index;
    $("#skillsTitle").textContent = S.title;
    $("#skillsSub").textContent = S.sub;
    $("#skillsNote").textContent = S.note;

    // Filter buttons
    $("#skillsFilter").innerHTML =
      `<button class="filter-btn is-active" data-filter="all" role="tab" aria-selected="true">All</button>` +
      S.categories.map((c) =>
        `<button class="filter-btn" data-filter="${esc(c.id)}" role="tab" aria-selected="false">${esc(c.name)}</button>`
      ).join("");

    // Cards
    $("#skillsGrid").innerHTML = S.categories.map((c, i) => {
      const rows = c.skills.map((s) => {
        const lvl = typeof s.level === "number" && s.level >= 0 && s.level <= 100;
        return `
        <div class="skill-row">
          <div class="skill-row-top">
            <span class="skill-row-name">${esc(s.name)}</span>
            ${lvl ? `<span class="mono">${s.level}%</span>` : ""}
          </div>
          ${lvl ? `
          <div class="level-bar"><div class="level-fill" data-level="${s.level}"></div></div>` : ""}
          <span class="skill-row-note">${esc(s.note || "")}</span>
        </div>`;
      }).join("");

      return `
      <article class="skill-card glass" data-cat="${esc(c.id)}" data-expandable data-cursor="link" tabindex="0"
               aria-expanded="false" aria-label="${esc(c.name)} — click to expand">
        <div class="skill-head">
          <span class="skill-ic"><i data-lucide="${esc(c.icon)}"></i></span>
          <h3 class="skill-name">${esc(c.name)}</h3>
          <span class="skill-count">${c.skills.length} skills</span>
        </div>
        <div class="skill-chips">
          ${c.skills.map((s) => `<span class="chip">${esc(s.name)}</span>`).join("")}
        </div>
        <div class="skill-expand">
          <div class="skill-expand-inner">${rows}</div>
        </div>
      </article>`;
    }).join("");

    // Stagger-friendly: mark cards
    $$("#skillsGrid .skill-card").forEach((card) => card.setAttribute("data-stagger", ""));
  };

  const renderProjects = () => {
    const P = C.projects;
    $("#projectsIndex").textContent = P.index;
    $("#projectsTitle").textContent = P.title;
    $("#projectsSub").textContent = P.sub;
    $("#projectsBanner").innerHTML =
      `<i data-lucide="info"></i><p>${esc(P.banner)}</p>`;

    $("#projectsGrid").innerHTML = P.items.map((p, i) => {
      const featured = i === 0 ? "is-featured" : "";
      const gh = p.github
        ? `<a class="project-link" href="${esc(p.github)}" target="_blank" rel="noopener" data-cursor="link"><i data-lucide="github"></i><span>GitHub</span></a>`
        : `<span class="project-link is-disabled" title="Add your repository URL in js/config.js"><i data-lucide="github"></i><span>GitHub</span></span>`;
      const demo = p.demo
        ? `<a class="project-link" href="${esc(p.demo)}" target="_blank" rel="noopener" data-cursor="link"><i data-lucide="external-link"></i><span>Live Demo</span></a>`
        : `<span class="project-link is-disabled" title="No live demo yet — add a URL in js/config.js"><i data-lucide="external-link"></i><span>Live Demo</span></span>`;

      return `
      <article class="project-card glass ${featured}" data-stagger data-cursor="view" data-label="VIEW">
        <div class="project-media">
          <div class="project-badges">
            <span class="badge badge-cat">${esc(p.category)}</span>
            ${p.isPlaceholder ? `<span class="badge badge-ph">Editable Slot</span>` : ""}
          </div>
          <img src="${esc(p.image)}" alt="${esc(p.name)} — placeholder visual" loading="lazy" />
        </div>
        <div class="project-body">
          <h3 class="project-name">${esc(p.name)}</h3>
          <div class="project-fact"><span class="pf-label">Problem</span><p>${placeholderize(p.problem)}</p></div>
          <div class="project-fact"><span class="pf-label">AI Solution</span><p>${placeholderize(p.solution)}</p></div>
          <p class="project-desc">${placeholderize(p.description)}</p>
          <div class="project-tech">${p.tech.map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</div>
          <div class="project-links">${gh}${demo}</div>
        </div>
      </article>`;
    }).join("");
  };

  const renderExperience = () => {
    const E = C.experience;
    $("#expIndex").textContent = E.index;
    $("#expTitle").textContent = E.title;
    $("#expSub").textContent = E.sub;

    const rail = $("#timelineFill");
    E.items.forEach((it) => {
      const item = document.createElement("div");
      item.className = "tl-item";
      item.setAttribute("data-reveal", "");
      item.innerHTML = `
        <span class="tl-dot" aria-hidden="true"></span>
        <div class="tl-card glass">
          <div class="tl-top">
            <span class="tl-badge"><i data-lucide="${esc(it.icon)}"></i>${esc(it.type)}</span>
            <span class="tl-period">${esc(it.period)}</span>
          </div>
          <h3 class="tl-title ${isPlaceholder(it.title) ? "ph-text" : ""}">${esc(it.title)}</h3>
          <p class="tl-org ${isPlaceholder(it.org) ? "ph-text" : ""}">${esc(it.org)}</p>
          <p class="tl-desc ${isPlaceholder(it.description) ? "ph-text" : ""}">${esc(it.description)}</p>
        </div>`;
      $("#timeline").insertBefore(item, rail.closest(".timeline-rail").nextSibling);
    });
    // keep rail last
    $("#timeline").appendChild($(".timeline-rail"));
  };

  const renderEducation = () => {
    const E = C.education;
    $("#eduIndex").textContent = E.index;
    $("#eduTitle").textContent = E.title;
    $("#eduSub").textContent = E.sub;

    const d = E.degree;
    $("#eduGrid").innerHTML = `
      <div class="edu-main glass" data-reveal data-cursor="link">
        <div class="edu-head">
          <span class="edu-ic"><i data-lucide="${esc(d.icon)}"></i></span>
          <div>
            <h3 class="edu-degree ${isPlaceholder(d.degree) ? "ph-text" : ""}">${esc(d.degree)}</h3>
            <span class="edu-status ${isPlaceholder(d.status) ? "ph-text" : ""}">${esc(d.status)}</span>
          </div>
        </div>
        <div class="edu-field"><span class="ef-label">University</span><span class="ef-value ${isPlaceholder(d.university) ? "ph-text" : ""}">${esc(d.university)}</span></div>
        <div class="edu-field"><span class="ef-label">Specialization</span><span class="ef-value ${isPlaceholder(d.specialization) ? "ph-text" : ""}">${esc(d.specialization)}</span></div>
        <div class="edu-field"><span class="ef-label">Period</span><span class="ef-value ${isPlaceholder(d.period) ? "ph-text" : ""}">${esc(d.period)}</span></div>
      </div>
      <div class="edu-col">
        <div class="edu-card-sm glass" data-reveal>
          <h3 class="edu-sm-title"><i data-lucide="${esc(E.coursework.icon)}"></i>${esc(E.coursework.title)}</h3>
          <div class="edu-chips">
            ${E.coursework.items.map((c) => `<span class="chip ${isPlaceholder(c) ? "ph-text" : ""}">${esc(c)}</span>`).join("")}
          </div>
        </div>
        <div class="edu-card-sm glass" data-reveal>
          <h3 class="edu-sm-title"><i data-lucide="${esc(E.academicProjects.icon)}"></i>${esc(E.academicProjects.title)}</h3>
          ${E.academicProjects.items.map((p) => `
            <div class="edu-proj">
              <div class="edu-proj-name ${isPlaceholder(p.name) ? "ph-text" : ""}">${esc(p.name)}</div>
              <div class="edu-proj-desc">${esc(p.description)}</div>
            </div>`).join("")}
        </div>
      </div>`;
  };

  const renderInterests = () => {
    const I = C.interests;
    $("#intIndex").textContent = I.index;
    $("#intTitle").textContent = I.title;
    $("#intSub").textContent = I.sub;
    $("#interestsWrapper").innerHTML = I.items.map((it, i) => `
      <div class="swiper-slide">
        <div class="interest-card glass" data-cursor="link">
          <span class="interest-idx">${String(i + 1).padStart(2, "0")} / ${String(I.items.length).padStart(2, "0")}</span>
          <span class="interest-ic"><i data-lucide="${esc(it.icon)}"></i></span>
          <h3 class="interest-title">${esc(it.title)}</h3>
          <p class="interest-desc">${esc(it.desc)}</p>
        </div>
      </div>`).join("");
  };

  const renderContact = () => {
    const K = C.contact;
    $("#contactIndex").textContent = K.index;
    $("#contactTitle").innerHTML = splitChars2Lines(K.title);
    $("#contactSub").textContent = K.sub;

    $("#contactChannels").innerHTML = K.channels.map((ch) => `
      <div class="channel glass" data-cursor="link">
        <span class="channel-ic"><i data-lucide="${esc(ch.icon)}"></i></span>
        <a class="channel-info" href="${esc(ch.href)}" ${ch.href.startsWith("#") ? "" : 'target="_blank" rel="noopener"'}>
          <div class="channel-label">${esc(ch.label)}</div>
          <div class="channel-value ${isPlaceholder(ch.value) ? "ph-text" : ""}">${esc(ch.value)}</div>
        </a>
        ${ch.copy ? `<button class="channel-copy" type="button" data-copy="${esc(ch.value)}" aria-label="Copy ${esc(ch.label)}" title="Copy"><i data-lucide="copy"></i></button>` : ""}
      </div>`).join("");

    $("#contactHonesty").textContent = K.honesty;
  };

  const splitChars2Lines = (text) => String(text).split(" ").map((w) =>
    `<span class="w-line"><span class="char">${w.split("").map((c) => `<span class="char-i">${esc(c)}</span>`).join("")}</span></span>`
  ).join(" ");

  const renderFooter = () => {
    const { identity: I, footer: F } = C;
    $("#footerName").textContent = I.name;
    $("#footerRole").textContent = "// " + I.role.toUpperCase();
    $("#footerTag").textContent = F.tag;
    $("#footerCopy").textContent = F.copyright;
    $("#footerBuilt").textContent = F.built;
  };

  /* ---------- run render ---------- */
  renderHero();
  renderNav();
  renderMarquee();
  renderAbout();
  renderSkills();
  renderProjects();
  renderExperience();
  renderEducation();
  renderInterests();
  renderContact();
  renderFooter();

  if (window.lucide) lucide.createIcons();

  /* ============================================================
     2 · PRELOADER — animated percentage + status, GSAP exit
     ============================================================ */
  const Preloader = (() => {
    const el = $("#preloader");
    const counter = $("#preCounter");
    const fill = $("#preFill");
    const status = $("#preStatus");
    const logo = $(".pre-logo");
    const frame = $(".pre-frame");
    const labels = $(".pre-label");

    if (!el) return { done: (fn) => fn() };

    const STATUS = [
      [0,  "BOOTING SYSTEM"],
      [28, "LOADING NEURAL WEIGHTS"],
      [52, "COMPILING DATA STREAMS"],
      [76, "CALIBRATING INTERFACE"],
      [94, "READY"]
    ];

    document.body.classList.add("is-locked");

    let loadDone = false, animDone = false, finished = false;

    const finish = () => {
      if (finished) return;
      finished = true;

      if (!hasGSAP) { // graceful fallback
        el.style.display = "none";
        document.body.classList.remove("is-locked");
        window.dispatchEvent(new CustomEvent("site:ready"));
        return;
      }

      const tl = gsap.timeline({
        onComplete: () => {
          el.remove();
          document.body.classList.remove("is-locked");
          window.dispatchEvent(new CustomEvent("site:ready"));
        }
      });
      tl.to([counter.parentNode, labels.parentNode], { opacity: 0, y: -14, duration: 0.45, ease: "power2.in", stagger: 0.05 })
        .to(fill, { opacity: 0, duration: 0.3 }, "<")
        .to(logo, { scale: 0.6, opacity: 0, duration: 0.5, ease: "power3.in" }, "<0.1")
        .to(frame, { opacity: 0, duration: 0.4 }, "<")
        .to(el, {
          clipPath: "inset(0% 0% 100% 0%)",
          duration: 0.9,
          ease: "power4.inOut"
        }, "-=0.15");
    };

    // Count 0 → 100
    if (hasGSAP) {
      const state = { v: 0 };
      gsap.to(state, {
        v: 100,
        duration: 2.3,
        ease: "power2.inOut",
        onUpdate: () => {
          const v = Math.round(state.v);
          counter.textContent = String(v).padStart(3, "0");
          fill.style.width = v + "%";
          for (const [min, label] of STATUS) if (v >= min) status.textContent = label;
        },
        onComplete: () => { animDone = true; if (loadDone) finish(); }
      });
      // never block longer than 5.5s total
      gsap.delayedCall(5.5, () => finish());
    } else {
      counter.textContent = "100";
      fill.style.width = "100%";
      setTimeout(finish, 600);
    }

    const markLoad = () => { loadDone = true; if (animDone) finish(); };
    if (document.readyState === "complete") markLoad();
    else window.addEventListener("load", markLoad);
    setTimeout(markLoad, 4000); // safety

    return { done: (fn) => window.addEventListener("site:ready", fn, { once: true }) };
  })();

  /* ============================================================
     3 · LENIS SMOOTH SCROLL + SCROLLTRIGGER SYNC
     ============================================================ */
  let lenis = null;
  if (hasLenis && !reducedMotion) {
    lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.6
    });

    if (hasST) {
      lenis.on("scroll", ScrollTrigger.update);
    }

    // Drive Lenis from GSAP ticker so GSAP + Lenis share one clock
    if (hasGSAP) {
      gsap.ticker.add((time) => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }

    lenis.stop(); // locked until preloader finishes
    Preloader.done(() => lenis.start());
  }

  /* ---------- smooth anchor navigation ---------- */
  const scrollToTarget = (target) => {
    const el = typeof target === "string" ? $(target) : target;
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: -84, duration: 1.4 });
    else el.scrollIntoView({ behavior: "smooth" });
  };

  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const href = a.getAttribute("href");
    if (href.length <= 1) return;
    const target = $(href);
    if (!target) return;
    e.preventDefault();
    if (mobileMenu.isOpen) {
      mobileMenu.close();
      setTimeout(() => scrollToTarget(target), 420);
    } else {
      scrollToTarget(target);
    }
  });

  /* ============================================================
     4 · NAV — active section, hide on scroll down, mobile menu
     ============================================================ */
  const nav = $("#siteNav");
  const navLinks = $$(".nav-link");

  const setActiveLink = (id) => {
    navLinks.forEach((l) => l.classList.toggle("is-active", l.dataset.section === id));
    $$(".mm-links a").forEach((l) => l.classList.toggle("is-active", l.dataset.section === id));
  };

  if (hasST) {
    ["home", "about", "skills", "projects", "experience", "education", "contact"].forEach((id) => {
      const sec = document.getElementById(id);
      if (!sec) return;
      ScrollTrigger.create({
        trigger: sec,
        start: "top 55%",
        end: "bottom 45%",
        onToggle: (self) => { if (self.isActive) setActiveLink(id); }
      });
    });
  }

  /* progress bar + to-top + hide-nav (works with lenis or native scroll) */
  const progressFill = $("#scrollProgress");
  const toTop = $("#toTop");
  let lastY = 0;

  const onScrollFrame = (y) => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p = max > 0 ? y / max : 0;
    progressFill.style.width = (p * 100).toFixed(2) + "%";

    toTop.classList.toggle("is-visible", y > 700);

    if (y > 140 && y > lastY + 6 && !mobileMenu.isOpen) nav.classList.add("nav-hidden");
    else if (y < lastY - 4 || y < 140) nav.classList.remove("nav-hidden");
    lastY = y;
  };

  if (lenis) lenis.on("scroll", ({ scroll }) => onScrollFrame(scroll));
  else window.addEventListener("scroll", () => onScrollFrame(window.scrollY), { passive: true });

  toTop.addEventListener("click", () => {
    if (lenis) lenis.scrollTo(0, { duration: 1.4 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ---------- mobile menu ---------- */
  const mobileMenu = (() => {
    const menu = $("#mobileMenu");
    const burger = $("#navBurger");
    const links = $$(".mm-links a", menu);
    let open = false;

    const openMenu = () => {
      open = true;
      menu.classList.add("is-open");
      menu.setAttribute("aria-hidden", "false");
      burger.classList.add("is-open");
      burger.setAttribute("aria-expanded", "true");
      document.body.classList.add("is-locked");
      if (lenis) lenis.stop();
      if (hasGSAP) gsap.fromTo(links, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.06, delay: 0.25, ease: "power3.out" });
    };

    const closeMenu = () => {
      open = false;
      menu.classList.remove("is-open");
      menu.setAttribute("aria-hidden", "true");
      burger.classList.remove("is-open");
      burger.setAttribute("aria-expanded", "false");
      document.body.classList.remove("is-locked");
      if (lenis && preloaderGone) lenis.start();
    };

    burger.addEventListener("click", () => (open ? closeMenu() : openMenu()));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && open) closeMenu(); });

    let preloaderGone = false;
    window.addEventListener("site:ready", () => { preloaderGone = true; }, { once: true });

    return { isOpen: () => open, open: openMenu, close: closeMenu };
  })();

  /* ============================================================
     5 · SKILLS — filtering + expandable cards
     ============================================================ */
  (() => {
    const filterBtns = $$(".filter-btn");
    const cards = $$(".skill-card");

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const f = btn.dataset.filter;
        filterBtns.forEach((b) => {
          const on = b === btn;
          b.classList.toggle("is-active", on);
          b.setAttribute("aria-selected", on);
        });

        cards.forEach((card) => {
          const show = f === "all" || card.dataset.cat === f;
          card.classList.toggle("is-hidden", !show);
          if (!show) collapseCard(card, true);
          if (hasGSAP && show) {
            gsap.fromTo(card, { opacity: 0, y: 24, scale: 0.97 }, { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: "power3.out", clearProps: "transform" });
          }
        });

        if (hasST) ScrollTrigger.refresh();
      });
    });

    // expand / collapse
    const toggle = (card) => {
      const expanded = card.classList.contains("is-expanded");
      expanded ? collapseCard(card) : expandCard(card);
    };

    cards.forEach((card) => {
      card.addEventListener("click", (e) => {
        if (e.target.closest(".level-bar")) return;
        toggle(card);
      });
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(card); }
      });
      // spotlight follow
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", (e.clientX - r.left) + "px");
        card.style.setProperty("--my", (e.clientY - r.top) + "px");
      });
    });

    function expandCard(card) {
      const body = card.querySelector(".skill-expand");
      card.classList.add("is-expanded");
      card.setAttribute("aria-expanded", "true");
      const target = body.firstElementChild.getBoundingClientRect().height;
      if (hasGSAP) {
        gsap.to(body, { height: target, opacity: 1, duration: 0.55, ease: "power3.inOut",
          onComplete: () => { body.style.height = "auto"; if (hasST) ScrollTrigger.refresh(); } });
        gsap.fromTo(card.querySelectorAll(".skill-row"), { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.4, stagger: 0.05, delay: 0.15, ease: "power2.out" });
        const fills = card.querySelectorAll(".level-fill");
        fills.forEach((f) => {
          gsap.fromTo(f, { width: 0 }, { width: f.dataset.level + "%", duration: 1, delay: 0.3, ease: "power3.out" });
        });
      } else {
        body.style.height = "auto"; body.style.opacity = 1;
      }
    }

    function collapseCard(card, instant = false) {
      const body = card.querySelector(".skill-expand");
      if (!card.classList.contains("is-expanded")) return;
      card.classList.remove("is-expanded");
      card.setAttribute("aria-expanded", "false");
      if (hasGSAP && !instant) {
        gsap.to(body, { height: 0, opacity: 0, duration: 0.4, ease: "power3.inOut",
          onComplete: () => { if (hasST) ScrollTrigger.refresh(); } });
      } else {
        body.style.height = "0"; body.style.opacity = 0;
      }
    }
  })();

  /* ============================================================
     6 · SWIPER — AI Interests carousel
     ============================================================ */
  if (typeof Swiper !== "undefined") {
    new Swiper("#interestsSwiper", {
      effect: "coverflow",
      grabCursor: true,
      centeredSlides: true,
      slidesPerView: "auto",
      initialSlide: 1,
      coverflowEffect: {
        rotate: 22,
        stretch: 0,
        depth: 160,
        modifier: 1.4,
        slideShadows: false
      },
      speed: 750,
      autoplay: { delay: 3400, disableOnInteraction: false, pauseOnMouseEnter: true },
      pagination: { el: "#interestsPagination", clickable: true },
      navigation: { nextEl: "#intNext", prevEl: "#intPrev" },
      keyboard: { enabled: true },
      breakpoints: {
        0:   { slidesPerView: 1.15, spaceBetween: 14, centeredSlides: true },
        640: { slidesPerView: 1.8,  spaceBetween: 22 },
        1024:{ slidesPerView: 2.4,  spaceBetween: 28 }
      }
    });
  }

  /* ============================================================
     7 · CONTACT FORM — validation + honest mailto handoff
     ============================================================ */
  (() => {
    const form = $("#contactForm");
    const status = $("#formStatus");
    if (!form) return;

    const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    const rules = {
      name:    (v) => v.trim().length >= 2 || "Please enter your name (at least 2 characters).",
      email:   (v) => EMAIL_RE.test(v.trim()) || "Please enter a valid email address.",
      subject: (v) => v.trim().length >= 3 || "Please add a short subject.",
      message: (v) => v.trim().length >= 10 || "Your message should be at least 10 characters."
    };

    const setError = (name, msg) => {
      const field = form.querySelector(`[name="${name}"]`).closest(".field");
      field.classList.toggle("has-error", !!msg);
      field.querySelector(".field-error").textContent = msg || "";
    };

    Object.keys(rules).forEach((name) => {
      const input = form.querySelector(`[name="${name}"]`);
      input.addEventListener("blur", () => {
        const r = rules[name](input.value);
        setError(name, r === true ? "" : r);
      });
      input.addEventListener("input", () => setError(name, ""));
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let ok = true;
      const data = {};
      Object.keys(rules).forEach((name) => {
        const input = form.querySelector(`[name="${name}"]`);
        data[name] = input.value;
        const r = rules[name](input.value);
        if (r !== true) { setError(name, r); ok = false; }
      });
      if (!ok) {
        status.className = "form-status is-visible is-error";
        status.textContent = "Please fix the highlighted fields.";
        return;
      }

      // Honest handoff: no backend — open the visitor's email client.
      const I = C.identity;
      const subject = encodeURIComponent(`[Portfolio] ${data.subject}`);
      const body = encodeURIComponent(
        `Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}\n\n— Sent from ramadan-medhat portfolio contact form`
      );
      const mailto = `mailto:${I.email}?subject=${subject}&body=${body}`;

      status.className = "form-status is-visible";
      status.innerHTML =
        `Your message is ready — this static site doesn't store or send anything by itself. ` +
        `<a href="${mailto}">Open your email app</a> to send it, or email ` +
        `<a href="mailto:${I.email}">${esc(I.email)}</a> directly. ` +
        `Connect a backend / Formspree later (see README.md).`;

      form.reset();
    });

    /* copy-to-clipboard buttons */
    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-copy]");
      if (!btn) return;
      const text = btn.dataset.copy;
      const done = () => {
        btn.innerHTML = `<i data-lucide="check"></i>`;
        if (window.lucide) lucide.createIcons({ nameAttr: "data-lucide" });
        btn.title = "Copied!";
        setTimeout(() => {
          btn.innerHTML = `<i data-lucide="copy"></i>`;
          if (window.lucide) lucide.createIcons({ nameAttr: "data-lucide" });
          btn.title = "Copy";
        }, 1600);
      };
      if (navigator.clipboard) navigator.clipboard.writeText(text).then(done).catch(done);
      else done();
    });
  })();

  /* ============================================================
     8 · CV BUTTON — honest feedback when no CV is configured
     ============================================================ */
  (() => {
    const cv = $("#cvBtn");
    const label = cv.querySelector("span");
    const original = label.textContent;
    cv.addEventListener("click", (e) => {
      if (cv.getAttribute("href") && cv.getAttribute("href") !== "#") return;
      e.preventDefault();
      label.textContent = "Add CV path in js/config.js";
      cv.classList.add("is-disabled");
      setTimeout(() => {
        label.textContent = original;
        cv.classList.remove("is-disabled");
      }, 2200);
    });
  })();

  /* ============================================================
     9 · PARTICLE FIELD — full-page neural dust (2D canvas)
     ============================================================ */
  (() => {
    const canvas = $("#particles-canvas");
    if (!canvas || reducedMotion) return;
    const ctx = canvas.getContext("2d");
    let W, H, dots = [], mouse = { x: -9999, y: -9999 };
    let running = true, rafId;

    const COLORS = ["139, 92, 246", "79, 124, 255", "34, 211, 238"];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      W = window.innerWidth; H = window.innerHeight;
      canvas.width = W * dpr; canvas.height = H * dpr;
      canvas.style.width = W + "px"; canvas.style.height = H + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = isTouch ? 34 : Math.min(105, Math.round((W * H) / 16000));
      dots = Array.from({ length: count }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        r: 0.6 + Math.random() * 1.5,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        a: 0.25 + Math.random() * 0.5,
        c: COLORS[(Math.random() * COLORS.length) | 0],
        tw: Math.random() * Math.PI * 2
      }));
    };

    const step = () => {
      if (!running) return;
      ctx.clearRect(0, 0, W, H);

      for (const d of dots) {
        d.tw += 0.02;
        d.x += d.vx; d.y += d.vy;
        if (d.x < -10) d.x = W + 10; if (d.x > W + 10) d.x = -10;
        if (d.y < -10) d.y = H + 10; if (d.y > H + 10) d.y = -10;

        // gentle mouse repulsion
        const mdx = d.x - mouse.x, mdy = d.y - mouse.y;
        const md = Math.hypot(mdx, mdy);
        if (md < 110 && md > 0.01) {
          d.x += (mdx / md) * 0.6;
          d.y += (mdy / md) * 0.6;
        }

        const alpha = d.a * (0.7 + 0.3 * Math.sin(d.tw));
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${d.c}, ${alpha.toFixed(3)})`;
        ctx.fill();
      }

      // neural threads near the cursor
      if (!isTouch && mouse.x > 0) {
        ctx.lineWidth = 0.6;
        for (const d of dots) {
          const md = Math.hypot(d.x - mouse.x, d.y - mouse.y);
          if (md < 150) {
            ctx.beginPath();
            ctx.moveTo(mouse.x, mouse.y);
            ctx.lineTo(d.x, d.y);
            ctx.strokeStyle = `rgba(139, 92, 246, ${(0.14 * (1 - md / 150)).toFixed(3)})`;
            ctx.stroke();
          }
        }
      }
      rafId = requestAnimationFrame(step);
    };

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", (e) => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
    document.addEventListener("visibilitychange", () => {
      running = !document.hidden;
      if (running) { cancelAnimationFrame(rafId); step(); }
      else cancelAnimationFrame(rafId);
    });

    resize();
    step();
  })();

  /* ============================================================
     10 · THREE.JS — hero neural network sphere
     ============================================================ */
  (() => {
    const canvas = $("#neural-canvas");
    if (!canvas || typeof THREE === "undefined" || reducedMotion) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" });
    } catch (err) {
      canvas.style.display = "none";
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
    camera.position.z = 5.8;

    const group = new THREE.Group();
    scene.add(group);

    /* — vertices on a jittered fibonacci sphere — */
    const COUNT = 200, R = 2.15;
    const positions = new Float32Array(COUNT * 3);
    const colors = new Float32Array(COUNT * 3);
    const palette = [new THREE.Color("#8b5cf6"), new THREE.Color("#4f7cff"), new THREE.Color("#22d3ee")];

    for (let i = 0; i < COUNT; i++) {
      const phi = Math.acos(1 - 2 * ((i + 0.5) / COUNT));
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = R * (0.92 + Math.random() * 0.16);
      positions[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.cos(phi);
      positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
      const c = palette[i % 3];
      colors[i * 3] = c.r; colors[i * 3 + 1] = c.g; colors[i * 3 + 2] = c.b;
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    pGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const pMat = new THREE.PointsMaterial({
      size: 0.05, vertexColors: true, transparent: true, opacity: 0.95,
      blending: THREE.AdditiveBlending, depthWrite: false, sizeAttenuation: true
    });
    group.add(new THREE.Points(pGeo, pMat));

    /* — connect each node to its 2 nearest neighbours — */
    const linePositions = [];
    for (let i = 0; i < COUNT; i++) {
      const dists = [];
      const x = positions[i * 3], y = positions[i * 3 + 1], z = positions[i * 3 + 2];
      for (let j = 0; j < COUNT; j++) {
        if (i === j) continue;
        const dx = positions[j * 3] - x, dy = positions[j * 3 + 1] - y, dz = positions[j * 3 + 2] - z;
        dists.push([dx * dx + dy * dy + dz * dz, j]);
      }
      dists.sort((a, b) => a[0] - b[0]);
      for (let k = 0; k < 2; k++) {
        const j = dists[k][1];
        linePositions.push(x, y, z, positions[j * 3], positions[j * 3 + 1], positions[j * 3 + 2]);
      }
    }
    const lGeo = new THREE.BufferGeometry();
    lGeo.setAttribute("position", new THREE.Float32BufferAttribute(linePositions, 3));
    const lMat = new THREE.LineBasicMaterial({
      color: 0x6d5df6, transparent: true, opacity: 0.16,
      blending: THREE.AdditiveBlending, depthWrite: false
    });
    group.add(new THREE.LineSegments(lGeo, lMat));

    /* — glowing core — */
    const core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.62, 1),
      new THREE.MeshBasicMaterial({ color: 0x8b5cf6, wireframe: true, transparent: true, opacity: 0.35 })
    );
    group.add(core);

    const coreGlow = new THREE.Mesh(
      new THREE.SphereGeometry(0.3, 16, 16),
      new THREE.MeshBasicMaterial({ color: 0x4f7cff, transparent: true, opacity: 0.28 })
    );
    group.add(coreGlow);

    /* — orbit rings — */
    const ringMat = new THREE.LineBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.22 });
    const ring1 = new THREE.LineLoop(
      new THREE.BufferGeometry().setFromPoints(
        Array.from({ length: 90 }, (_, i) => {
          const a = (i / 90) * Math.PI * 2;
          return new THREE.Vector3(Math.cos(a) * 2.9, 0, Math.sin(a) * 2.9);
        })
      ), ringMat
    );
    ring1.rotation.x = 1.15;
    group.add(ring1);

    const ringMat2 = new THREE.LineBasicMaterial({ color: 0x8b5cf6, transparent: true, opacity: 0.16 });
    const ring2 = new THREE.LineLoop(
      new THREE.BufferGeometry().setFromPoints(
        Array.from({ length: 90 }, (_, i) => {
          const a = (i / 90) * Math.PI * 2;
          return new THREE.Vector3(Math.cos(a) * 3.3, 0, Math.sin(a) * 3.3);
        })
      ), ringMat2
    );
    ring2.rotation.x = -0.9;
    ring2.rotation.z = 0.5;
    group.add(ring2);

    /* — interaction & loop — */
    const mouse = { x: 0, y: 0 }, target = { x: 0, y: 0 };
    window.addEventListener("pointermove", (e) => {
      target.x = (e.clientX / window.innerWidth - 0.5) * 2;
      target.y = (e.clientY / window.innerHeight - 0.5) * 2;
    }, { passive: true });

    const resize = () => {
      const w = canvas.clientWidth || canvas.parentElement.clientWidth;
      const h = canvas.clientHeight || canvas.parentElement.clientHeight;
      if (!w || !h) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      renderer.setSize(w, h, false);
      renderer.setPixelRatio(dpr);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    window.addEventListener("resize", resize, { passive: true });

    let visible = true;
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }, { threshold: 0.02 })
        .observe(document.getElementById("home"));
    }

    const clock = new THREE.Clock();
    const tick = () => {
      requestAnimationFrame(tick);
      if (!visible || document.hidden) return;

      const t = clock.getElapsedTime();
      mouse.x += (target.x - mouse.x) * 0.04;
      mouse.y += (target.y - mouse.y) * 0.04;

      group.rotation.y = t * 0.16 + mouse.x * 0.35;
      group.rotation.x = Math.sin(t * 0.18) * 0.12 + mouse.y * 0.22;
      ring1.rotation.z = t * 0.1;
      ring2.rotation.z = -t * 0.07;

      const pulse = 1 + Math.sin(t * 1.6) * 0.06;
      core.scale.setScalar(pulse);
      coreGlow.scale.setScalar(pulse * 1.15);
      pMat.size = 0.05 + Math.sin(t * 2.2) * 0.008;

      renderer.render(scene, camera);
    };
    resize();
    tick();
  })();

  /* ============================================================
     11 · NOSCR guard (if JS content failed, don't show empty shell)
     ============================================================ */
  window.__PORTFOLIO_BOOTED__ = true;
})();
