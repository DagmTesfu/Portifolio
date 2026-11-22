/* ==========================================================================
   DATA — single source of truth for cards, case studies, terminal & palette
   ========================================================================== */
const EMAIL = "tesfudagmtt@gmail.com";
const RESUME = "assets/Dagmawi_Tesfu_Temesgen_CV_Updated.pdf";
const GITHUB = "https://github.com/DagmTesfu";
const LINKEDIN = "https://www.linkedin.com/in/dagmawi-tesfu-3a7644419";

const PROJECTS = [
  {
    slug: "sit-with-him",
    title: "Sit with Him",
    type: "Progressive Web App (PWA) · Frontend",
    kind: "Offline-first PWA",
    status: "Live",
    focus: "Offline & privacy",
    color: "#e2cf8f",
    card: "#111a14",
    logo: "assets/projects/sit-with-him/logo.jpg",
    frame: "phone",
    short: "Distraction-free, offline-first Christian devotional & scripture meditation app — zero dependencies, sub-100ms loads, fully private journaling.",
    summary: "Distraction-free, offline-first Christian devotional & scripture meditation Progressive Web App. Built with pure zero-dependency vanilla JavaScript and Service Workers for sub-100ms load times, client-side Bible parsing, and 100% private on-device journaling.",
    metrics: [["<100ms", "load time, zero build step"], ["3", "Bible translations, fully offline"], ["42+", "emotions mapped to scripture"]],
    highlights: [
      "Zero-dependency, zero-build vanilla JS architecture (< 100ms load time, minimal memory footprint)",
      "Custom client-side Bible parser indexing KJV, WEB, & ASV offline JSON datasets",
      "Progressive Web App with Service Workers & Cache API for full offline capability on iOS & Android",
      "Dynamic scripture engine mapping 42+ emotions and temptations to contextual verses",
      "100% privacy-first: all notes, prayer tracking, and highlights persist exclusively in client LocalStorage"
    ],
    flow: ["Service Worker cache", "Vanilla JS app shell", "Client-side Bible parser", "LocalStorage journal"],
    note: "100% client-side PWA. Offline caching, responsive safe-area layout, zero external databases.",
    stack: ["Vanilla JS", "Modern CSS3", "PWA", "Service Workers", "Cache API", "Web App Manifest", "LocalStorage", "Netlify"],
    links: [
      { label: "Live App", href: "https://sit-with-him.netlify.app", icon: "↗", primary: true },
      { label: "GitHub", href: "https://github.com/DagmTesfu/Sit-With-Him", icon: "↗" }
    ],
    shots: [
      { src: "assets/projects/sit-with-him/01-today.png", alt: "Sit with Him Today screen with daily scripture and arrival prompt", cap: "Today", sub: "Distraction-Free Devotional & Lectio Divina" },
      { src: "assets/projects/sit-with-him/02-feelings.png", alt: "Sit with Him Feelings screen categorizing emotions and struggles", cap: "Feelings", sub: "42+ Emotion & Struggle-Based Scripture Mapping" },
      { src: "assets/projects/sit-with-him/03-bible.png", alt: "Sit with Him multi-translation Bible reader with verse indexing", cap: "Bible Reader", sub: "KJV, WEB, ASV Offline Bible Parsing Engine" },
      { src: "assets/projects/sit-with-him/04-tempted.png", alt: "Sit with Him Temptation support and Scripture guidance", cap: "When Tempted", sub: "Contextual Verses & Stillness Meditation" },
      { src: "assets/projects/sit-with-him/05-journal.png", alt: "Sit with Him Journal and prayer reflections log", cap: "Journal", sub: "Prayer Tracking & Answered Prayer Logs" }
    ]
  },
  {
    slug: "tabsplit",
    title: "TabSplit",
    type: "AI & Consumer Utility",
    kind: "Mobile-first web app",
    status: "Live demo",
    focus: "AI + exact math",
    color: "#c6ff3d",
    card: "#10140a",
    frame: "phone-light",
    short: "Split the bill. Not the friendship. Gemini Vision reads the receipt, a human confirms, and the server calculates exact per-person shares.",
    summary: "Split the bill. Not the friendship. A mobile-first receipt splitting web application that uses Google Gemini Vision to extract items and prices from restaurant receipts, allows human verification, and calculates exact per-person shares with integer minor-unit math.",
    metrics: [["20MB → 5MB", "client-side photo compression"], ["Exact", "integer minor-unit shares"], ["No account", "needed to join a bill"]],
    highlights: [
      "Client-side compression (up to 20MB phone photos optimized under 5MB)",
      "Gemini Vision server-side integration keeping API keys secure",
      "Deterministic integer minor-unit arithmetic with largest-remainder rounding",
      "Unique shareable bill links for guest access without account creation",
      "Server-side recalculation, rate limiting & Supabase Row Level Security"
    ],
    flow: ["AI reads", "Human confirms", "Server calculates", "Database stores the truth"],
    note: "AI reads → Human confirms → Server calculates → Database stores the truth.",
    stack: ["React", "Vite", "Node.js", "Express", "Gemini Vision", "Supabase", "PostgreSQL", "Tailwind CSS"],
    links: [
      { label: "Live Demo", href: "https://tab-split-lime.vercel.app/", icon: "↗", primary: true },
      { label: "GitHub", href: "https://github.com/DagmTesfu/TabSplit", icon: "↗" }
    ],
    shots: [
      { src: "assets/projects/tabsplit/01-home.png", alt: "TabSplit Home screen showing Split the bill, not the friendship tagline and how it works breakdown", cap: "Snap", sub: "Landing & How It Works" },
      { src: "assets/projects/tabsplit/02-scan.png", alt: "TabSplit Scan Receipt screen showing currency picker and photo upload options", cap: "Upload", sub: "Camera & Gallery Receipt Scan" },
      { src: "assets/projects/tabsplit/03-review.png", alt: "TabSplit Review Receipt screen showing extracted items and prices from Punjab Restaurant", cap: "Review", sub: "Gemini Vision Item Extraction" },
      { src: "assets/projects/tabsplit/04-people.png", alt: "TabSplit People screen showing Biruck and Bemnet assigned to split the bill", cap: "People", sub: "Group Member Assignment" },
      { src: "assets/projects/tabsplit/05-summary.png", alt: "TabSplit Bill Summary screen showing calculated item shares, taxes, and swipe to finalize", cap: "Summary", sub: "Deterministic Per-Person Totals" }
    ]
  },
  {
    slug: "unsub",
    title: "UnSub",
    type: "Privacy-First Chromium Extension",
    kind: "Browser extension",
    status: "v1.0.0 released",
    focus: "Privacy-first",
    color: "#a99cff",
    card: "#130f24",
    frame: "browser",
    short: "Stop paying for things you don't use. Tracks subscription visits locally, flags 30+ days of inactivity, and surfaces direct cancellation links.",
    summary: "Stop paying for things you don't use. A privacy-first Chromium browser extension that tracks subscription-domain visits locally, detects when a service hasn't been visited in 30+ days, and surfaces direct cancellation links. Zero external servers, zero telemetry, and 100% on-device storage.",
    metrics: [["30-day", "inactivity detection"], ["0", "external servers"], ["0", "telemetry or tracking"]],
    highlights: [
      "Local visit tracking via Chrome Tabs API without saving general browsing history",
      "30-day inactivity detection powered by Manifest V3 background alarms",
      "Direct account-management and cancellation links for zero-friction unsubscription",
      "Native local browser notifications alerting users before recurring renewals",
      "Zero-telemetry architecture — no remote backend, tracking, or data collection"
    ],
    flow: ["Tabs API visit signal", "Chrome Local Storage", "30-day alarm check", "Notification + cancel link"],
    note: "Client-side only. All subscription and visit logs reside exclusively in Chrome Local Storage.",
    extra: "Note: GitHub release requires Chrome Developer Mode (Load Unpacked). Edge Add-ons store release is currently in review.",
    stack: ["React", "Vite", "JavaScript", "Manifest V3", "Chrome Storage API", "Chrome Tabs API", "Chrome Alarms API", "Chrome Notifications API", "Tailwind CSS"],
    links: [
      { label: "Download v1.0.0", href: "https://github.com/DagmTesfu/UnSub/releases/tag/v1.0.0", icon: "↓", primary: true },
      { label: "GitHub", href: "https://github.com/DagmTesfu/UnSub", icon: "↗" },
      { label: "Privacy Policy", href: "https://dagmtesfu.github.io/UnSub/PRIVACY", icon: "↗" },
      { label: "Edge Add-ons (In Review)", pending: true }
    ],
    shots: [
      { src: "assets/projects/unsub/01-tracker.png", alt: "UnSub extension dashboard showing active subscription tracking and monthly bleed calculation", cap: "Audit & Track", sub: "Local Inactivity Monitor" },
      { src: "assets/projects/unsub/02-alert.png", alt: "UnSub 30-day inactivity alert highlighting an unused subscription with direct cancellation button", cap: "30-Day Alert", sub: "Direct Cancellation Link" }
    ]
  },
  {
    slug: "accesspilot",
    title: "AccessPilot",
    type: "Developer tooling",
    kind: "AI developer tool",
    status: "Building",
    building: true,
    focus: "WCAG 2.2 accessibility",
    color: "#4fe3d0",
    card: "#0a1a1e",
    frame: "wide",
    short: "An AI-powered accessibility engineering platform: scan for WCAG 2.2 violations, trace them to source, generate grounded fixes, and verify.",
    summary: "An AI-powered accessibility engineering platform currently under active development. Scans websites and repositories for WCAG 2.2 violations, traces findings to their source code, generates grounded code fixes, applies patches deterministically, and verifies the fix resolved the issue.",
    metrics: [["WCAG 2.2", "axe-based scanning"], ["5 steps", "scan → trace → fix → apply → verify"], ["Building", "active development"]],
    highlights: [
      "Automated axe-based WCAG 2.2 scanning",
      "Source-code location and context tracing",
      "AI-generated, grounded code patches",
      "Deterministic patch application and re-verification",
      "URL safety checks and secure repository handling"
    ],
    flow: ["Scan (axe-core)", "Trace to source", "Generate fix (AI)", "Apply patch", "Verify"],
    note: "Engineering workflow: Scan / Fix / Verify.",
    stack: ["Node.js", "axe-core", "AI", "Docker", "REST API"],
    links: [],
    shots: [
      { src: "assets/projects/accesspilot.webp", alt: "Interface showing a scanned webpage with WCAG violations highlighted, an AI-generated code fix diff, and a verification status bar", cap: "Engineering workflow", sub: "Scan / Fix / Verify", w: 1536, h: 1024 }
    ]
  },
  {
    slug: "zebo",
    title: "Sales Operations & Custom Lottery Platform",
    shortTitle: "Zebo Operations",
    type: "Client Project · Operations",
    kind: "Client platform",
    status: "Private (NDA)",
    focus: "Business operations",
    color: "#ff8cc4",
    card: "#200e19",
    frame: "phone",
    short: "A private operations platform for Zebo Cookies: Telegram sales logging for field reps, an admin approval portal, and a custom lottery engine.",
    summary: "A private business operations platform custom-built for Zebo Cookies. Combines a Telegram-based daily sales interface for field representatives with a secure administrative financial approval portal and custom promotional lottery engine.",
    metrics: [["Telegram", "daily sales logging for reps"], ["Admin", "financial approval portal"], ["Custom", "promotional lottery engine"]],
    highlights: [
      "Telegram sales logging: Field reps record daily sales directly in Telegram",
      "Admin financial approvals: Managers review, reconcile, and approve daily collected money",
      "Custom promotional lottery: Algorithmic draw system tailored for marketing campaigns",
      "Role-based access: Secure auth protecting proprietary enterprise data"
    ],
    flow: ["Telegram bot (field sales)", "Express API", "PostgreSQL / Supabase", "Admin approvals", "Lottery draw"],
    note: "Built for private client operations — internal dashboard data protected under NDA.",
    stack: ["Node.js", "Express", "PostgreSQL", "Supabase", "Telegram Bot API", "React"],
    links: [],
    shots: [
      { src: "assets/projects/zebo-sales-lottery.png", alt: "Secure login interface for Zebo Cookies Bazaar operations and Mega Giveaway Draw system", cap: "Bazaar operations portal", sub: "Telegram sales & Admin approval" }
    ]
  }
];

const SKILL_CATS = {
  frontend: { label: "Frontend", c: "var(--c-lime)" },
  backend: { label: "Backend", c: "var(--c-iris)" },
  data: { label: "Data", c: "var(--c-teal)" },
  ai: { label: "AI", c: "var(--c-pink)" },
  engineering: { label: "Engineering", c: "var(--c-sand)" },
  deploy: { label: "Deployment", c: "var(--c-sky)" }
};

const SKILLS = [
  ["frontend", ["React", "Next.js", "JavaScript", "TypeScript", "Tailwind CSS"]],
  ["backend", ["Node.js", "Express.js", "REST APIs"]],
  ["data", ["PostgreSQL", "Supabase", "SQL"]],
  ["ai", ["OpenAI API", "AI-assisted code analysis", "AI code generation/patching"]],
  ["engineering", ["Git", "GitHub", "Docker", "Manifest V3", "PWA & Service Workers", "Chrome APIs", "WCAG 2.2", "axe"]],
  ["deploy", ["Vercel", "Netlify"]]
];

const GEEZ_NUM = ["", "፩", "፪", "፫", "፬", "፭"];
const REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const FINE_POINTER = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/* ==========================================================================
   Boot
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  renderProjects();
  renderKeyboard();

  setupLoader();
  setupTheme();
  setupNavigation();
  setupNavPill();
  setupScrollEffects();
  setupActiveNavigation();
  setupSplitName();
  setupRotator();
  setupFidelField();
  setupReveal();
  setupManifesto();
  setupMarquee();
  setupTiles();
  setupClocks();
  setupGitHub();
  setupProjectCards();
  setupCaseStudy();
  setupProcess();
  setupKeyboard();
  setupTerminal();
  setupContact();
  setupCopyEmail();
  setupMagnetic();
  setupCursor();
  setupPalette();

  document.querySelectorAll("[data-year]").forEach((el) => { el.textContent = new Date().getFullYear(); });
});

/* ==========================================================================
   Helpers
   ========================================================================== */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
const pad = (n) => String(n).padStart(2, "0");
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

let toastTimer;
function toast(message) {
  const el = $("#toast");
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2400);
}

async function copyEmail(trigger) {
  try {
    await navigator.clipboard.writeText(EMAIL);
    toast("✓ Email copied to clipboard");
    if (trigger) {
      trigger.classList.add("copied");
      setTimeout(() => trigger.classList.remove("copied"), 2000);
    }
    return true;
  } catch (e) {
    window.location.href = `mailto:${EMAIL}`;
    return false;
  }
}

function downloadResume() {
  const a = document.createElement("a");
  a.href = RESUME;
  a.download = "Dagmawi_Tesfu_Resume.pdf";
  document.body.appendChild(a);
  a.click();
  a.remove();
}

/* Ge'ez (Ethiopic) numerals */
function toGeez(n) {
  const ones = ["", "፩", "፪", "፫", "፬", "፭", "፮", "፯", "፰", "፱"];
  const tens = ["", "፲", "፳", "፴", "፵", "፶", "፷", "፸", "፹", "፺"];
  const two = (x) => tens[Math.floor(x / 10)] + ones[x % 10];
  if (n < 100) return two(n);
  const h = Math.floor(n / 100);
  return (h > 1 ? two(h) : "") + "፻" + two(n % 100);
}

/* Ethiopian calendar from a Gregorian Y/M/D */
const EC_MONTHS = ["Meskerem", "Tikimt", "Hidar", "Tahsas", "Tir", "Yekatit", "Megabit", "Miyazia", "Ginbot", "Sene", "Hamle", "Nehase", "Pagume"];
const EC_MONTHS_AM = ["መስከረም", "ጥቅምት", "ኅዳር", "ታኅሣሥ", "ጥር", "የካቲት", "መጋቢት", "ሚያዝያ", "ግንቦት", "ሰኔ", "ሐምሌ", "ነሐሴ", "ጳጉሜን"];

function toEthiopian(y, m, d) {
  const jdn = Math.floor(Date.UTC(y, m - 1, d) / 864e5) + 2440588;
  const r = (jdn - 1723856) % 1461;
  const n = (r % 365) + 365 * Math.floor(r / 1460);
  return {
    year: 4 * Math.floor((jdn - 1723856) / 1461) + Math.floor(r / 365) - Math.floor(r / 1460),
    month: Math.floor(n / 30) + 1,
    day: (n % 30) + 1
  };
}

function addisNow() {
  const parts = {};
  try {
    new Intl.DateTimeFormat("en-GB", {
      timeZone: "Africa/Addis_Ababa", hour12: false,
      year: "numeric", month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit"
    }).formatToParts(new Date()).forEach((p) => { parts[p.type] = p.value; });
  } catch (e) {
    const d = new Date(Date.now() + (180 + new Date().getTimezoneOffset()) * 60000);
    Object.assign(parts, { year: d.getFullYear(), month: d.getMonth() + 1, day: d.getDate(), hour: d.getHours(), minute: d.getMinutes() });
  }
  const hour = Number(parts.hour) % 24;
  const minute = Number(parts.minute);
  const et = (hour + 6) % 12 === 0 ? 12 : (hour + 6) % 12;
  const ec = toEthiopian(Number(parts.year), Number(parts.month), Number(parts.day));
  return {
    gc: `${pad(hour)}:${pad(minute)}`,
    et: `${et}:${pad(minute)} · ${hour >= 6 && hour < 18 ? "day" : "night"}`,
    ec,
    ecDate: `${EC_MONTHS[ec.month - 1]} ${ec.day}, ${ec.year} EC`,
    ecDateAm: `${EC_MONTHS_AM[ec.month - 1]} ${toGeez(ec.day)} ${toGeez(ec.year)}`,
    gcDate: `${parts.year}-${pad(parts.month)}-${pad(parts.day)}`
  };
}

/* ==========================================================================
   Loader
   ========================================================================== */
function setupLoader() {
  const root = document.documentElement;
  const loader = $(".loader");
  const finish = () => {
    document.body.classList.add("loaded");
    try { sessionStorage.setItem("intro-seen", "1"); } catch (e) { /* ignore */ }
  };

  if (root.classList.contains("skip-intro") || location.hash.startsWith("#/work/")) {
    if (loader) loader.remove();
    requestAnimationFrame(finish);
    return;
  }

  const words = $$(".loader-words span", loader);
  const count = $(".loader-count", loader);
  const start = performance.now();
  const DURATION = 1900;

  words.forEach((word, i) => {
    setTimeout(() => {
      if (words[i - 1]) { words[i - 1].classList.remove("in"); words[i - 1].classList.add("out"); }
      word.classList.add("in");
    }, 80 + i * 560);
  });

  const tick = (now) => {
    const p = clamp((now - start) / DURATION, 0, 1);
    count.textContent = String(Math.round((1 - Math.pow(1 - p, 3)) * 100)).padStart(3, "0");
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);

  setTimeout(() => {
    loader.classList.add("done");
    finish();
    setTimeout(() => loader.remove(), 1100);
  }, DURATION + 150);
}

/* ==========================================================================
   Theme
   ========================================================================== */
function setupTheme() {
  const root = document.documentElement;
  const toggle = $(".theme-toggle");
  const meta = $("meta[name='theme-color']");

  const sync = () => {
    const dark = root.getAttribute("data-theme") === "dark";
    toggle.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
    meta.setAttribute("content", dark ? "#08090d" : "#efede6");
    document.dispatchEvent(new CustomEvent("themechange"));
  };

  const toggleTheme = (event) => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    const apply = () => {
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) { /* ignore */ }
      sync();
    };
    if (!document.startViewTransition || REDUCED) { apply(); return; }

    const rect = toggle.getBoundingClientRect();
    const x = event && event.clientX ? event.clientX : rect.left + rect.width / 2;
    const y = event && event.clientY ? event.clientY : rect.top + rect.height / 2;
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    document.startViewTransition(apply).ready.then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 800, easing: "cubic-bezier(0.76, 0, 0.24, 1)", pseudoElement: "::view-transition-new(root)" }
      );
    }).catch(() => {});
  };

  window.toggleTheme = toggleTheme;
  toggle.addEventListener("click", toggleTheme);
  sync();
}

/* ==========================================================================
   Navigation
   ========================================================================== */
function setupNavigation() {
  const toggle = $(".menu-toggle");
  const nav = $(".nav");
  const label = $(".menu-label", toggle);

  const close = () => {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    label.textContent = "Menu";
    document.body.classList.remove("menu-open", "no-scroll");
  };

  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
    label.textContent = open ? "Close" : "Menu";
    document.body.classList.toggle("menu-open", open);
    document.body.classList.toggle("no-scroll", open);
  });

  $$("a", nav).forEach((a) => a.addEventListener("click", close));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.classList.contains("open")) close(); });
  window.addEventListener("resize", () => { if (innerWidth > 980 && nav.classList.contains("open")) close(); });
}

function setupNavPill() {
  const nav = $(".nav");
  const pill = $(".nav-pill", nav);
  const links = $$("a", nav);

  const moveTo = (link) => {
    if (!link || innerWidth <= 980) { pill.style.setProperty("--o", "0"); return; }
    pill.style.setProperty("--x", `${link.offsetLeft}px`);
    pill.style.setProperty("--w", `${link.offsetWidth}px`);
    pill.style.setProperty("--o", "1");
  };
  const toActive = () => moveTo($("a.active", nav));

  links.forEach((link) => {
    link.addEventListener("mouseenter", () => moveTo(link));
    link.addEventListener("focus", () => moveTo(link));
  });
  nav.addEventListener("mouseleave", toActive);
  nav.addEventListener("focusout", toActive);
  document.addEventListener("activesection", toActive);
  window.addEventListener("resize", toActive);
  if (document.fonts) document.fonts.ready.then(toActive);
}

function setupScrollEffects() {
  const header = $(".site-header");
  const root = document.documentElement;
  const toTop = $(".to-top");
  let lastY = scrollY;
  let ticking = false;

  const update = () => {
    const y = scrollY;
    const max = root.scrollHeight - innerHeight;
    root.style.setProperty("--progress", (max > 0 ? clamp(y / max, 0, 1) : 0).toFixed(4));
    header.classList.toggle("scrolled", y > 30);
    if (!document.body.classList.contains("menu-open")) {
      if (y > 600 && y > lastY + 6) header.classList.add("hidden");
      else if (y < lastY - 6 || y <= 600) header.classList.remove("hidden");
    }
    toTop.classList.toggle("show", y > innerHeight);
    lastY = y;
    ticking = false;
  };

  addEventListener("scroll", () => {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  update();
}

function setupActiveNavigation() {
  const links = $$(".nav a[href^='#']");
  const sections = links.map((l) => document.querySelector(l.getAttribute("href"))).filter(Boolean);
  let current = null;
  let raf = null;

  const update = () => {
    raf = null;
    const mid = scrollY + innerHeight * 0.4;
    let active = null;
    sections.forEach((s) => {
      const top = s.getBoundingClientRect().top + scrollY;
      if (top <= mid) active = s;
    });
    const id = active ? active.id : null;
    if (id === current) return;
    current = id;
    links.forEach((l) => l.classList.toggle("active", id !== null && l.getAttribute("href") === `#${id}`));
    document.dispatchEvent(new CustomEvent("activesection"));
  };

  addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(update); }, { passive: true });
  update();
}

/* ==========================================================================
   Hero — split name with variable-font proximity, rotator, Fidel field
   ========================================================================== */
function setupSplitName() {
  const hero = $(".hero");
  const targets = $$(".hero-name [data-split]");
  let index = 0;
  const chars = [];

  targets.forEach((target) => {
    const text = target.textContent;
    target.textContent = "";
    [...text].forEach((letter) => {
      const span = document.createElement("span");
      span.className = "ch";
      span.setAttribute("aria-hidden", "true");
      span.style.setProperty("--cd", `${180 + index * 45}ms`);
      span.textContent = letter;
      target.appendChild(span);
      chars.push(span);
      index++;
    });
  });

  if (REDUCED || !FINE_POINTER) return;

  let raf = null;
  let pointer = null;

  const apply = () => {
    raf = null;
    chars.forEach((ch) => {
      if (!pointer) {
        ch.style.removeProperty("--wg");
        ch.style.removeProperty("--wd");
        return;
      }
      const r = ch.getBoundingClientRect();
      const d = Math.hypot(pointer.x - (r.left + r.width / 2), pointer.y - (r.top + r.height / 2));
      const f = clamp(1 - d / 420, 0, 1);
      const eased = f * f * (3 - 2 * f);
      ch.style.setProperty("--wg", Math.round(260 + 540 * eased));
      ch.style.setProperty("--wd", Math.round(78 + 22 * eased));
    });
  };

  hero.addEventListener("pointermove", (e) => {
    pointer = { x: e.clientX, y: e.clientY };
    if (!raf) raf = requestAnimationFrame(apply);
  });
  hero.addEventListener("pointerleave", () => {
    pointer = null;
    if (!raf) raf = requestAnimationFrame(apply);
  });
}

function setupRotator() {
  const words = $$(".rotator-word");
  if (words.length < 2 || REDUCED) return;
  let i = 0;
  setInterval(() => {
    if (document.hidden) return;
    const current = words[i];
    i = (i + 1) % words.length;
    const next = words[i];
    current.classList.remove("is-active");
    current.classList.add("is-leaving");
    next.classList.remove("is-leaving");
    next.classList.add("is-active");
    setTimeout(() => current.classList.remove("is-leaving"), 750);
  }, 2600);
}

function setupFidelField() {
  const canvas = $(".fidel-field");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const hero = canvas.parentElement;
  const GLYPHS = [..."ሀሁሂሃሄህሆለሉሊላሌልሎሐሑሒሓሔሕሖመሙሚማሜምሞሠሡሢሣሤሥሦረሩሪራሬርሮሰሱሲሳሴስሶሸሹሺሻሼሽሾቀቁቂቃቄቅቆበቡቢባቤብቦተቱቲታቴትቶቸቹቺቻቼችቾነኑኒናኔንኖአኡኢኣኤእኦከኩኪካኬክኮወዉዊዋዌውዎዐዑዒዓዔዕዖዘዙዚዛዜዝዞየዩዪያዬይዮደዱዲዳዴድዶጀጁጂጃጄጅጆገጉጊጋጌግጎጠጡጢጣጤጥጦፀፁፂፃፄፅፆፈፉፊፋፌፍፎፐፑፒፓፔፕፖ"];

  const base = document.createElement("canvas");
  const bctx = base.getContext("2d");
  let w = 0, h = 0, dpr = 1, cell = 26, cols = 0, rows = 0;
  let chars, energy;
  let colors = {};
  let pointer = { x: -1e4, y: -1e4, on: false };
  let running = false, visible = true;

  const readColors = () => {
    const s = getComputedStyle(document.documentElement);
    colors.base = s.getPropertyValue("--faint").trim();
    colors.hot = s.getPropertyValue("--accent").trim();
  };

  const font = () => `${Math.round(cell * 0.56)}px "Noto Sans Ethiopic", "Nyala", sans-serif`;

  const drawBase = () => {
    bctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    bctx.clearRect(0, 0, w, h);
    bctx.font = font();
    bctx.textAlign = "center";
    bctx.textBaseline = "middle";
    bctx.fillStyle = colors.base;
    bctx.globalAlpha = 0.42;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        bctx.fillText(GLYPHS[chars[r * cols + c]], c * cell + cell / 2, r * cell + cell / 2);
      }
    }
    bctx.globalAlpha = 1;
  };

  const resize = () => {
    dpr = Math.min(devicePixelRatio || 1, 2);
    w = hero.clientWidth;
    h = hero.clientHeight;
    cell = w < 700 ? 30 : 26;
    cols = Math.ceil(w / cell);
    rows = Math.ceil(h / cell);
    [canvas, base].forEach((c) => { c.width = w * dpr; c.height = h * dpr; });
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    chars = new Uint16Array(cols * rows).map(() => Math.floor(Math.random() * GLYPHS.length));
    energy = new Float32Array(cols * rows);
    drawBase();
    frame();
  };

  const frame = () => {
    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(base, 0, 0, w, h);
    if (!energy) return;

    if (pointer.on) {
      const R = 150;
      const c0 = Math.max(0, Math.floor((pointer.x - R) / cell));
      const c1 = Math.min(cols - 1, Math.floor((pointer.x + R) / cell));
      const r0 = Math.max(0, Math.floor((pointer.y - R) / cell));
      const r1 = Math.min(rows - 1, Math.floor((pointer.y + R) / cell));
      for (let r = r0; r <= r1; r++) {
        for (let c = c0; c <= c1; c++) {
          const d = Math.hypot(c * cell + cell / 2 - pointer.x, r * cell + cell / 2 - pointer.y);
          if (d < R) {
            const i = r * cols + c;
            energy[i] = Math.max(energy[i], 1 - d / R);
          }
        }
      }
    }

    if (!REDUCED && Math.random() < 0.18) {
      energy[Math.floor(Math.random() * energy.length)] = 0.55 + Math.random() * 0.45;
    }

    ctx.font = font();
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = colors.hot;
    for (let i = 0; i < energy.length; i++) {
      const e = energy[i];
      if (e < 0.03) continue;
      const c = i % cols;
      const r = (i / cols) | 0;
      const x = c * cell;
      const y = r * cell;
      if (Math.random() < e * 0.12) chars[i] = Math.floor(Math.random() * GLYPHS.length);
      ctx.clearRect(x, y, cell, cell);
      ctx.globalAlpha = Math.min(1, e * 1.1);
      ctx.fillText(GLYPHS[chars[i]], x + cell / 2, y + cell / 2);
      energy[i] = e * 0.93;
    }
    ctx.globalAlpha = 1;
  };

  const loop = () => {
    if (!running) return;
    frame();
    requestAnimationFrame(loop);
  };
  const start = () => {
    if (running || REDUCED || !visible || document.hidden) return;
    running = true;
    requestAnimationFrame(loop);
  };
  const stop = () => { running = false; };

  readColors();
  resize();
  if (document.fonts) document.fonts.load(font()).then(() => { drawBase(); frame(); }).catch(() => {});

  hero.addEventListener("pointermove", (e) => {
    const rect = canvas.getBoundingClientRect();
    pointer = { x: e.clientX - rect.left, y: e.clientY - rect.top, on: true };
  });
  hero.addEventListener("pointerleave", () => { pointer.on = false; });

  let t;
  addEventListener("resize", () => { clearTimeout(t); t = setTimeout(resize, 200); });
  document.addEventListener("themechange", () => { readColors(); drawBase(); frame(); });
  document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    visible ? start() : stop();
  }).observe(hero);
  start();
}

/* ==========================================================================
   Reveal, manifesto, marquee, tiles
   ========================================================================== */
function setupReveal() {
  const els = $$(".reveal");
  if (REDUCED || !("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("visible"));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("visible");
      io.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px" });
  els.forEach((el) => io.observe(el));
}

function setupManifesto() {
  const el = $("[data-scrub]");
  if (!el) return;

  const words = [];
  const wrap = (node) => {
    [...node.childNodes].forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        const frag = document.createDocumentFragment();
        child.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(" ")); return; }
          const span = document.createElement("span");
          span.className = "w";
          span.textContent = part;
          frag.appendChild(span);
          words.push(span);
        });
        child.replaceWith(frag);
      } else if (child.nodeType === Node.ELEMENT_NODE) {
        wrap(child);
      }
    });
  };
  wrap(el);
  const highlights = $$(".hl", el);

  if (REDUCED) {
    words.forEach((w) => w.classList.add("on"));
    highlights.forEach((h) => h.classList.add("on"));
    return;
  }

  let raf = null;
  const update = () => {
    raf = null;
    const rect = el.getBoundingClientRect();
    const p = clamp((innerHeight * 0.85 - rect.top) / (rect.height + innerHeight * 0.3), 0, 1);
    const n = Math.round(p * words.length);
    words.forEach((w, i) => w.classList.toggle("on", i < n));
    highlights.forEach((h) => h.classList.toggle("on", $$(".w", h).every((w) => w.classList.contains("on"))));
  };
  addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(update); }, { passive: true });
  update();
}

function setupMarquee() {
  const tracks = $$("[data-marquee]");
  if (!tracks.length || REDUCED) return;

  const state = tracks.map((track) => ({ track, x: 0, dir: track.hasAttribute("data-reverse") ? 1 : -1 }));
  let lastY = scrollY;
  let velocity = 0;
  let visible = false;
  let scrollDir = 1;

  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }).observe($(".bands"));

  const loop = () => {
    const y = scrollY;
    const dy = y - lastY;
    lastY = y;
    if (dy !== 0) scrollDir = dy > 0 ? 1 : -1;
    velocity += (Math.abs(dy) - velocity) * 0.1;

    if (visible) {
      state.forEach((s) => {
        const half = s.track.scrollWidth / 2;
        s.x += s.dir * scrollDir * (0.6 + velocity * 0.35);
        if (s.x <= -half) s.x += half;
        if (s.x > 0) s.x -= half;
        s.track.style.transform = `translate3d(${s.x}px, 0, 0)`;
      });
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}

function setupTiles() {
  if (!FINE_POINTER) return;
  $$(".tile").forEach((tile) => {
    tile.addEventListener("pointermove", (e) => {
      const r = tile.getBoundingClientRect();
      tile.style.setProperty("--mx", `${e.clientX - r.left}px`);
      tile.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  });
}

/* ==========================================================================
   Clocks (Gregorian EAT, Ethiopian clock, Ethiopian calendar)
   ========================================================================== */
function setupClocks() {
  const update = () => {
    const t = addisNow();
    $$("[data-clock='gc']").forEach((el) => { el.textContent = t.gc; });
    $$("[data-clock='et']").forEach((el) => { el.textContent = t.et; });
    $$("[data-clock='ec-date']").forEach((el) => { el.textContent = t.ecDate; });
    $$("[data-clock='ec-date-am']").forEach((el) => { el.textContent = t.ecDateAm; });
    $$("[data-clock='ec-year']").forEach((el) => { el.textContent = t.ec.year; });
  };
  update();
  setInterval(update, 10000);
}

/* ==========================================================================
   Live GitHub tile
   ========================================================================== */
function setupGitHub() {
  const tile = $(".tile-github");
  if (!tile) return;
  const reposEl = $("[data-gh='repos']", tile);
  const followersEl = $("[data-gh='followers']", tile);
  const list = $("[data-gh='list']", tile);

  const countUp = (el, value) => {
    if (REDUCED) { el.textContent = value; return; }
    const start = performance.now();
    const step = (now) => {
      const p = clamp((now - start) / 1200, 0, 1);
      el.textContent = Math.round(value * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const ago = (iso) => {
    const diff = (new Date(iso) - Date.now()) / 1000;
    const units = [["year", 31536000], ["month", 2592000], ["week", 604800], ["day", 86400], ["hour", 3600], ["minute", 60]];
    const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto", style: "short" });
    for (const [unit, sec] of units) {
      if (Math.abs(diff) >= sec) return rtf.format(Math.round(diff / sec), unit);
    }
    return "just now";
  };

  const render = (data) => {
    countUp(reposEl, data.user.public_repos);
    countUp(followersEl, data.user.followers);
    list.innerHTML = "";
    data.repos.slice(0, 3).forEach((repo) => {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = repo.html_url;
      a.target = "_blank";
      a.rel = "noreferrer";
      a.textContent = repo.name;
      const span = document.createElement("span");
      span.textContent = ago(repo.pushed_at);
      li.append(a, span);
      list.appendChild(li);
    });
  };

  const fail = () => {
    reposEl.textContent = "—";
    followersEl.textContent = "—";
    list.innerHTML = '<li class="gh-empty">GitHub is resting. Visit the profile instead.</li>';
  };

  const load = async () => {
    try {
      const cached = JSON.parse(sessionStorage.getItem("gh-cache") || "null");
      if (cached && Date.now() - cached.t < 10 * 60 * 1000) { render(cached); return; }
    } catch (e) { /* ignore */ }
    try {
      const [u, r] = await Promise.all([
        fetch("https://api.github.com/users/DagmTesfu"),
        fetch("https://api.github.com/users/DagmTesfu/repos?sort=pushed&per_page=5")
      ]);
      if (!u.ok || !r.ok) throw new Error("GitHub API");
      const data = { user: await u.json(), repos: await r.json(), t: Date.now() };
      try { sessionStorage.setItem("gh-cache", JSON.stringify({ user: { public_repos: data.user.public_repos, followers: data.user.followers }, repos: data.repos.slice(0, 3).map((x) => ({ name: x.name, html_url: x.html_url, pushed_at: x.pushed_at })), t: data.t })); } catch (e) { /* ignore */ }
      render(data);
    } catch (e) {
      fail();
    }
  };

  const io = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    io.disconnect();
    load();
  }, { rootMargin: "300px" });
  io.observe(tile);
}

/* ==========================================================================
   Projects — stacked cards
   ========================================================================== */
function deviceMarkup(p, { gallery = false } = {}) {
  const imgs = (cls = "") => p.shots.map((s, i) =>
    `<img src="${s.src}" alt="${esc(s.alt)}" class="${i === 0 ? "on" : ""} ${cls}" loading="${i === 0 && !gallery ? "eager" : "lazy"}" decoding="async">`
  ).join("");

  if (p.frame === "browser") {
    return `<div class="stage-device"><div class="browser"><div class="browser-bar"><i></i><i></i><i></i><span>chrome-extension://unsub</span></div><div class="browser-body">${imgs()}</div></div></div>`;
  }
  if (p.frame === "wide") {
    const s = p.shots[0];
    return `<div class="stage-device"><div class="wide-frame"><img src="${s.src}" alt="${esc(s.alt)}" width="${s.w}" height="${s.h}" loading="lazy" decoding="async"></div></div>`;
  }
  return `<div class="stage-device"><div class="phone ${p.frame === "phone-light" ? "phone-light" : ""}"><div class="screen">${imgs()}</div></div></div>`;
}

function linkMarkup(link) {
  if (link.pending) return `<span class="plink plink-pending" title="Currently submitted and under review for Microsoft Edge Add-ons">${esc(link.label)}</span>`;
  return `<a class="plink ${link.primary ? "plink-primary" : ""}" href="${link.href}" target="_blank" rel="noreferrer">${esc(link.label)} <i aria-hidden="true">${link.icon}</i></a>`;
}

function renderProjects() {
  const stack = $("#project-stack");
  if (!stack) return;
  const total = pad(PROJECTS.length);

  stack.innerHTML = PROJECTS.map((p, i) => {
    const num = pad(i + 1);
    const external = p.links.filter((l) => !l.pending).slice(0, 2).map((l) => linkMarkup({ ...l, primary: false })).join("");
    const dots = p.shots.length > 1 ? `<div class="stage-dots" aria-hidden="true">${p.shots.map((_, k) => `<i class="${k === 0 ? "on" : ""}"></i>`).join("")}</div>` : "";
    const caption = p.frame !== "wide" ? `<span class="stage-caption" aria-hidden="true"><b>01</b> ${esc(p.shots[0].cap)}</span>` : "";

    return `
      <article class="pcard" id="project-${p.slug}" data-slug="${p.slug}" data-cursor="Open case" style="--i:${i}; --p:${p.color}; --card:${p.card}">
        <div class="pcard-info">
          <div class="pcard-top">
            <span><b>${num}</b> / ${total} — ${esc(p.type)}</span>
            <span class="pcard-status">${p.building ? "<i></i>" : ""}${esc(p.status)}</span>
          </div>
          <h3 class="pcard-title ${p.title.length > 20 ? "is-long" : ""}">${p.logo ? `<img src="${p.logo}" alt="" width="36" height="36">` : ""}${esc(p.title)}</h3>
          <p class="pcard-summary">${esc(p.short)}</p>
          <div class="pcard-tags">${p.stack.slice(0, 5).map((t) => `<span>${esc(t)}</span>`).join("")}</div>
          <div class="pcard-metrics">${p.metrics.map(([b, s]) => `<div class="metric"><b>${esc(b)}</b><span>${esc(s)}</span></div>`).join("")}</div>
          <div class="pcard-actions">
            <button class="plink plink-primary" type="button" data-open-case="${p.slug}">Open case study <i aria-hidden="true">↗</i></button>
            ${external}
          </div>
        </div>
        <div class="pcard-stage stage-${p.frame}">
          <span class="stage-num" aria-hidden="true">${num}</span>
          ${caption}
          ${deviceMarkup(p)}
          ${dots}
        </div>
      </article>`;
  }).join("");
}

function setupProjectCards() {
  const cards = $$(".pcard");
  if (!cards.length) return;
  const desktop = window.matchMedia("(min-width: 761px)");

  // Open case study from card click (ignoring inner links)
  cards.forEach((card) => {
    card.addEventListener("click", (e) => {
      const opener = e.target.closest("[data-open-case]");
      if (opener) { openCase(opener.dataset.openCase, { trigger: opener }); return; }
      if (e.target.closest("a, button, .plink")) return;
      if (!desktop.matches) return;
      openCase(card.dataset.slug, { trigger: $("[data-open-case]", card) });
    });

    // 3D tilt + glare
    if (FINE_POINTER && !REDUCED) {
      const device = $(".stage-device", card);
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        device.style.setProperty("--ry", `${(px - 0.5) * 22}deg`);
        device.style.setProperty("--rx", `${(0.5 - py) * 12}deg`);
        device.style.setProperty("--glare", `${(px - 0.5) * 160}%`);
      });
      card.addEventListener("pointerleave", () => {
        device.style.removeProperty("--ry");
        device.style.removeProperty("--rx");
        device.style.removeProperty("--glare");
      });
    }

    // Auto-cycling screenshots while visible
    const imgs = $$(".screen img, .browser-body img", card);
    if (imgs.length > 1 && !REDUCED) {
      const dots = $$(".stage-dots i", card);
      const caption = $(".stage-caption", card);
      const p = PROJECTS.find((x) => x.slug === card.dataset.slug);
      let idx = 0;
      let inView = false;
      new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; }, { threshold: 0.35 }).observe(card);
      setInterval(() => {
        if (!inView || document.hidden) return;
        imgs[idx].classList.remove("on");
        dots[idx] && dots[idx].classList.remove("on");
        idx = (idx + 1) % imgs.length;
        imgs[idx].classList.add("on");
        dots[idx] && dots[idx].classList.add("on");
        if (caption) caption.innerHTML = `<b>${pad(idx + 1)}</b> ${esc(p.shots[idx].cap)}`;
      }, 2800);
    }
  });

  // Stacking: scale + dim cards as the next one slides over
  let raf = null;
  const update = () => {
    raf = null;
    cards.forEach((card, i) => {
      const next = cards[i + 1];
      if (!next || !desktop.matches || REDUCED) {
        card.style.transform = "";
        card.style.setProperty("--dim", 0);
        return;
      }
      const stickyTop = parseFloat(getComputedStyle(card).top) || 0;
      const h = card.offsetHeight;
      const nextTop = next.getBoundingClientRect().top;
      const p = clamp((stickyTop + h - nextTop) / h, 0, 1);
      card.style.transform = `scale(${1 - p * 0.07})`;
      card.style.setProperty("--dim", (p * 0.55).toFixed(3));
    });
  };
  addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(update); }, { passive: true });
  addEventListener("resize", update);
  update();
}

/* ==========================================================================
   Case study overlay with hash routing (#/work/<slug>)
   ========================================================================== */
let caseState = { open: false, slug: null, pushed: false, trigger: null };

function caseMarkup(p) {
  const i = PROJECTS.indexOf(p);
  const next = PROJECTS[(i + 1) % PROJECTS.length];
  const links = p.links.map(linkMarkup).join("");
  const gallery = p.shots.map((s, k) => {
    let frame;
    if (p.frame === "browser") frame = `<div class="browser"><div class="browser-bar"><i></i><i></i><i></i><span>chrome-extension://unsub</span></div><div class="browser-body"><img src="${s.src}" alt="${esc(s.alt)}" loading="lazy" decoding="async"></div></div>`;
    else if (p.frame === "wide") frame = `<div class="wide-frame"><img src="${s.src}" alt="${esc(s.alt)}" loading="lazy" decoding="async"></div>`;
    else frame = `<div class="phone ${p.frame === "phone-light" ? "phone-light" : ""}"><div class="screen"><img src="${s.src}" alt="${esc(s.alt)}" loading="lazy" decoding="async"></div></div>`;
    return `<figure class="case-shot">${frame}<figcaption><b>${pad(k + 1)} / ${esc(s.cap)}</b><span>${esc(s.sub)}</span></figcaption></figure>`;
  }).join("");

  return `
    <header class="case-hero shell">
      <p class="case-type"><span>${pad(i + 1)} / ${pad(PROJECTS.length)}</span><span aria-hidden="true">·</span><span>${esc(p.type)}</span></p>
      <h2 class="case-title ${p.title.length > 20 ? "is-long" : ""}" id="case-title" tabindex="-1">${esc(p.title)}</h2>
      <p class="case-summary">${esc(p.summary)}</p>
      <dl class="case-meta">
        <div><dt>Type</dt><dd>${esc(p.kind)}</dd></div>
        <div><dt>Status</dt><dd>${esc(p.status)}</dd></div>
        <div><dt>Core stack</dt><dd>${esc(p.stack.slice(0, 3).join(" · "))}</dd></div>
        <div><dt>Focus</dt><dd>${esc(p.focus)}</dd></div>
      </dl>
      ${links ? `<div class="case-links">${links}</div>` : ""}
    </header>
    <section aria-label="Screenshots">
      <div class="case-gallery">${gallery}</div>
      ${p.shots.length > 1 ? '<p class="case-hint">Drag or scroll sideways →</p>' : ""}
    </section>
    <div class="shell">
      <section class="case-section">
        <h3><b lang="am">፩</b>Engineering highlights</h3>
        <ol class="case-highlights">${p.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}</ol>
      </section>
      <section class="case-section">
        <h3><b lang="am">፪</b>How it flows</h3>
        <div>
          <ol class="flow">${p.flow.map((f, k) => `<li><span class="flow-node"><small>${pad(k + 1)}</small>${esc(f)}</span></li>`).join("")}</ol>
          <p class="case-note">${esc(p.note)}</p>
          ${p.extra ? `<p class="case-note">${esc(p.extra)}</p>` : ""}
        </div>
      </section>
      <section class="case-section">
        <h3><b lang="am">፫</b>Built with</h3>
        <div class="case-stack">${p.stack.map((s) => `<span>${esc(s)}</span>`).join("")}</div>
      </section>
      <button class="case-next" type="button" data-next="${next.slug}" style="--next:${next.color}" data-cursor="Next">
        <small>Next project — ${pad(PROJECTS.indexOf(next) + 1)}</small>
        <strong>${esc(next.shortTitle || next.title)} <i aria-hidden="true">→</i></strong>
      </button>
    </div>`;
}

function openCase(slug, { trigger = null, push = true, replace = false } = {}) {
  const p = PROJECTS.find((x) => x.slug === slug);
  const el = $("#case");
  if (!p || !el) return;

  const content = $("#case-content");
  const scroller = $("#case-scroll");
  el.style.setProperty("--p", p.color);
  el.style.setProperty("--card", p.card);
  $("#case-count").textContent = `Case study ${pad(PROJECTS.indexOf(p) + 1)} / ${pad(PROJECTS.length)}`;

  const wasOpen = caseState.open;
  if (wasOpen) {
    el.classList.remove("open");
    requestAnimationFrame(() => {
      content.innerHTML = caseMarkup(p);
      scroller.scrollTop = 0;
      setupGalleryDrag();
      requestAnimationFrame(() => el.classList.add("open"));
    });
  } else {
    content.innerHTML = caseMarkup(p);
    scroller.scrollTop = 0;
    setupGalleryDrag();
    el.hidden = false;
    void el.offsetWidth;
    el.classList.add("open");
    ["main", ".site-header", ".footer"].forEach((s) => { const n = $(s); if (n) n.inert = true; });
    document.body.classList.add("no-scroll");
    caseState.trigger = trigger || document.activeElement;
  }

  const url = `#/work/${slug}`;
  if (replace || (wasOpen && caseState.pushed)) history.replaceState({ case: slug }, "", url);
  else if (push && location.hash !== url) { history.pushState({ case: slug }, "", url); caseState.pushed = true; }

  caseState.open = true;
  caseState.slug = slug;
  setTimeout(() => { const t = $("#case-title"); if (t) t.focus({ preventScroll: true }); }, wasOpen ? 100 : 500);
}

function closeCase({ fromHistory = false } = {}) {
  const el = $("#case");
  if (!caseState.open) return;
  caseState.open = false;
  el.classList.remove("open");
  ["main", ".site-header", ".footer"].forEach((s) => { const n = $(s); if (n) n.inert = false; });
  document.body.classList.remove("no-scroll");

  setTimeout(() => { if (!caseState.open) el.hidden = true; }, REDUCED ? 0 : 900);

  if (!fromHistory) {
    if (caseState.pushed) history.back();
    else history.replaceState(null, "", location.pathname + location.search);
  }
  caseState.pushed = false;

  const trigger = caseState.trigger;
  if (trigger && document.contains(trigger)) trigger.focus({ preventScroll: true });
}

function setupGalleryDrag() {
  const g = $(".case-gallery");
  if (!g) return;
  let down = false, startX = 0, startScroll = 0, moved = false;
  g.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse") return;
    down = true; moved = false;
    startX = e.clientX;
    startScroll = g.scrollLeft;
  });
  addEventListener("pointermove", (e) => {
    if (!down) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 5) { moved = true; g.classList.add("dragging"); }
    g.scrollLeft = startScroll - dx;
  });
  addEventListener("pointerup", () => {
    if (!down) return;
    down = false;
    g.classList.remove("dragging");
  });
  g.addEventListener("click", (e) => { if (moved) e.preventDefault(); }, true);
}

function setupCaseStudy() {
  const el = $("#case");
  if (!el) return;

  el.addEventListener("click", (e) => {
    if (e.target.closest("[data-case-close]")) { closeCase(); return; }
    const next = e.target.closest("[data-next]");
    if (next) openCase(next.dataset.next, { replace: true });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && caseState.open && !$("#palette").open) closeCase();
  });

  const route = () => {
    const m = location.hash.match(/^#\/work\/([\w-]+)/);
    if (m) {
      if (!caseState.open || caseState.slug !== m[1]) openCase(m[1], { push: false });
    } else if (caseState.open) {
      closeCase({ fromHistory: true });
    }
  };
  addEventListener("popstate", route);
  addEventListener("hashchange", route);
  if (location.hash.startsWith("#/work/")) route();
}

/* ==========================================================================
   Process — vertical scroll drives horizontal track
   ========================================================================== */
function setupProcess() {
  const section = $(".process");
  if (!section) return;
  const track = $(".process-track", section);
  const steps = $$(".pstep:not(.pstep-intro)", section);
  const bar = $(".process-bar", section);
  const count = $(".process-count b", section);
  const mobile = window.matchMedia("(max-width: 760px)");
  let distance = 0;

  const measure = () => {
    if (mobile.matches) {
      section.style.height = "";
      track.style.removeProperty("--tx");
      steps.forEach((s) => s.classList.add("seen"));
      return;
    }
    distance = Math.max(0, track.scrollWidth - innerWidth);
    section.style.height = `${distance + innerHeight}px`;
    update();
  };

  let raf = null;
  const update = () => {
    raf = null;
    if (mobile.matches) return;
    const rect = section.getBoundingClientRect();
    const total = section.offsetHeight - innerHeight;
    const p = total > 0 ? clamp(-rect.top / total, 0, 1) : 0;
    track.style.setProperty("--tx", `${(-distance * p).toFixed(1)}px`);
    bar.style.setProperty("--pp", p.toFixed(4));

    let active = -1;
    steps.forEach((s, i) => {
      const r = s.getBoundingClientRect();
      if (r.left < innerWidth * 0.62) active = i;
    });
    steps.forEach((s, i) => {
      s.classList.toggle("active", i === active);
      if (i <= active) s.classList.add("seen");
    });
    count.textContent = pad(active + 1);
  };

  addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(update); }, { passive: true });
  addEventListener("resize", measure);
  mobile.addEventListener("change", measure);
  if (document.fonts) document.fonts.ready.then(measure);
  measure();
}

/* ==========================================================================
   Toolkit keyboard
   ========================================================================== */
function renderKeyboard() {
  const keys = $("#kb-keys");
  const legend = $("#kb-legend");
  if (!keys || !legend) return;

  const deco = (label, cls = "") => `<li class="key key-deco ${cls}" aria-hidden="true"><span class="key-cap">${label}</span></li>`;
  let html = deco("esc", "key-deco-accent");
  SKILLS.forEach(([cat, items]) => {
    const meta = SKILL_CATS[cat];
    items.forEach((name) => {
      html += `<li class="key" data-cat="${cat}" data-key="${esc(name.toLowerCase())}" style="--c:${meta.c}; --g:${Math.max(1, name.length / 8).toFixed(2)}">
        <span class="key-cap"><span class="key-cat">${meta.label}</span><span class="key-label">${esc(name)}</span></span>
      </li>`;
    });
  });
  html += deco("⌘ cmd") + `<li class="key key-deco key-space" aria-hidden="true"><span class="key-cap">always learning</span></li>` + deco("ship ↵", "key-deco-accent");
  keys.innerHTML = html;

  const total = SKILLS.reduce((n, [, items]) => n + items.length, 0);
  legend.innerHTML = `<button type="button" aria-pressed="true" data-filter="all"><i style="--c: var(--text)"></i>All <small>${total}</small></button>` +
    SKILLS.map(([cat, items]) => `<button type="button" aria-pressed="false" data-filter="${cat}" style="--c:${SKILL_CATS[cat].c}"><i></i>${SKILL_CATS[cat].label} <small>${items.length}</small></button>`).join("");
}

function setupKeyboard() {
  const section = $("#toolkit");
  const legend = $("#kb-legend");
  if (!section || !legend) return;
  const keys = $$(".key[data-cat]", section);
  const leds = $$(".kb-leds i", section);

  legend.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-filter]");
    if (!btn) return;
    const f = btn.dataset.filter;
    $$("button", legend).forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
    keys.forEach((k) => k.classList.toggle("dim", f !== "all" && k.dataset.cat !== f));
    keys.filter((k) => f === "all" || k.dataset.cat === f).forEach((k, i) => setTimeout(() => press(k), i * 40));
  });

  const press = (key) => {
    key.classList.add("pressed");
    setTimeout(() => key.classList.remove("pressed"), 260);
  };

  let inView = false;
  new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; }, { threshold: 0.3 }).observe(section);

  document.addEventListener("keydown", (e) => {
    if (!inView || e.metaKey || e.ctrlKey || e.altKey) return;
    if (/INPUT|TEXTAREA/.test(document.activeElement.tagName)) return;
    const k = e.key.toLowerCase();
    if (k.length !== 1 || !/[a-z0-9]/.test(k)) return;
    const matches = keys.filter((key) => key.dataset.key.startsWith(k));
    matches.forEach(press);
    if (leds[1]) { leds[1].classList.add("flash"); setTimeout(() => leds[1].classList.remove("flash"), 150); }
  });
}

/* ==========================================================================
   Terminal
   ========================================================================== */
function setupTerminal() {
  const body = $("#term-body");
  const form = $("#term-form");
  const input = $("#term-in");
  if (!body || !form) return;

  const history = [];
  let hIndex = 0;

  const print = (html, cls = "") => {
    const p = document.createElement("p");
    if (cls) p.className = cls;
    p.innerHTML = html;
    body.appendChild(p);
    body.scrollTop = body.scrollHeight;
  };
  const echo = (cmd) => print(`<span class="t-cmd"><b>dagmawi@addis</b>:<i>~</i>$ </span>${esc(cmd)}`);

  const commands = {
    help: () => print(
`<span class="t-bold">Available commands</span>
  <span class="t-lime">whoami</span>        who is this guy
  <span class="t-lime">about</span>         the longer version
  <span class="t-lime">projects</span>      list selected work  <span class="t-dim">(alias: ls)</span>
  <span class="t-lime">open</span> <span class="t-iris">&lt;name&gt;</span>   open a case study, e.g. <span class="t-dim">open tabsplit</span>
  <span class="t-lime">skills</span>        the toolkit
  <span class="t-lime">contact</span>       ways to reach me
  <span class="t-lime">email</span>         copy my email address
  <span class="t-lime">resume</span>        download my CV
  <span class="t-lime">date</span>          time in Addis — both calendars
  <span class="t-lime">theme</span>         toggle light / dark
  <span class="t-lime">clear</span>         clean the screen
  <span class="t-dim">…and a few hidden ones. Try being polite in Amharic.</span>`),

    whoami: () => print(
`<span class="t-bold">Dagmawi Tesfu</span> <span class="t-dim">(ዳግማዊ ተስፉ)</span>
Software Engineer · Addis Ababa, Ethiopia
CS student building full-stack products & AI-powered developer tools.
<span class="t-teal">status:</span> open to opportunities`),

    about: () => print(
`I am a Computer Science student and software engineer from Ethiopia. I specialize in building full-stack applications and AI-powered developer workflows that turn complex problems into reliable products.

My work spans end-to-end engineering: intuitive interfaces, resilient APIs, structured data models, deterministic AI integrations, testing, and production deployment.`),

    projects: () => {
      print(PROJECTS.map((p, i) =>
        `<span class="t-dim">${pad(i + 1)}</span>  <button type="button" class="t-link" data-open-case="${p.slug}">${esc(p.shortTitle || p.title)}</button>  <span class="t-dim">— ${esc(p.type)}</span>`
      ).join("\n") + `\n<span class="t-dim">Click a name, or type</span> <span class="t-lime">open &lt;name&gt;</span>`);
    },

    open: (args) => {
      const q = args.join(" ").toLowerCase().trim();
      if (!q) { print(`<span class="t-pink">usage:</span> open &lt;name&gt;  — try <span class="t-lime">open unsub</span>`); return; }
      const p = PROJECTS.find((x) => x.slug.includes(q.replace(/\s+/g, "-")) || x.title.toLowerCase().includes(q) || (x.shortTitle || "").toLowerCase().includes(q));
      if (!p) { print(`<span class="t-pink">open:</span> no project matching "${esc(q)}"`); return; }
      print(`<span class="t-teal">→</span> opening ${esc(p.title)}…`);
      setTimeout(() => openCase(p.slug, { trigger: input }), 350);
    },

    skills: () => print(SKILLS.map(([cat, items]) =>
      `<span class="t-lime">${SKILL_CATS[cat].label.padEnd(12)}</span>${esc(items.join(", "))}`
    ).join("\n")),

    contact: () => print(
`<span class="t-lime">email</span>     <a href="mailto:${EMAIL}">${EMAIL}</a>
<span class="t-lime">github</span>    <a href="${GITHUB}" target="_blank" rel="noreferrer">github.com/DagmTesfu</a>
<span class="t-lime">linkedin</span>  <a href="${LINKEDIN}" target="_blank" rel="noreferrer">linkedin.com/in/dagmawi-tesfu</a>`),

    email: async () => { await copyEmail(); print(`<span class="t-teal">✓</span> ${EMAIL} copied to clipboard`); },
    resume: () => { downloadResume(); print(`<span class="t-teal">↓</span> downloading Dagmawi_Tesfu_Resume.pdf`); },
    github: () => { window.open(GITHUB, "_blank", "noopener"); print("opening GitHub…"); },
    linkedin: () => { window.open(LINKEDIN, "_blank", "noopener"); print("opening LinkedIn…"); },

    date: () => {
      const t = addisNow();
      print(
`<span class="t-lime">Gregorian</span>   ${t.gcDate}  ${t.gc} EAT (UTC+3)
<span class="t-iris">Ethiopian</span>   ${t.ecDate}  <span class="t-dim">·</span> <span lang="am">${t.ecDateAm}</span>
<span class="t-teal">Local clock</span> ${t.et}  <span class="t-dim">(the Ethiopian day starts counting at sunrise)</span>`);
    },

    theme: (args) => {
      const want = args[0];
      const cur = document.documentElement.getAttribute("data-theme");
      if (want && want === cur) { print(`already in ${cur} mode`); return; }
      window.toggleTheme();
      print(`theme → ${document.documentElement.getAttribute("data-theme")}`);
    },

    clear: () => { body.innerHTML = ""; },
    echo: (args) => print(esc(args.join(" "))),
    history: () => print(history.map((h, i) => `<span class="t-dim">${String(i + 1).padStart(3)}</span>  ${esc(h)}`).join("\n") || "no history yet"),

    selam: () => print(`<span class="t-lime" lang="am">ሰላም!</span> Selam — "hello" and "peace" in Amharic. Welcome.`),
    coffee: () => print(`<span class="t-iris">☕ ቡና</span> Buna is ready. Ethiopia shares coffee three rounds at a time — abol, tona, baraka. Let's build something.`),
    exit: () => print("There is no exit. Only shipping."),

    sudo: (args) => {
      if (args.join(" ") === "hire-me" || args.join(" ") === "hire me") {
        print(`<span class="t-dim">[sudo] password for recruiter: ********</span>`);
        setTimeout(() => print(`<span class="t-lime">✓ access granted.</span> Preparing a warm introduction…`), 500);
        setTimeout(() => {
          print(`<span class="t-teal">→</span> taking you to the boarding pass. Message pre-filled.`);
          const msg = $("#message");
          if (msg && !msg.value) {
            msg.value = "Hi Dagmawi — I found you through your portfolio and I'd love to talk about a role.";
            msg.dispatchEvent(new Event("input"));
          }
          $("#contact").scrollIntoView({ behavior: REDUCED ? "auto" : "smooth" });
          setTimeout(() => $("#name").focus({ preventScroll: true }), 900);
        }, 1200);
        return;
      }
      print(`<span class="t-pink">nice try.</span> this incident will be reported to… nobody. try <span class="t-lime">sudo hire-me</span>`);
    }
  };
  commands.ls = commands.projects;
  commands.hello = commands.selam;
  commands.hi = commands.selam;
  commands["ሰላም"] = commands.selam;
  commands.cv = commands.resume;

  const run = (raw) => {
    const cmd = raw.trim();
    echo(cmd);
    if (!cmd) return;
    history.push(cmd);
    hIndex = history.length;
    const [name, ...args] = cmd.split(/\s+/);
    const fn = commands[name.toLowerCase()];
    if (fn) fn(args);
    else print(`<span class="t-pink">zsh: command not found:</span> ${esc(name)}. Type <span class="t-lime">help</span>.`);
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    run(input.value);
    input.value = "";
  });

  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (hIndex > 0) input.value = history[--hIndex];
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (hIndex < history.length - 1) input.value = history[++hIndex];
      else { hIndex = history.length; input.value = ""; }
    } else if (e.key === "Tab") {
      const v = input.value.trim().toLowerCase();
      if (!v) return;
      e.preventDefault();
      const match = Object.keys(commands).filter((c) => c.startsWith(v));
      if (match.length === 1) input.value = match[0] + " ";
      else if (match.length > 1) print(`<span class="t-dim">${match.join("  ")}</span>`);
    } else if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      body.innerHTML = "";
    }
  });

  body.addEventListener("click", (e) => {
    const opener = e.target.closest("[data-open-case]");
    if (opener) { openCase(opener.dataset.openCase, { trigger: input }); return; }
    if (!e.target.closest("a") && !window.getSelection().toString()) input.focus({ preventScroll: true });
  });

  $$(".term-chips [data-cmd]").forEach((chip) => {
    chip.addEventListener("click", () => {
      run(chip.dataset.cmd);
      input.focus({ preventScroll: true });
    });
  });

  // Boot sequence when first seen
  const boot = () => {
    print(`<span class="t-dim">Last login: ${addisNow().ecDate} on ttys019</span>`);
    print(`<span class="t-lime">dagmawi.sh</span> v2019.13 <span class="t-dim">— Ethiopian calendar edition</span>`);
    print(`Type <span class="t-lime">help</span> to see what I can do.\n`);
    if (REDUCED) { run("whoami"); return; }
    const demo = "whoami";
    let i = 0;
    const type = () => {
      input.value = demo.slice(0, ++i);
      if (i < demo.length) setTimeout(type, 90);
      else setTimeout(() => { run(demo); input.value = ""; }, 300);
    };
    setTimeout(type, 500);
  };

  const io = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    io.disconnect();
    boot();
  }, { threshold: 0.4 });
  io.observe($("#term"));
}

/* ==========================================================================
   Contact — boarding pass
   ========================================================================== */
function setupContact() {
  const form = $("#contact-form");
  if (!form) return;
  const submit = $(".ticket-submit", form);
  const label = $("span", submit);
  const status = $("#form-status");
  const message = $("#message");
  const counter = $("#char-count");
  const nameIn = $("#name");
  const emailIn = $("#email");
  const to = $("#ticket-to");
  const plane = $(".route-line", form);

  const progress = () => {
    const filled = [nameIn.value.trim(), emailIn.validity.valid && emailIn.value, message.value.trim()].filter(Boolean).length;
    plane.style.setProperty("--plane", `${6 + filled * 28}%`);
    const code = nameIn.value.replace(/[^a-z]/gi, "").slice(0, 3).toUpperCase();
    to.textContent = code.length >= 2 ? code : "YOU";
    counter.textContent = `${message.value.length} / ${message.getAttribute("maxlength")}`;
  };
  [nameIn, emailIn, message].forEach((el) => el.addEventListener("input", progress));

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    status.textContent = "";
    status.classList.remove("error");
    submit.disabled = true;
    label.textContent = "Boarding…";

    try {
      const res = await fetch(form.action, { method: form.method, body: new FormData(form), headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error("Form submission failed");
      plane.style.setProperty("--plane", "100%");
      form.classList.add("sent");
      status.textContent = "Message sent. Thank you for reaching out.";
      label.textContent = "Sent ✓";
      toast("✓ Message sent — talk soon");
      setTimeout(() => {
        form.reset();
        form.classList.remove("sent");
        label.textContent = "Send message";
        progress();
      }, 4500);
    } catch (err) {
      status.textContent = "The message could not be sent. Please use the email link instead.";
      status.classList.add("error");
      label.textContent = "Send message";
    } finally {
      submit.disabled = false;
    }
  });
}

function setupCopyEmail() {
  $$("[data-copy-email]").forEach((btn) => btn.addEventListener("click", () => copyEmail(btn)));
}

function setupMagnetic() {
  if (REDUCED || !FINE_POINTER) return;
  $$("[data-magnetic]").forEach((el) => {
    const s = el.classList.contains("ticket-submit") ? 0.06 : 0.28;
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * s}px, ${(e.clientY - r.top - r.height / 2) * s * 1.3}px)`;
    });
    el.addEventListener("pointerleave", () => { el.style.transform = ""; });
  });
}

/* ==========================================================================
   Cursor
   ========================================================================== */
function setupCursor() {
  if (!FINE_POINTER) return;
  const cursor = $(".cursor");
  const dot = $(".cursor-dot", cursor);
  const ring = $(".cursor-ring", cursor);
  const label = $(".cursor-label", cursor);
  let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y;
  let shown = false;

  addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    x = e.clientX;
    y = e.clientY;
    if (!shown) { rx = x; ry = y; shown = true; cursor.classList.remove("is-hidden"); }
    dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  });

  document.addEventListener("pointerover", (e) => {
    const t = e.target;
    const labelled = t.closest("[data-cursor]");
    const field = t.closest("input, textarea");
    const link = t.closest("a, button, label, [role='option'], .key, .tile");
    cursor.classList.toggle("is-label", !!labelled && !field && !(link && link !== labelled && labelled.contains(link)));
    cursor.classList.toggle("is-text", !!field);
    cursor.classList.toggle("is-link", !!link && !field);
    if (labelled) label.textContent = labelled.dataset.cursor;
  });

  document.addEventListener("pointerleave", () => cursor.classList.add("is-hidden"));
  document.addEventListener("pointerenter", () => cursor.classList.remove("is-hidden"));

  const loop = () => {
    rx += (x - rx) * 0.18;
    ry += (y - ry) * 0.18;
    ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
    requestAnimationFrame(loop);
  };
  cursor.classList.add("is-hidden");
  requestAnimationFrame(loop);
}

/* ==========================================================================
   Command palette (Ctrl/⌘ + K, or /)
   ========================================================================== */
function setupPalette() {
  const dialog = $("#palette");
  const input = $("#palette-input");
  const list = $("#palette-list");
  const trigger = $(".palette-trigger");
  if (!dialog || typeof dialog.showModal !== "function") { if (trigger) trigger.hidden = true; return; }

  const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
  $$("[data-mod-key]").forEach((k) => { k.textContent = isMac ? "⌘" : "Ctrl"; });

  const go = (sel) => () => {
    if (caseState.open) closeCase();
    setTimeout(() => $(sel).scrollIntoView({ behavior: REDUCED ? "auto" : "smooth" }), caseState.open ? 400 : 0);
  };
  const open = (url) => () => window.open(url, "_blank", "noopener");

  const commands = [
    { group: "Navigate", label: "Home", icon: "⌂", run: go("#top") },
    { group: "Navigate", label: "About", icon: GEEZ_NUM[1], run: go("#about") },
    { group: "Navigate", label: "Selected work", icon: GEEZ_NUM[2], run: go("#work") },
    { group: "Navigate", label: "How I work", icon: GEEZ_NUM[3], run: go("#process") },
    { group: "Navigate", label: "Toolkit", icon: GEEZ_NUM[4], run: go("#toolkit") },
    { group: "Navigate", label: "Shell", icon: GEEZ_NUM[5], run: go("#terminal") },
    { group: "Navigate", label: "Contact", icon: "፮", run: go("#contact") },
    ...PROJECTS.map((p, i) => ({ group: "Case studies", label: p.shortTitle || p.title, icon: pad(i + 1), hint: p.kind, run: () => openCase(p.slug) })),
    { group: "Actions", label: "Copy email address", icon: "⧉", hint: EMAIL, run: () => copyEmail() },
    { group: "Actions", label: "Toggle light / dark theme", icon: "◐", run: () => window.toggleTheme() },
    { group: "Actions", label: "Download resume", icon: "↓", hint: "PDF", run: downloadResume },
    { group: "Links", label: "GitHub", icon: "↗", hint: "DagmTesfu", run: open(GITHUB) },
    { group: "Links", label: "LinkedIn", icon: "↗", run: open(LINKEDIN) },
    { group: "Links", label: "Send an email", icon: "@", run: () => { location.href = `mailto:${EMAIL}`; } }
  ];

  let filtered = commands;
  let selected = 0;

  const render = () => {
    list.innerHTML = "";
    if (!filtered.length) {
      list.innerHTML = '<li class="palette-empty">No results. Try “tabsplit”, “email”, or “theme”.</li>';
      input.removeAttribute("aria-activedescendant");
      return;
    }
    let group = null;
    filtered.forEach((cmd, i) => {
      if (cmd.group !== group) {
        group = cmd.group;
        const h = document.createElement("li");
        h.className = "palette-group";
        h.setAttribute("role", "presentation");
        h.textContent = group;
        list.appendChild(h);
      }
      const li = document.createElement("li");
      li.className = "palette-item";
      li.id = `pal-${i}`;
      li.setAttribute("role", "option");
      li.innerHTML = `<span class="p-icon">${esc(cmd.icon)}</span><span>${esc(cmd.label)}</span>${cmd.hint ? `<span class="p-hint">${esc(cmd.hint)}</span>` : ""}`;
      li.addEventListener("pointermove", () => { if (selected !== i) { selected = i; sync(); } });
      li.addEventListener("click", () => exec(i));
      list.appendChild(li);
    });
    sync();
  };

  const sync = () => {
    $$(".palette-item", list).forEach((li) => {
      const on = li.id === `pal-${selected}`;
      li.setAttribute("aria-selected", String(on));
      if (on) { li.scrollIntoView({ block: "nearest" }); input.setAttribute("aria-activedescendant", li.id); }
    });
  };

  const exec = (i) => {
    const cmd = filtered[i];
    if (!cmd) return;
    dialog.close();
    setTimeout(cmd.run, 60);
  };

  const filter = () => {
    const q = input.value.trim().toLowerCase();
    filtered = q ? commands.filter((c) => `${c.label} ${c.group} ${c.hint || ""}`.toLowerCase().includes(q)) : commands;
    selected = 0;
    render();
  };

  const show = () => {
    if (dialog.open) return;
    input.value = "";
    filter();
    dialog.showModal();
    input.focus();
  };

  input.addEventListener("input", filter);
  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); selected = (selected + 1) % Math.max(filtered.length, 1); sync(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); selected = (selected - 1 + filtered.length) % Math.max(filtered.length, 1); sync(); }
    else if (e.key === "Enter") { e.preventDefault(); exec(selected); }
  });
  dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
  if (trigger) trigger.addEventListener("click", show);

  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      dialog.open ? dialog.close() : show();
    } else if (e.key === "/" && !dialog.open && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) {
      e.preventDefault();
      show();
    }
  });
}
