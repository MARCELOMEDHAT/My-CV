# Ramadan Medhat — Premium AI Developer Portfolio

A cinematic, single-page portfolio for **Ramadan Medhat — Artificial Intelligence Developer**.
Deep-black glassmorphism, electric violet→blue→cyan gradients, a live Three.js neural
network, Lenis smooth scrolling and a full GSAP/ScrollTrigger animation system.

Built with **HTML5 · CSS3 · Vanilla JS · GSAP · ScrollTrigger · Lenis · Three.js · Swiper · Lucide Icons · Google Fonts**.
All libraries are stored locally in `assets/vendor/` — the site runs fully offline.

---

## Quick start

No build step. Just open or serve the folder:

```bash
# Option 1 — simplest: double-click index.html
# Option 2 — recommended (correct asset loading everywhere):
cd portfolio
python -m http.server 8000
# then open http://localhost:8000
```

---

## ⚠️ Edit your content in ONE place: `js/config.js`

Every piece of personal content on the site is rendered from `js/config.js`.
You should almost never need to touch `index.html` or the CSS.

| What | Where in `js/config.js` |
|---|---|
| Name, role, tagline, description, email, CV path, location | `identity` |
| Hero headline words, CTA labels | `hero` |
| About paragraphs (incl. academic background, goals) | `about.blocks` |
| Skills, categories, and proficiency levels | `skills.categories` |
| Projects (name, problem, solution, tech, links) | `projects.items` |
| Experience / learning-journey timeline entries | `experience.items` |
| University, degree, coursework, academic projects | `education` |
| AI interest cards | `interests.items` |
| Contact channels + form behavior note | `contact.channels` |
| Footer text, socials, copyright | `footer`, `socials` |
| Decorative marquee words | `marquee` |

### Honesty rules baked into the project

- **Skill levels are hidden by default.** Every skill has `level: null`. Set a number
  `0–100` only where you are confident about your real proficiency — the UI then
  renders an animated bar inside the expanded card. Never leave an invented value.
- **All six project slots are editable placeholders.** They are labelled
  "Editable Slot" on screen and describe *what each slot can become*. Nothing claims
  to be completed. When you replace a slot with real data, set
  `isPlaceholder: false` and remove the `[Editable slot]` markers.
- **Experience, education, coursework and certifications contain obvious
  `[Editable placeholder]` text** — replace each with real information only.
  The placeholder text is styled in italic gray so you can spot every remaining one.
- The contact form **does not send anything**. On submit it validates your input and
  opens the visitor's email client with a pre-filled message (mailto). To accept
  messages directly, connect a backend or a service such as
  [Formspree](https://formspree.io) / [EmailJS](https://emailjs.com):
  in `js/script.js` find the `form.addEventListener("submit", …)` block and post the
  validated `data` object to your endpoint instead of building the mailto link.
- The **Download CV** button activates only after you set `identity.cvUrl`
  (e.g. `"assets/Ramadan-Medhat-CV.pdf"`), otherwise it shows a friendly reminder.

---

## Project structure

```
portfolio/
├── index.html              # Page shell — all 11 sections
├── css/
│   ├── style.css           # Design system + all section layout
│   ├── animations.css      # Keyframes, custom-cursor states, reduced-motion
│   └── responsive.css      # Breakpoints: 1280 / 1024 / 900 / 768 / 560
├── js/
│   ├── config.js           # ★ SINGLE SOURCE OF TRUTH — all editable content
│   ├── script.js           # Rendering, preloader, Lenis, nav, Three.js, particles, form
│   ├── animations.js       # GSAP + ScrollTrigger cinematic system
│   └── cursor.js           # Custom cursor + magnetic buttons (desktop)
└── assets/
    ├── images/             # AI-generated placeholder visuals (replace freely)
    ├── icons/favicon.svg
    ├── models/             # Optional .glb/.gltf models (see note inside)
    └── vendor/             # gsap, ScrollTrigger, lenis, three, swiper, lucide (local)
```

---

## Feature map (the 11 briefed sections)

1. **Cinematic preloader** — animated 000→100 counter, status labels, glowing RM ring; GSAP clip-path exit.
2. **Floating glass navbar** — active-section tracking, hide-on-scroll-down, mobile fullscreen menu.
3. **Hero** — letter-split name reveal, Three.js neural sphere + orbit rings, full-page particle dust, mouse-repelled particles, derived stat counters, magnetic CTAs.
4. **About** — six editable story blocks + visual card with orbit rings and info list.
5. **Skills dashboard** — 10 categories, category filtering, spotlight hover, click-to-expand with neutral tech notes and optional level bars.
6. **Projects** — 6 editable slots (first one featured): problem / AI solution / description / tech chips / GitHub & demo links, honest "Editable Slot" badges, image parallax.
7. **Experience timeline** — scroll-drawn gradient rail, alternating cards, editable entries.
8. **Education** — degree card + coursework chips + academic projects (all editable).
9. **AI interests** — Swiper coverflow carousel of 7 focus areas.
10. **Contact** — split-character headline, channels with copy-to-clipboard, validated form with an honest mailto handoff (no fake "sent" state).
11. **Footer** — monogram, nav, socials, copyright, back-to-top.

Effects: custom cursor (dot + lagging ring + "VIEW" labels), mouse-following glow,
scroll progress bar, film-grain overlay, velocity-reactive marquee, parallax orbs.

---

## Deployment notes

- Static hosting works as-is (GitHub Pages, Netlify, Vercel, any web server).
- Replace `assets/images/*.png` with real project screenshots when ready
  (keep the same file paths, or update `image` in `projects.items`).
- Before sharing publicly: update every `[Editable placeholder]`,
  set real skill levels, set `identity.email` / social links, add your CV.

## Performance & accessibility

- Three.js capped pixel ratio, paused off-screen and on hidden tabs; particle count adapts to viewport size.
- `prefers-reduced-motion` disables the cinematic layer and ambient loops.
- Custom cursor and magnetic effects are desktop-only (`hover: hover` + `pointer: fine`).
- All content sections remain visible if JavaScript fails to load.
