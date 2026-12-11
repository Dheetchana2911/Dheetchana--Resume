/**
 * ============================================================================
 * PORTFOLIO DATA CONFIGURATION (EDIT HERE TO UPDATE YOUR PORTFOLIO)
 * ============================================================================
 * To add a new project, certification, research paper, internship, or
 * achievement, simply append a new object to the matching array below.
 * Optional link fields (like github, demo, paperUrl, codeUrl, credentialUrl,
 * and portraitSrc) are omitted/fall back cleanly when left as "".
 */

const PROFILE_DATA = {
  name: "Dheetchana K K",
  role: "Aspiring Software Developer · B.E. Computer Science and Engineering",
  institution: "KPR Institute of Engineering and Technology",
  statusText: "Open to Software Development & AI Opportunities",
  objective:
    "Motivated Computer Science and Engineering student interested in software development, problem-solving, and emerging technologies—building clean, practical systems and data-driven solutions.",
  aboutBio:
    "I am Dheetchana K K, a B.E. Computer Science and Engineering student at KPR Institute of Engineering and Technology (CGPA 9.6). Driven by curiosity and consistent execution, I enjoy turning algorithms, web interfaces, and collaborative campus initiatives into tangible impact.",
  email: "dheetchanakk@gmail.com",
  phone: "9342873004",
  // Set portraitSrc (e.g., "assets/dheetchana-cutout.png") to display a background-removed portrait.
  portraitSrc: "",
  portraitAlt: "Portrait of Dheetchana K K",
  // Add URLs whenever ready; empty strings are automatically omitted.
  socialLinks: [
    { label: "GitHub", url: "" },
    { label: "LinkedIn", url: "" },
    { label: "HackerRank", url: "" }
  ],
  highlights: [
    {
      metric: "9.6",
      title: "B.E. CSE CGPA",
      subtitle: "KPR Institute of Engineering and Technology"
    },
    {
      metric: "97%",
      title: "HSC Score",
      subtitle: "Higher Secondary Academic Excellence"
    },
    {
      metric: "0.910–0.926",
      title: "ICRFCS 2027 ROC-AUC",
      subtitle: "Accepted Paper (ID: ICRFCS-051)"
    }
  ]
};

const PROJECTS_DATA = [
  {
    id: "movie-recommendation-system",
    title: "Movie Recommendation System",
    category: "AI & Machine Learning",
    year: "Project",
    previewLabel: "Similarity Engine · Cosine Vectorization",
    previewGlyph: "ML // 01",
    techStack: ["Python", "Pandas", "Scikit-learn"],
    summary:
      "Data-driven recommendation engine built with Python, Pandas, and Scikit-learn to suggest relevant movies based on metadata similarity and user preferences.",
    details:
      "Designed and implemented a structured movie recommendation pipeline using Python. Processed and cleaned movie datasets with Pandas, engineered feature representations, and applied Scikit-learn similarity techniques to surface relevant film recommendations.",
    highlights: [
      "Cleaned and structured movie metadata using Pandas data frames.",
      "Built feature vectorization and similarity matching with Scikit-learn.",
      "Organized into a modular Python workflow for quick experimentation."
    ],
    links: {
      github: "",
      demo: ""
    }
  },
  {
    id: "phishing-url-detection",
    title: "Phishing URL Detection",
    category: "Cybersecurity & ML",
    year: "Project",
    previewLabel: "Threat Screening · URL Pattern Classifier",
    previewGlyph: "SEC // 02",
    techStack: ["Python", "Machine Learning", "URL Feature Analysis"],
    summary:
      "Security-oriented classification system that analyzes URL patterns and structural indicators to help distinguish legitimate websites from phishing attempts.",
    details:
      "Developed an automated phishing URL detection workflow focused on identifying deceptive web links before users interact with them. Combines structured URL feature inspection with machine learning classification.",
    highlights: [
      "Extracts structural and lexical cues from raw URL strings.",
      "Applies supervised classification to flag suspicious or deceptive links.",
      "Targets practical web-safety screening for everyday browsing."
    ],
    links: {
      github: "",
      demo: ""
    }
  },
  {
    id: "vehicle-theft-alert-engine-lock",
    title: "Vehicle Theft Alert and Engine Lock System",
    category: "IoT & Embedded Systems",
    year: "Project",
    previewLabel: "Telemetry · GPS & Immobilizer Control",
    previewGlyph: "IOT // 03",
    techStack: ["GPS Tracking", "Theft Detection", "Engine Lock Control"],
    summary:
      "Real-time vehicle security system combining GPS tracking, unauthorized movement detection, and remote engine immobilization alerts.",
    details:
      "Built an integrated anti-theft monitoring and control concept for vehicles. Tracks real-time coordinates using GPS, detects potential theft or unauthorized tampering, sends immediate alerts, and supports engine lock activation to prevent unauthorized use.",
    highlights: [
      "Real-time GPS tracking for continuous vehicle location visibility.",
      "Automated theft detection logic with prompt owner alerting.",
      "Remote engine lock mechanism to immobilize the vehicle securely."
    ],
    links: {
      github: "",
      demo: ""
    }
  }
];

const RESEARCH_DATA = [
  {
    id: "icrfcs-051",
    title:
      "Implementation of a Temporal Lag-Based Ensemble Learning Framework for High-Revenue Sales Prediction in E-Commerce",
    role: "Co-author",
    status: "Accepted Conference Paper",
    paperId: "ICRFCS-051",
    conference:
      "ICRFCS 2027 — International Conference on Reasoning AI in Future Communication Systems",
    venue: "Dr. Ambedkar Institute of Technology, Bengaluru",
    dates: "4–6 Feb 2027",
    dataset: "Online Retail II",
    features: "24 past-only features",
    modelsCompared: "7 classifiers",
    rocAuc: "0.910–0.926",
    summary:
      "Proposed and evaluated a temporal lag-based ensemble learning framework on the Online Retail II dataset using 24 strictly past-only features across seven classifiers, achieving test ROC-AUC scores of 0.910–0.926.",
    highlights: [
      "Role: Co-author of an accepted peer-reviewed conference paper (Paper ID: ICRFCS-051).",
      "Conference & Venue: ICRFCS 2027 at Dr. Ambedkar Institute of Technology, Bengaluru (4–6 Feb 2027).",
      "Temporal Integrity: Engineered 24 past-only features on the Online Retail II dataset to avoid future data leakage.",
      "Benchmarking & Performance: Compared seven classifiers and achieved test ROC-AUC between 0.910 and 0.926."
    ],
    citation:
      "Dheetchana K K et al. (2027). Implementation of a Temporal Lag-Based Ensemble Learning Framework for High-Revenue Sales Prediction in E-Commerce. In Proceedings of ICRFCS 2027 (Paper ID: ICRFCS-051), Dr. Ambedkar Institute of Technology, Bengaluru.",
    paperUrl: "",
    codeUrl: ""
  }
];

const EXPERIENCE_DATA = [
  {
    title: "AI Intern",
    organization: "CodSoft",
    period: "Internship",
    description:
      "Applied Python and artificial intelligence fundamentals to build practical task solutions and strengthen problem-solving workflows."
  },
  {
    title: "Web Development Intern",
    organization: "InAmigos Foundation",
    period: "Internship",
    description:
      "Worked on web development tasks, creating clean, responsive web pages and structured front-end layouts."
  }
];

const ACHIEVEMENTS_DATA = [
  {
    title: "First Prize — TRACEBACK 26",
    organization: "60-Minute Paper Presentation Challenge",
    period: "First Prize",
    description:
      "Secured First Prize in TRACEBACK 26 for rapid technical synthesis and impactful paper presentation within 60 minutes."
  },
  {
    title: "Winner — Technical Treasure Hunt",
    organization: "Technical Competition",
    period: "Winner",
    description:
      "Won the Technical Treasure Hunt by solving sequential analytical, coding, and logic challenges."
  },
  {
    title: "Winner — Escape Room",
    organization: "Sri Eshwar",
    period: "Winner",
    description:
      "Solved timed technical puzzles and collaborative problem-solving tasks to win the Escape Room event at Sri Eshwar."
  },
  {
    title: "Gold Badge in Python",
    organization: "HackerRank",
    period: "Gold Badge",
    description:
      "Achieved the HackerRank Gold Badge in Python through consistent practice across algorithmic and language challenges."
  },
  {
    title: "Hackathons & Technical Events",
    organization: "Inter-Collegiate Participation",
    period: "Participant",
    description:
      "Participated actively in hackathons and technical events to prototype ideas and collaborate under time-boxed settings."
  }
];

const LEADERSHIP_DATA = [
  {
    title: "Class Representative",
    organization: "B.E. CSE · 3rd Semester",
    period: "2026–2027",
    description:
      "Representing peers in the 3rd semester, coordinating communication between students and faculty, and supporting class initiatives."
  },
  {
    title: "Student Coordinator",
    organization: "Magazine Department",
    period: "Coordinator",
    description:
      "Coordinating content collection, student articles, and editorial workflows for the college magazine department."
  },
  {
    title: "Member",
    organization: "ACM (Association for Computing Machinery)",
    period: "Member",
    description:
      "Engaging with computing workshops, technical talks, and peer learning communities."
  },
  {
    title: "Member",
    organization: "CSE Association",
    period: "Member",
    description:
      "Participating in and supporting Computer Science and Engineering departmental events and peer activities."
  }
];

const SKILLS_DATA = {
  technical: [
    { group: "Programming", items: ["Python", "Java", "C"] },
    { group: "Web", items: ["HTML", "CSS", "JavaScript"] },
    { group: "Tools", items: ["VS Code", "Git", "GitHub"] },
    { group: "Concepts", items: ["OOP", "Data Structures"] }
  ],
  soft: [
    "Leadership",
    "Problem-Solving",
    "Communication",
    "Teamwork",
    "Time Management",
    "Adaptability",
    "Quick Learning"
  ]
};

const EDUCATION_DATA = [
  {
    degree: "B.E. Computer Science and Engineering",
    institution: "KPR Institute of Engineering and Technology",
    score: "CGPA: 9.6",
    period: "Undergraduate",
    description:
      "Building a strong foundation in core computer science, software development, data structures, OOP, and applied machine learning research."
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Higher Secondary Education",
    score: "97%",
    period: "Completed",
    description:
      "Completed higher secondary schooling with 97% aggregate, establishing strong quantitative and analytical fundamentals."
  }
];

const CERTIFICATIONS_DATA = [
  {
    id: "kaggle-python",
    title: "Python Course",
    issuer: "Kaggle",
    category: "Programming",
    status: "Completed",
    summary:
      "Completed Kaggle's structured Python programming course covering core syntax, functions, loops, and data handling.",
    credentialUrl: ""
  },
  {
    id: "deloitte-cyber-forage",
    title: "Deloitte Australia Cyber Job Simulation",
    issuer: "Forage",
    category: "Cybersecurity",
    status: "Completed",
    summary:
      "Completed practical cybersecurity job simulation exercises designed around real-world threat analysis and response workflows.",
    credentialUrl: ""
  },
  {
    id: "nse-1",
    title: "NSE 1",
    issuer: "Fortinet",
    category: "Network Security",
    status: "Completed",
    summary:
      "Completed Network Security Expert Level 1 covering foundational cybersecurity awareness and threat landscape concepts.",
    credentialUrl: ""
  },
  {
    id: "nse-2",
    title: "NSE 2",
    issuer: "Fortinet",
    category: "Network Security",
    status: "Completed",
    summary:
      "Completed Network Security Expert Level 2 focusing on the evolution of cybersecurity solutions and protection strategies.",
    credentialUrl: ""
  },
  {
    id: "nptel-data-analytics",
    title: "NPTEL: Data Analytics with Python",
    issuer: "NPTEL",
    category: "Data Analytics",
    status: "Passed",
    summary:
      "Successfully passed the NPTEL certification course applying Python to statistical analysis, data exploration, and analytics.",
    credentialUrl: ""
  }
];

// Customize your personal interests and notes here for the "Beyond Work" section on about.html.
const BEYOND_WORK_DATA = [
  {
    tag: "EDITORIAL & WRITING",
    title: "Magazine & Storytelling",
    description:
      "Enjoy curating articles, refining student stories, and coordinating editorial initiatives with the Magazine Department."
  },
  {
    tag: "PROBLEM SOLVING",
    title: "Escape Rooms & Logic Hunts",
    description:
      "Love timed puzzles, lateral-thinking challenges, and collaborative treasure hunts that test teamwork under pressure."
  },
  {
    tag: "CONTINUOUS GROWTH",
    title: "Exploring Emerging Tech",
    description:
      "Spend free time experimenting with Python workflows, cybersecurity fundamentals, and sharpening core problem-solving habits."
  }
];

/**
 * ============================================================================
 * APPLICATION STATE & DOM HELPERS (PAGE-AWARE MULTI-PAGE CONTROLLERS)
 * ============================================================================
 */
const state = {
  activeProjectCategory: "All",
  activeExperienceTab: "all",
  activeSkillsTab: "all",
  activeCredentialsTab: "all",
  lastFocusedElement: null
};

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = String(text);
  return node;
}

function clearNode(node) {
  while (node.firstChild) {
    node.removeChild(node.firstChild);
  }
}

function renderSocialLinks(container) {
  if (!container) return;
  clearNode(container);
  PROFILE_DATA.socialLinks
    .filter((item) => item.url && item.url.trim() !== "")
    .forEach((item) => {
      const link = el("a", "btn btn-outline btn-sm", item.label);
      link.href = item.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      container.appendChild(link);
    });
}

/* ==========================================================================
   Toast & Clipboard Helpers
   ========================================================================== */
let toastTimer = null;

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 2600);
}

async function copyTextToClipboard(text, label) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    showToast(`${label} copied: ${text}`);
    return true;
  } catch {
    showToast(`Could not copy automatically. ${label}: ${text}`);
    return false;
  }
}

/* ==========================================================================
   Shared Header, Active Page Highlighting, Mobile Menu & Theme
   ========================================================================== */
function syncSharedChrome() {
  const brandName = document.getElementById("nav-brand-name");
  if (brandName) brandName.textContent = PROFILE_DATA.name;

  const footerName = document.getElementById("footer-name");
  if (footerName) footerName.textContent = PROFILE_DATA.name;

  const footerYear = document.getElementById("footer-year");
  if (footerYear) footerYear.textContent = new Date().getFullYear();

  // Determine current page from body[data-page] or filename
  let currentPage = document.body.dataset.page || "";
  if (!currentPage) {
    const fileName = window.location.pathname.split("/").pop().toLowerCase();
    if (fileName.includes("projects")) currentPage = "projects";
    else if (fileName.includes("research")) currentPage = "research";
    else if (fileName.includes("experience")) currentPage = "experience";
    else if (fileName.includes("skills")) currentPage = "skills";
    else if (fileName.includes("credentials")) currentPage = "credentials";
    else if (fileName.includes("contact")) currentPage = "contact";
    else if (fileName.includes("about")) currentPage = "about";
    else currentPage = "home";
  }

  document.querySelectorAll("[data-page-link]").forEach((link) => {
    const isCurrent = link.dataset.pageLink === currentPage;
    link.classList.toggle("active", isCurrent);
    if (isCurrent) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

function initMobileMenu() {
  const menuBtn = document.getElementById("mobile-menu-btn");
  const mobileDrawer = document.getElementById("mobile-nav-drawer");
  if (!menuBtn || !mobileDrawer) return;

  const closeMobileMenu = () => {
    mobileDrawer.hidden = true;
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.setAttribute("aria-label", "Open navigation menu");
  };

  menuBtn.addEventListener("click", () => {
    const willOpen = mobileDrawer.hidden;
    mobileDrawer.hidden = !willOpen;
    menuBtn.setAttribute("aria-expanded", String(willOpen));
    menuBtn.setAttribute("aria-label", willOpen ? "Close navigation menu" : "Open navigation menu");
  });

  document.querySelectorAll(".mobile-nav-link").forEach((link) => {
    link.addEventListener("click", closeMobileMenu);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 1020 && !mobileDrawer.hidden) {
      closeMobileMenu();
    }
  });
}

function initThemeToggle() {
  const root = document.documentElement;
  const toggleBtn = document.getElementById("theme-toggle");
  if (!toggleBtn) return;

  const savedTheme = localStorage.getItem("portfolio-theme");
  const initialTheme = savedTheme === "dark" ? "dark" : "light";

  const applyTheme = (theme) => {
    root.setAttribute("data-theme", theme);
    toggleBtn.setAttribute(
      "aria-label",
      theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
    );
  };

  applyTheme(initialTheme);

  toggleBtn.addEventListener("click", () => {
    const nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
    localStorage.setItem("portfolio-theme", nextTheme);
  });
}

/* ==========================================================================
   Home / Intro Page (index.html)
   ========================================================================== */
function renderHeroPortrait() {
  const img = document.getElementById("hero-portrait-img");
  const fallback = document.getElementById("hero-portrait-fallback");
  if (!img || !fallback) return;

  const src = (PROFILE_DATA.portraitSrc || "").trim();
  if (!src) {
    img.hidden = true;
    fallback.hidden = false;
    return;
  }

  img.alt = PROFILE_DATA.portraitAlt || `Portrait of ${PROFILE_DATA.name}`;
  img.onload = () => {
    img.hidden = false;
    fallback.hidden = true;
  };
  img.onerror = () => {
    img.hidden = true;
    fallback.hidden = false;
  };
  img.src = src;
}

function renderHeroPage() {
  const heroName = document.getElementById("hero-name");
  if (!heroName) return;

  heroName.textContent = PROFILE_DATA.name;
  document.getElementById("hero-role").textContent = PROFILE_DATA.role;
  document.getElementById("hero-institution").textContent = PROFILE_DATA.institution;
  document.getElementById("hero-status-text").textContent = PROFILE_DATA.statusText;
  document.getElementById("hero-objective").textContent = PROFILE_DATA.objective;

  renderSocialLinks(document.getElementById("hero-social-links"));
  renderHeroPortrait();

  const highlightsGrid = document.getElementById("hero-highlights-grid");
  if (highlightsGrid) {
    clearNode(highlightsGrid);
    PROFILE_DATA.highlights.forEach((item) => {
      const card = el("div", "highlight-card");
      const meta = el("div", "highlight-meta");
      meta.appendChild(el("strong", "", item.title));
      meta.appendChild(el("span", "", item.subtitle));
      const metric = el("div", "highlight-metric", item.metric);
      card.append(meta, metric);
      highlightsGrid.appendChild(card);
    });
  }
}

/* ==========================================================================
   Projects Page (projects.html)
   ========================================================================== */
function renderProjectFilters() {
  const container = document.getElementById("project-filters");
  if (!container) return;
  clearNode(container);

  const categories = ["All", ...new Set(PROJECTS_DATA.map((p) => p.category))];
  categories.forEach((category) => {
    const btn = el(
      "button",
      `filter-chip${state.activeProjectCategory === category ? " active" : ""}`,
      category
    );
    btn.type = "button";
    btn.setAttribute("aria-pressed", String(state.activeProjectCategory === category));
    btn.addEventListener("click", () => {
      state.activeProjectCategory = category;
      renderProjectFilters();
      renderProjects();
    });
    container.appendChild(btn);
  });
}

function renderProjects() {
  const grid = document.getElementById("projects-grid");
  if (!grid) return;
  clearNode(grid);

  const filtered =
    state.activeProjectCategory === "All"
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => p.category === state.activeProjectCategory);

  if (filtered.length === 0) {
    grid.appendChild(el("div", "empty-state", "No projects match this category yet."));
    return;
  }

  filtered.forEach((project) => {
    const card = el("article", "project-card");
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `View details for ${project.title}`);

    if (project.previewLabel) {
      const preview = el("div", "project-preview");
      preview.appendChild(el("span", "project-preview-label", project.previewLabel));
      preview.appendChild(el("span", "project-preview-glyph", project.previewGlyph || "BUILD"));
      card.appendChild(preview);
    }

    const top = el("div", "project-card-top");
    top.appendChild(el("span", "category-badge", project.category));
    top.appendChild(el("span", "project-year", project.year));

    const title = el("h3", "project-title", project.title);
    const summary = el("p", "project-summary", project.summary);

    const tags = el("div", "tag-list");
    project.techStack.forEach((tech) => {
      tags.appendChild(el("span", "tag-pill", tech));
    });

    const footer = el("div", "project-card-footer");
    const actionBtn = el("button", "card-action-btn", "View Details →");
    actionBtn.type = "button";
    actionBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      openProjectModal(project, actionBtn);
    });
    footer.appendChild(actionBtn);

    const linksRow = el("div", "project-links-row");
    if (project.links && project.links.github) {
      const gh = el("a", "btn btn-outline btn-sm", "Repo");
      gh.href = project.links.github;
      gh.target = "_blank";
      gh.rel = "noopener noreferrer";
      gh.addEventListener("click", (e) => e.stopPropagation());
      linksRow.appendChild(gh);
    }
    if (project.links && project.links.demo) {
      const demo = el("a", "btn btn-primary btn-sm", "Live");
      demo.href = project.links.demo;
      demo.target = "_blank";
      demo.rel = "noopener noreferrer";
      demo.addEventListener("click", (e) => e.stopPropagation());
      linksRow.appendChild(demo);
    }
    if (linksRow.childElementCount > 0) {
      footer.appendChild(linksRow);
    }

    card.append(top, title, summary, tags, footer);

    card.addEventListener("click", () => openProjectModal(project, card));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openProjectModal(project, card);
      }
    });

    grid.appendChild(card);
  });
}

/* ==========================================================================
   Research Page (research.html)
   ========================================================================== */
function renderResearch() {
  const list = document.getElementById("research-list");
  if (!list) return;
  clearNode(list);

  RESEARCH_DATA.forEach((paper) => {
    const card = el("article", "research-card");

    const metaRow = el("div", "research-meta-row");
    metaRow.appendChild(el("span", "research-status-badge", paper.status));
    metaRow.appendChild(el("span", "research-id-badge", `Paper ID: ${paper.paperId}`));
    metaRow.appendChild(el("span", "research-id-badge", `Role: ${paper.role}`));

    const title = el("h2", "research-title", paper.title);
    const venue = el(
      "p",
      "research-venue",
      `${paper.conference} · ${paper.venue} · ${paper.dates}`
    );

    const stats = el("div", "research-stats");
    const statItems = [
      { label: "Dataset", value: paper.dataset },
      { label: "Features", value: paper.features },
      { label: "Benchmark", value: paper.modelsCompared },
      { label: "Test ROC-AUC", value: paper.rocAuc }
    ];
    statItems.forEach((stat) => {
      const box = el("div", "research-stat-box");
      box.appendChild(el("small", "", stat.label));
      box.appendChild(el("strong", "", stat.value));
      stats.appendChild(box);
    });

    const abstract = el("p", "research-abstract", paper.summary);

    const takeaways = el("ul", "research-takeaways");
    paper.highlights.forEach((pt) => {
      takeaways.appendChild(el("li", "", pt));
    });

    const actions = el("div", "research-actions");
    const detailBtn = el("button", "btn btn-secondary btn-sm", "Read Technical Breakdown");
    detailBtn.type = "button";
    detailBtn.addEventListener("click", () => openResearchModal(paper, detailBtn));
    actions.appendChild(detailBtn);

    if (paper.citation) {
      const citeBtn = el("button", "btn btn-outline btn-sm", "Copy Citation");
      citeBtn.type = "button";
      citeBtn.addEventListener("click", () => copyTextToClipboard(paper.citation, "Citation"));
      actions.appendChild(citeBtn);
    }

    if (paper.paperUrl) {
      const pdfLink = el("a", "btn btn-primary btn-sm", "Paper PDF");
      pdfLink.href = paper.paperUrl;
      pdfLink.target = "_blank";
      pdfLink.rel = "noopener noreferrer";
      actions.appendChild(pdfLink);
    }

    if (paper.codeUrl) {
      const codeLink = el("a", "btn btn-outline btn-sm", "Code Repository");
      codeLink.href = paper.codeUrl;
      codeLink.target = "_blank";
      codeLink.rel = "noopener noreferrer";
      actions.appendChild(codeLink);
    }

    card.append(metaRow, title, venue, stats, abstract, takeaways, actions);
    list.appendChild(card);
  });
}

/* ==========================================================================
   Just Me Page (about.html): Experience, Credentials, Beyond Work & Contact
   ========================================================================== */
function createTimelineSection(headingText, items) {
  const section = el("div");
  section.appendChild(el("h3", "exp-group-title", headingText));

  const grid = el("div", "timeline-grid");
  items.forEach((item) => {
    const card = el("article", "timeline-card");
    const header = el("div", "timeline-card-header");
    header.appendChild(el("h4", "", item.title));
    header.appendChild(el("span", "period-pill", item.period));

    const org = el("p", "timeline-org", item.organization);
    const desc = el("p", "timeline-desc", item.description);

    card.append(header, org, desc);
    grid.appendChild(card);
  });

  section.appendChild(grid);
  return section;
}

function renderExperienceSection() {
  const container = document.getElementById("experience-content");
  if (!container) return;

  const totalCount =
    EXPERIENCE_DATA.length + ACHIEVEMENTS_DATA.length + LEADERSHIP_DATA.length;
  document.getElementById("count-exp-all").textContent = totalCount;
  document.getElementById("count-exp-internships").textContent = EXPERIENCE_DATA.length;
  document.getElementById("count-exp-achievements").textContent = ACHIEVEMENTS_DATA.length;
  document.getElementById("count-exp-leadership").textContent = LEADERSHIP_DATA.length;

  clearNode(container);

  const wrapper = el("div", "experience-groups");
  const tab = state.activeExperienceTab;

  if (tab === "all" || tab === "internships") {
    wrapper.appendChild(createTimelineSection("Internships", EXPERIENCE_DATA));
  }
  if (tab === "all" || tab === "achievements") {
    wrapper.appendChild(createTimelineSection("Achievements & Honors", ACHIEVEMENTS_DATA));
  }
  if (tab === "all" || tab === "leadership") {
    wrapper.appendChild(
      createTimelineSection("Leadership & Responsibilities", LEADERSHIP_DATA)
    );
  }

  container.appendChild(wrapper);
}

function initExperienceTabs() {
  const tabButtons = document.querySelectorAll("[data-exp-tab]");
  if (tabButtons.length === 0) return;

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeExperienceTab = btn.dataset.expTab;
      tabButtons.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle("active", isActive);
        b.setAttribute("aria-selected", String(isActive));
      });
      renderExperienceSection();
    });
  });
}

function createTechnicalSkillsPanel() {
  const techPanel = el("div", "skill-panel");
  techPanel.appendChild(el("h4", "", "Technical Skills"));
  const techList = el("div", "skill-groups-list");

  SKILLS_DATA.technical.forEach((group) => {
    const row = el("div", "skill-group-row");
    row.appendChild(el("span", "skill-group-label", group.group));

    const cloud = el("div", "pill-cloud");
    group.items.forEach((skill) => {
      cloud.appendChild(el("span", "skill-pill", skill));
    });

    row.appendChild(cloud);
    techList.appendChild(row);
  });
  techPanel.appendChild(techList);
  return techPanel;
}

function createSoftSkillsPanel() {
  const softPanel = el("div", "skill-panel");
  softPanel.appendChild(el("h4", "", "Soft Skills"));
  const softCloud = el("div", "pill-cloud");
  SKILLS_DATA.soft.forEach((skill) => {
    softCloud.appendChild(el("span", "skill-pill skill-pill-soft", skill));
  });
  softPanel.appendChild(softCloud);
  return softPanel;
}

function createSkillsBlock() {
  const block = el("div");
  block.appendChild(el("h3", "cred-block-title", "Technical & Soft Skills"));

  const layout = el("div", "skills-layout");
  layout.append(createTechnicalSkillsPanel(), createSoftSkillsPanel());
  block.appendChild(layout);
  return block;
}

function renderSkillsSection() {
  const container = document.getElementById("skills-content");
  if (!container) return;
  clearNode(container);

  const tab = state.activeSkillsTab;
  if (tab === "all") {
    const layout = el("div", "skills-layout");
    layout.append(createTechnicalSkillsPanel(), createSoftSkillsPanel());
    container.appendChild(layout);
    return;
  }

  if (tab === "technical") {
    container.appendChild(createTechnicalSkillsPanel());
  } else if (tab === "soft") {
    container.appendChild(createSoftSkillsPanel());
  }
}

function initSkillsTabs() {
  const tabButtons = document.querySelectorAll("[data-skill-tab]");
  if (tabButtons.length === 0) return;

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeSkillsTab = btn.dataset.skillTab;
      tabButtons.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle("active", isActive);
        b.setAttribute("aria-selected", String(isActive));
      });
      renderSkillsSection();
    });
  });
}

function createEducationBlock() {
  const block = el("div");
  block.appendChild(el("h3", "cred-block-title", "Education"));

  const grid = el("div", "education-grid");
  EDUCATION_DATA.forEach((edu) => {
    const card = el("article", "edu-card");
    const header = el("div", "timeline-card-header");
    header.appendChild(el("h4", "", edu.degree));
    header.appendChild(el("span", "period-pill", edu.period));

    const inst = el("p", "timeline-org", edu.institution);
    const desc = el("p", "timeline-desc", edu.description);
    const score = el("span", "edu-score", edu.score);

    card.append(header, inst, desc, score);
    grid.appendChild(card);
  });

  block.appendChild(grid);
  return block;
}

function createCertificationsBlock() {
  const block = el("div");
  block.appendChild(el("h3", "cred-block-title", "Certifications"));

  const grid = el("div", "certs-grid");
  CERTIFICATIONS_DATA.forEach((cert) => {
    const card = el("article", "cert-card");
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `View details for ${cert.title}`);

    const top = el("div");
    const meta = el("div", "project-card-top");
    meta.appendChild(el("span", "category-badge", cert.category));
    meta.appendChild(el("span", "period-pill", cert.status));

    const title = el("h4", "", cert.title);
    const issuer = el("p", "cert-issuer", `Issued by ${cert.issuer}`);
    top.append(meta, title, issuer);

    const footer = el("div", "project-card-footer");
    const btn = el("button", "card-action-btn", "Certificate Details →");
    btn.type = "button";
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      openCertificationModal(cert, btn);
    });
    footer.appendChild(btn);

    card.append(top, footer);
    card.addEventListener("click", () => openCertificationModal(cert, card));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openCertificationModal(cert, card);
      }
    });

    grid.appendChild(card);
  });

  block.appendChild(grid);
  return block;
}

function renderCredentialsSection() {
  const container = document.getElementById("credentials-content");
  if (!container) return;

  document.getElementById("count-certs").textContent = CERTIFICATIONS_DATA.length;
  clearNode(container);

  const stack = el("div", "credentials-stack");
  const tab = state.activeCredentialsTab;

  if (tab === "all" || tab === "skills") {
    stack.appendChild(createSkillsBlock());
  }
  if (tab === "all" || tab === "education") {
    stack.appendChild(createEducationBlock());
  }
  if (tab === "all" || tab === "certifications") {
    stack.appendChild(createCertificationsBlock());
  }

  container.appendChild(stack);
}

function initCredentialsTabs() {
  const tabButtons = document.querySelectorAll("[data-cred-tab]");
  if (tabButtons.length === 0) return;

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeCredentialsTab = btn.dataset.credTab;
      tabButtons.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle("active", isActive);
        b.setAttribute("aria-selected", String(isActive));
      });
      renderCredentialsSection();
    });
  });
}

function renderBeyondWorkSection() {
  const grid = document.getElementById("beyond-work-grid");
  if (!grid) return;
  clearNode(grid);

  BEYOND_WORK_DATA.forEach((item) => {
    const card = el("article", "beyond-card");
    card.appendChild(el("span", "mono-label", item.tag));
    card.appendChild(el("h3", "", item.title));
    card.appendChild(el("p", "", item.description));
    grid.appendChild(card);
  });
}

function initContactInteractions() {
  const emailDisplay = document.getElementById("contact-email-display");
  if (emailDisplay) {
    emailDisplay.textContent = PROFILE_DATA.email;
    document.getElementById("contact-mailto-link").href = `mailto:${PROFILE_DATA.email}`;
    document.getElementById("form-recipient-email").textContent = PROFILE_DATA.email;
  }

  const phoneDisplay = document.getElementById("contact-phone-display");
  if (phoneDisplay) {
    phoneDisplay.textContent = PROFILE_DATA.phone;
    document.getElementById("contact-tel-link").href = `tel:${PROFILE_DATA.phone}`;
  }

  const aboutBio = document.getElementById("about-bio");
  if (aboutBio && PROFILE_DATA.aboutBio) {
    aboutBio.textContent = PROFILE_DATA.aboutBio;
  }

  renderSocialLinks(document.getElementById("about-social-links"));

  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const target = btn.dataset.copyTarget;
      const value = target === "phone" ? PROFILE_DATA.phone : PROFILE_DATA.email;
      const label = target === "phone" ? "Phone number" : "Email address";

      const ok = await copyTextToClipboard(value, label);
      if (ok) {
        const originalText = btn.textContent;
        btn.textContent = "Copied!";
        setTimeout(() => {
          btn.textContent = originalText;
        }, 1600);
      }
    });
  });

  const form = document.getElementById("contact-form");
  const feedback = document.getElementById("form-feedback");
  if (!form || !feedback) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("msg-name").value.trim();
    const senderEmail = document.getElementById("msg-email").value.trim();
    const subject = document.getElementById("msg-subject").value.trim();
    const message = document.getElementById("msg-body").value.trim();

    feedback.className = "form-feedback";

    if (!name || !senderEmail || !subject || !message) {
      feedback.classList.add("error");
      feedback.textContent = "Please complete all fields before composing your email.";
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail);
    if (!emailValid) {
      feedback.classList.add("error");
      feedback.textContent = "Please enter a valid email address.";
      return;
    }

    const bodyText = `Hi Dheetchana,\n\n${message}\n\nBest regards,\n${name}\n(${senderEmail})`;
    const mailtoUrl = `mailto:${PROFILE_DATA.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(bodyText)}`;

    feedback.classList.add("success");
    feedback.textContent = "Opening your email client with a pre-filled draft...";
    showToast("Email draft prepared!");
    window.location.href = mailtoUrl;
  });
}

/* ==========================================================================
   Reusable Accessible Detail Modal
   ========================================================================== */
function openModal({ eyebrow, title, bodyNodes, footerNodes, triggerEl }) {
  const backdrop = document.getElementById("detail-modal-backdrop");
  const dialog = document.getElementById("detail-modal");
  const modalBody = document.getElementById("modal-body");
  const modalFooter = document.getElementById("modal-footer");
  if (!backdrop || !dialog || !modalBody || !modalFooter) return;

  state.lastFocusedElement = triggerEl || document.activeElement;

  document.getElementById("modal-eyebrow").textContent = eyebrow;
  document.getElementById("modal-title").textContent = title;

  clearNode(modalBody);
  bodyNodes.forEach((node) => modalBody.appendChild(node));

  clearNode(modalFooter);
  if (footerNodes && footerNodes.length > 0) {
    footerNodes.forEach((node) => modalFooter.appendChild(node));
  }
  const closeFooterBtn = el("button", "btn btn-outline btn-sm", "Close");
  closeFooterBtn.type = "button";
  closeFooterBtn.addEventListener("click", closeModal);
  modalFooter.appendChild(closeFooterBtn);

  backdrop.hidden = false;
  document.body.style.overflow = "hidden";
  dialog.focus();
}

function closeModal() {
  const backdrop = document.getElementById("detail-modal-backdrop");
  if (!backdrop || backdrop.hidden) return;
  backdrop.hidden = true;
  document.body.style.overflow = "";
  if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === "function") {
    state.lastFocusedElement.focus();
  }
}

function openProjectModal(project, triggerEl) {
  const overviewWrap = el("div");
  overviewWrap.appendChild(el("h4", "modal-section-heading", "Overview"));
  overviewWrap.appendChild(el("p", "", project.details));

  const stackWrap = el("div");
  stackWrap.appendChild(el("h4", "modal-section-heading", "Tech Stack & Focus"));
  const tags = el("div", "tag-list");
  project.techStack.forEach((tech) => tags.appendChild(el("span", "tag-pill", tech)));
  stackWrap.appendChild(tags);

  const highlightsWrap = el("div");
  highlightsWrap.appendChild(el("h4", "modal-section-heading", "Key Highlights"));
  const list = el("ul", "modal-list");
  project.highlights.forEach((point) => list.appendChild(el("li", "", point)));
  highlightsWrap.appendChild(list);

  const footerNodes = [];
  if (project.links && project.links.github) {
    const ghLink = el("a", "btn btn-secondary btn-sm", "View Source");
    ghLink.href = project.links.github;
    ghLink.target = "_blank";
    ghLink.rel = "noopener noreferrer";
    footerNodes.push(ghLink);
  }
  if (project.links && project.links.demo) {
    const demoLink = el("a", "btn btn-primary btn-sm", "Live Demo");
    demoLink.href = project.links.demo;
    demoLink.target = "_blank";
    demoLink.rel = "noopener noreferrer";
    footerNodes.push(demoLink);
  }

  openModal({
    eyebrow: project.category,
    title: project.title,
    bodyNodes: [overviewWrap, stackWrap, highlightsWrap],
    footerNodes,
    triggerEl
  });
}

function openResearchModal(paper, triggerEl) {
  const venueWrap = el("div");
  venueWrap.appendChild(el("h4", "modal-section-heading", "Conference & Publication Info"));
  venueWrap.appendChild(
    el(
      "p",
      "",
      `${paper.role} · ${paper.conference} · ${paper.venue} (${paper.dates}) · Paper ID: ${paper.paperId}`
    )
  );

  const summaryWrap = el("div");
  summaryWrap.appendChild(el("h4", "modal-section-heading", "Technical Summary"));
  summaryWrap.appendChild(el("p", "", paper.summary));

  const highlightsWrap = el("div");
  highlightsWrap.appendChild(el("h4", "modal-section-heading", "Key Details"));
  const list = el("ul", "modal-list");
  paper.highlights.forEach((pt) => list.appendChild(el("li", "", pt)));
  highlightsWrap.appendChild(list);

  const footerNodes = [];
  if (paper.citation) {
    const citeBtn = el("button", "btn btn-secondary btn-sm", "Copy Citation");
    citeBtn.type = "button";
    citeBtn.addEventListener("click", () => copyTextToClipboard(paper.citation, "Citation"));
    footerNodes.push(citeBtn);
  }
  if (paper.paperUrl) {
    const paperLink = el("a", "btn btn-primary btn-sm", "Read Paper");
    paperLink.href = paper.paperUrl;
    paperLink.target = "_blank";
    paperLink.rel = "noopener noreferrer";
    footerNodes.push(paperLink);
  }
  if (paper.codeUrl) {
    const codeLink = el("a", "btn btn-outline btn-sm", "View Code");
    codeLink.href = paper.codeUrl;
    codeLink.target = "_blank";
    codeLink.rel = "noopener noreferrer";
    footerNodes.push(codeLink);
  }

  openModal({
    eyebrow: `${paper.status} · ${paper.paperId}`,
    title: paper.title,
    bodyNodes: [venueWrap, summaryWrap, highlightsWrap],
    footerNodes,
    triggerEl
  });
}

function openCertificationModal(cert, triggerEl) {
  const issuerWrap = el("div");
  issuerWrap.appendChild(el("h4", "modal-section-heading", "Issuing Organization & Status"));
  issuerWrap.appendChild(el("p", "", `${cert.issuer} · Status: ${cert.status}`));

  const summaryWrap = el("div");
  summaryWrap.appendChild(el("h4", "modal-section-heading", "Overview"));
  summaryWrap.appendChild(el("p", "", cert.summary));

  const footerNodes = [];
  if (cert.credentialUrl) {
    const link = el("a", "btn btn-primary btn-sm", "Verify Credential");
    link.href = cert.credentialUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    footerNodes.push(link);
  }

  openModal({
    eyebrow: `Certification · ${cert.category}`,
    title: cert.title,
    bodyNodes: [issuerWrap, summaryWrap],
    footerNodes,
    triggerEl
  });
}

function initModalHandlers() {
  const backdrop = document.getElementById("detail-modal-backdrop");
  const closeBtn = document.getElementById("modal-close-btn");
  if (!backdrop || !closeBtn) return;

  closeBtn.addEventListener("click", closeModal);
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !backdrop.hidden) {
      closeModal();
    }
  });
}

/* ==========================================================================
   Initialize Multi-Page Portfolio
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  syncSharedChrome();
  initMobileMenu();
  initThemeToggle();
  initModalHandlers();

  // Page-specific renderers (no-op safely if target elements are on another page)
  renderHeroPage();
  renderProjectFilters();
  renderProjects();
  renderResearch();
  initExperienceTabs();
  renderExperienceSection();
  initSkillsTabs();
  renderSkillsSection();
  initCredentialsTabs();
  renderCredentialsSection();
  renderBeyondWorkSection();
  initContactInteractions();
});
