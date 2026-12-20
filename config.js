/* ============================================================
   CONFIG.JS — THE SINGLE SOURCE OF TRUTH FOR THIS PORTFOLIO
   ------------------------------------------------------------
   EVERY piece of personal content on the site is rendered from
   this file. Edit values here — no need to touch the HTML.

   RULES BAKED INTO THIS FILE:
   · No fake achievements, no invented experience, no invented
     skill levels. Fields marked "EDITABLE PLACEHOLDER" contain
     honest placeholders that you replace with real information.
   · Skill levels: set `level` to a number 0–100 ONLY when you
     are confident about your real proficiency. Keep `null`
     otherwise — the UI will simply hide the level bar.
   · Projects: every project below is a TEMPLATE SLOT. Nothing
     claims to be completed. Set `isPlaceholder: false` only
     after you fill in real project data.
   ============================================================ */

const SITE_CONFIG = {

  /* ---------- 01 · IDENTITY ---------- */
  identity: {
    name: "Ramadan Medhat",                       // Your full name
    firstName: "Ramadan",
    role: "Artificial Intelligence Developer",    // Professional title
    roleShort: "AI Developer",                    // Short title (footer / badges)
    tagline: "Transforming Data Into Intelligence. Building The Future With AI.",
    description:
      "I'm passionate about Artificial Intelligence, Machine Learning, and developing " +
      "intelligent solutions that transform complex problems into meaningful innovations.",
    logoMark: "RM",                               // Navbar / footer monogram
    location: "[Your city, country]",             // EDITABLE PLACEHOLDER — your location
    availability: "Open to AI & ML opportunities",// EDITABLE — update or remove
    email: "ramadan.medhat@example.com",          // EDITABLE PLACEHOLDER — your real email
    cvUrl: "",                                    // EDITABLE — path to your CV file, e.g. "assets/Ramadan-Medhat-CV.pdf"
    metaIndex: "30.0444° N · 31.2357° E"          // Decorative HUD coordinates — put yours
  },

  /* ---------- 02 · HERO ---------- */
  hero: {
    tag: "// ARTIFICIAL INTELLIGENCE · MACHINE LEARNING · INTELLIGENT SYSTEMS",
    // The <h1> is split per-letter for the cinematic reveal.
    nameLine1: "RAMADAN",
    nameLine2: "MEDHAT",
    titleAccent: "ARTIFICIAL INTELLIGENCE",       // rendered as gradient text
    titleRest: "DEVELOPER",
    headline: "“Transforming Data Into Intelligence. Building The Future With AI.”",
    ctaPrimary: { label: "Explore My Work", href: "#projects" },
    ctaSecondary: { label: "Download CV", href: "auto" } // "auto" → uses identity.cvUrl
  },

  /* ---------- 03 · ABOUT ---------- */
  about: {
    index: "01 // ABOUT",
    title: "Beyond Code. Into Intelligence.",
    sub: "The human behind the models — a short introduction.",
    // EDITABLE — write your own story in these blocks. Each block = { heading, text }.
    blocks: [
      {
        heading: "Hello, I'm Ramadan",
        text: "I'm an Artificial Intelligence developer focused on building systems that learn from data and turn it into useful, reliable decisions. My work sits at the intersection of mathematics, software engineering and curiosity: I enjoy taking an ambiguous, real-world problem and shaping it into a dataset, a model, and finally a product people can actually use."
      },
      {
        heading: "Why Artificial Intelligence",
        text: "What draws me to AI is its ability to find structure where humans see noise. Machine learning lets a system improve with every example it sees — and that feels closer to engineering intelligence than writing rules. I'm especially interested in how models reason, generalize, and sometimes fail, because understanding those boundaries is what separates a demo from a dependable solution."
      },
      {
        heading: "Academic Background",
        text: "[EDITABLE PLACEHOLDER — replace this paragraph with your real academic background: your degree, university, and years of study. Keep it honest and specific.]", // EDITABLE PLACEHOLDER
      },
      {
        heading: "Technical Interests",
        text: "I gravitate toward the full pipeline: exploring and cleaning data with NumPy and Pandas, prototyping models with Scikit-learn, TensorFlow and PyTorch, then pushing work toward real applications with APIs and deployment tooling. Lately I've been deepening my understanding of Transformers, RAG systems and the engineering practices that make LLM applications production-ready."
      },
      {
        heading: "Learning Journey",
        text: "[EDITABLE PLACEHOLDER — describe your learning journey: courses you completed, specializations, self-study routines, communities, or competitions. Replace this text with your real path.]", // EDITABLE PLACEHOLDER
      },
      {
        heading: "Professional Goals",
        text: "[EDITABLE PLACEHOLDER — state your professional goals: the role you're aiming for, the problems you want to solve, and the kind of team you want to grow with.]", // EDITABLE PLACEHOLDER
      }
    ],
    infoList: [
      { icon: "user",      label: "Name",        value: "Ramadan Medhat" },
      { icon: "brain-circuit", label: "Focus",   value: "AI · ML · Intelligent Systems" },
      { icon: "map-pin",   label: "Location",    value: "[Your city, country]" },      // EDITABLE PLACEHOLDER
      { icon: "graduation-cap", label: "Status", value: "[Your current study/work status]" } // EDITABLE PLACEHOLDER
    ],
    note: "// This card is fully editable in js/config.js → about.infoList"
  },

  /* ---------- 04 · SKILLS ----------
     Categories exactly as briefed. Every item may carry:
       level: number 0–100  → renders a proficiency bar (ONLY set real values)
       level: null          → no bar is rendered (default — nothing is invented)
       note : short neutral description of the technology */
  skills: {
    index: "02 // EXPERTISE",
    title: "AI Skills & Expertise",
    sub: "An interactive dashboard of the technologies I work with. Click any card to expand details.",
    note: "// All proficiency levels are hidden by default. Set real levels (0–100) in js/config.js → skills.categories",
    categories: [
      {
        id: "programming", name: "Programming", icon: "code-2",
        skills: [
          { name: "Python",     level: null, note: "Primary language for ML development, scripting and data work." },
          { name: "Java",       level: null, note: "Object-oriented programming and application fundamentals." },
          { name: "OOP",        level: null, note: "Design patterns and object-oriented architecture principles." }
        ]
      },
      {
        id: "mathematics", name: "Mathematics", icon: "sigma",
        skills: [
          { name: "Linear Algebra", level: null, note: "Vectors, matrices and decompositions — the language of ML." },
          { name: "Probability",    level: null, note: "Distributions, Bayes' theorem and uncertainty modeling." },
          { name: "Statistics",     level: null, note: "Inference, hypothesis testing and experiment analysis." }
        ]
      },
      {
        id: "data-science", name: "Data Science", icon: "database",
        skills: [
          { name: "NumPy",      level: null, note: "Fast numerical computing and array operations." },
          { name: "Pandas",     level: null, note: "DataFrames for cleaning, transforming and analyzing data." },
          { name: "Matplotlib", level: null, note: "Core plotting library for data visualization." },
          { name: "Seaborn",    level: null, note: "Statistical visualization built on Matplotlib." }
        ]
      },
      {
        id: "machine-learning", name: "Machine Learning", icon: "cpu",
        skills: [
          { name: "Scikit-learn",  level: null, note: "Classical ML toolkit — pipelines, models and evaluation." },
          { name: "Regression",    level: null, note: "Predicting continuous values from labeled data." },
          { name: "Classification",level: null, note: "Discrete decision boundaries — from logistic regression to ensembles." },
          { name: "Clustering",    level: null, note: "Unsupervised structure discovery (K-Means, DBSCAN…)." }
        ]
      },
      {
        id: "deep-learning", name: "Deep Learning", icon: "network",
        skills: [
          { name: "TensorFlow",     level: null, note: "End-to-end deep learning framework by Google." },
          { name: "PyTorch",        level: null, note: "Dynamic-graph deep learning framework favored in research." },
          { name: "Neural Networks",level: null, note: "Architectures, activation, backpropagation and training loops." }
        ]
      },
      {
        id: "nlp", name: "Natural Language Processing", icon: "message-square-text",
        skills: [
          { name: "NLP",            level: null, note: "Teaching machines to understand human language." },
          { name: "Text Processing",level: null, note: "Tokenization, stemming, embeddings and pipelines." },
          { name: "Transformers",   level: null, note: "Attention-based architectures behind modern language models." }
        ]
      },
      {
        id: "computer-vision", name: "Computer Vision", icon: "eye",
        skills: [
          { name: "OpenCV",          level: null, note: "The standard library for image and video processing." },
          { name: "Image Processing",level: null, note: "Filtering, edges, transformations and feature extraction." },
          { name: "Image Recognition",level: null, note: "CNNs and detection models that classify visual content." }
        ]
      },
      {
        id: "generative-ai", name: "Generative AI", icon: "sparkles",
        skills: [
          { name: "LLMs",             level: null, note: "Large Language Models — capabilities, limits and usage." },
          { name: "Prompt Engineering",level: null, note: "Designing prompts that make LLM output reliable." },
          { name: "RAG",              level: null, note: "Retrieval-Augmented Generation — grounding LLMs in your data." },
          { name: "AI Applications",  level: null, note: "Turning models into usable products and workflows." }
        ]
      },
      {
        id: "ai-engineering", name: "AI Engineering", icon: "server",
        skills: [
          { name: "APIs",             level: null, note: "Exposing models through clean, reliable services." },
          { name: "Model Deployment", level: null, note: "Serving, versioning and monitoring models in production." },
          { name: "MLOps",            level: null, note: "Automation for training, evaluation and delivery of ML systems." }
        ]
      },
      {
        id: "dev-tools", name: "Development Tools", icon: "terminal",
        skills: [
          { name: "Git",             level: null, note: "Version control for every experiment and feature." },
          { name: "GitHub",          level: null, note: "Collaboration, issues and open-source workflows." },
          { name: "Jupyter Notebook",level: null, note: "Interactive exploration and shareable analysis." },
          { name: "VS Code",         level: null, note: "Primary editor with Python and AI tooling." },
          { name: "SQL",             level: null, note: "Querying and joining data at the source." }
        ]
      }
    ]
  },

  /* ---------- 05 · PROJECTS ----------
     ⚠ ALL SIX SLOTS ARE EDITABLE PLACEHOLDER TEMPLATES.
     They describe the KIND of project each slot can hold.
     Nothing below claims to be built or completed.
     Replace every field with real project data, set
     isPlaceholder: false, and add your real image to assets/images/. */
  projects: {
    index: "03 // WORK",
    title: "Featured AI Projects",
    sub: "Slots ready for real work. Replace the placeholders in js/config.js with your projects.",
    banner: "These six cards are editable template slots — they describe what each project slot can become. No completed work is claimed here. Add your real projects in js/config.js → projects.items.",
    items: [
      {
        id: "ml-prediction",
        name: "Machine Learning Prediction System",        // EDITABLE
        category: "Machine Learning",
        image: "assets/images/project-ml.png",             // EDITABLE — your own screenshot
        problem: "[Editable slot] Define the real-world problem this prediction system would solve, and for whom.", // EDITABLE
        solution: "[Editable slot] Describe the AI solution: the model family, the features, and the expected output.", // EDITABLE
        description: "[Editable slot] A short paragraph about scope, data pipeline and results — written once the project actually exists.", // EDITABLE
        tech: ["Python", "Scikit-learn", "Pandas"],        // EDITABLE
        github: "",                                        // EDITABLE — repository URL
        demo: "",                                          // EDITABLE — live demo URL (leave "" if none)
        isPlaceholder: true
      },
      {
        id: "ai-chatbot",
        name: "AI Chatbot",                                // EDITABLE
        category: "Generative AI",
        image: "assets/images/project-chatbot.png",
        problem: "[Editable slot] What conversations should this assistant handle, and what should it never do?",
        solution: "[Editable slot] Describe the approach: LLM or fine-tuned model, guardrails, and memory design.",
        description: "[Editable slot] Short paragraph about the chatbot experience — fill in after building.",
        tech: ["Python", "LLMs", "RAG", "Prompt Engineering"],
        github: "",
        demo: "",
        isPlaceholder: true
      },
      {
        id: "cv-application",
        name: "Computer Vision Application",               // EDITABLE
        category: "Computer Vision",
        image: "assets/images/project-vision.png",
        problem: "[Editable slot] What should the system detect, track or recognize in images or video?",
        solution: "[Editable slot] Describe the vision pipeline: preprocessing, model, and post-processing.",
        description: "[Editable slot] Short paragraph about inputs, outputs and performance — fill in after building.",
        tech: ["Python", "OpenCV", "TensorFlow"],
        github: "",
        demo: "",
        isPlaceholder: true
      },
      {
        id: "data-dashboard",
        name: "Data Analysis Dashboard",                   // EDITABLE
        category: "Data Science",
        image: "assets/images/project-dashboard.png",
        problem: "[Editable slot] Which dataset and which questions should the dashboard answer?",
        solution: "[Editable slot] Describe the analysis pipeline and the visual layers of the dashboard.",
        description: "[Editable slot] Short paragraph about data sources and insights — fill in after building.",
        tech: ["Python", "Pandas", "Matplotlib", "Seaborn"],
        github: "",
        demo: "",
        isPlaceholder: true
      },
      {
        id: "nlp-application",
        name: "NLP Application",                           // EDITABLE
        category: "NLP",
        image: "assets/images/project-nlp.png",
        problem: "[Editable slot] What language task should this application solve — classification, extraction, summarization?",
        solution: "[Editable slot] Describe the NLP pipeline: text processing, embeddings, and the model used.",
        description: "[Editable slot] Short paragraph about the language task and evaluation — fill in after building.",
        tech: ["Python", "NLP", "Transformers"],
        github: "",
        demo: "",
        isPlaceholder: true
      },
      {
        id: "genai-application",
        name: "Generative AI Application",                 // EDITABLE
        category: "Generative AI",
        image: "assets/images/project-genai.png",
        problem: "[Editable slot] What should this generative application create — text, code, images, workflows?",
        solution: "[Editable slot] Describe the generative stack: model, prompting strategy, and output design.",
        description: "[Editable slot] Short paragraph about the creative workflow — fill in after building.",
        tech: ["Python", "LLMs", "RAG", "APIs"],
        github: "",
        demo: "",
        isPlaceholder: true
      }
    ]
  },

  /* ---------- 06 · EXPERIENCE & LEARNING JOURNEY ----------
     ⚠ EDITABLE PLACEHOLDER ENTRIES — replace each one with a real
     milestone (academic step, course, training, project, internship).
     type drives the badge; period is free text. */
  experience: {
    index: "04 // JOURNEY",
    title: "Experience & Learning Journey",
    sub: "A timeline of growth. Every entry below is an editable placeholder for your real milestones.",
    items: [
      {
        type: "Academic Journey",                          // e.g. Academic Journey / Course / Training / Certification / Experience
        title: "[Editable entry — add your milestone title]",
        org: "[Institution, program or platform]",
        period: "[Start — End / year]",
        description: "[Replace with what you studied, built or achieved during this stage. Keep every entry factual.]",
        icon: "graduation-cap"
      },
      {
        type: "AI Learning Milestone",
        title: "[Editable entry — add your milestone title]",
        org: "[Course, specialization or self-study focus]",
        period: "[Start — End / year]",
        description: "[Replace with the skills or projects this milestone unlocked. Keep every entry factual.]",
        icon: "brain-circuit"
      },
      {
        type: "Technical Training",
        title: "[Editable entry — add your milestone title]",
        org: "[Bootcamp, workshop or training program]",
        period: "[Start — End / year]",
        description: "[Replace with the training content and the tools you practiced.]",
        icon: "terminal"
      },
      {
        type: "Certifications",
        title: "[Editable entry — add your certification title]",
        org: "[Issuing platform — only if you actually earned it]",
        period: "[Year]",
        description: "[Never list a certification you haven't earned. Replace with real ones only.]",
        icon: "award"
      },
      {
        type: "Practical Experience",
        title: "[Editable entry — internship, freelance or team project]",
        org: "[Company, client or team]",
        period: "[Start — End / year]",
        description: "[Replace with what you contributed, the stack you used, and the outcome.]",
        icon: "briefcase"
      }
    ]
  },

  /* ---------- 07 · EDUCATION ---------- */
  education: {
    index: "05 // EDUCATION",
    title: "Education",
    sub: "Academic foundation — every field below is editable in js/config.js.",
    degree: {
      icon: "graduation-cap",
      university: "[Your university name]",                // EDITABLE PLACEHOLDER
      degree: "[Your degree — e.g. B.Sc. in …]",           // EDITABLE PLACEHOLDER
      specialization: "[Your specialization / major]",    // EDITABLE PLACEHOLDER
      period: "[Start — End / expected graduation]",       // EDITABLE PLACEHOLDER
      status: "[e.g. Currently studying]"                  // EDITABLE PLACEHOLDER
    },
    coursework: {
      icon: "book-open",
      title: "Relevant Coursework",
      items: [                                             // EDITABLE — real courses only
        "[Add a real course]", "[Add a real course]", "[Add a real course]",
        "[Add a real course]", "[Add a real course]", "[Add a real course]"
      ]
    },
    academicProjects: {
      icon: "folder-git-2",
      title: "Academic Projects",
      items: [                                             // EDITABLE — real academic projects only
        { name: "[Add a real academic project]", description: "[One line about what it involved]" },
        { name: "[Add a real academic project]", description: "[One line about what it involved]" }
      ]
    }
  },

  /* ---------- 08 · AI INTERESTS ---------- */
  interests: {
    index: "06 // FOCUS",
    title: "AI Interests",
    sub: "The directions in AI that keep me curious — drag or use the arrows to explore.",
    items: [
      { icon: "atom",         title: "Artificial General Intelligence", desc: "The long-horizon question of building systems that reason and generalize across domains." },
      { icon: "message-square-text", title: "Large Language Models",    desc: "How foundation models understand, generate and reason with language — and where they still fail." },
      { icon: "network",      title: "Neural Networks",                 desc: "The architectures underneath everything: attention, representation learning and training dynamics." },
      { icon: "bot",          title: "Autonomous AI Agents",            desc: "Systems that plan, use tools and act in loops toward a goal — not just answer a prompt." },
      { icon: "sparkles",     title: "Generative AI",                   desc: "Models that create: text, code and media, and the engineering that makes them reliable." },
      { icon: "workflow",     title: "Intelligent Automation",          desc: "Combining models with software pipelines to automate real, messy workflows end-to-end." },
      { icon: "microscope",   title: "AI Research",                     desc: "Reading papers, reproducing results and staying close to where the field is moving." }
    ]
  },

  /* ---------- 09 · CONTACT ---------- */
  contact: {
    index: "07 // CONTACT",
    title: "LET'S BUILD SOMETHING INTELLIGENT.",
    sub: "Have a project, an idea, or an opportunity? The inbox is open.",
    channels: [
      { icon: "mail",    label: "Email",    value: "ramadan.medhat@example.com", href: "mailto:ramadan.medhat@example.com", copy: true },   // EDITABLE PLACEHOLDER
      { icon: "github",  label: "GitHub",   value: "github.com/your-username",   href: "#", copy: false },                                  // EDITABLE PLACEHOLDER
      { icon: "linkedin",label: "LinkedIn", value: "linkedin.com/in/your-username", href: "#", copy: false },                              // EDITABLE PLACEHOLDER
      { icon: "globe",   label: "X / Other","value": "your-social-link",        href: "#", copy: false }                                   // EDITABLE PLACEHOLDER
    ],
    honesty:
      "This site is a static portfolio — the form does not send messages anywhere yet. " +
      "After deploying, connect it to a real backend or a service like Formspree / EmailJS (instructions in README.md). " +
      "Until then, email is the fastest way to reach me.",
    formNote: "The submit button opens your email client with the message pre-filled — no data is sent or stored by this page."
  },

  /* ---------- 10 · FOOTER ---------- */
  footer: {
    tag: "Artificial Intelligence Developer — building intelligent systems that turn data into decisions.",
    built: "GSAP · THREE.JS · LENIS — CRAFTED WITH PRECISION",
    copyright: "© 2026 Ramadan Medhat. All rights reserved." // EDITABLE — update the year/name as needed
  },

  /* ---------- 11 · SOCIAL LINKS (nav / menu / footer) ---------- */
  socials: [
    { icon: "github",   label: "GitHub",   href: "#" },  // EDITABLE PLACEHOLDER
    { icon: "linkedin", label: "LinkedIn", href: "#" },  // EDITABLE PLACEHOLDER
    { icon: "mail",     label: "Email",    href: "mailto:ramadan.medhat@example.com" } // EDITABLE PLACEHOLDER
  ],

  /* ---------- 12 · MARQUEE WORDS (decorative strip) ---------- */
  marquee: [
    "ARTIFICIAL INTELLIGENCE", "MACHINE LEARNING", "DEEP LEARNING",
    "NEURAL NETWORKS", "COMPUTER VISION", "NLP", "GENERATIVE AI", "MLOPS"
  ]
};

/* Freeze at runtime so nothing can silently mutate it */
Object.freeze(SITE_CONFIG);

/* Expose globally */
window.SITE_CONFIG = SITE_CONFIG;
