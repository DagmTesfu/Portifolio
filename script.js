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
    color: "#dec79b",
    card: "#111612",
    logo: "assets/projects/sit-with-him/logo.jpg",
    frame: "phone",
    short: "Offline-first devotional & Bible PWA. Zero dependencies, <100ms load, 100% private.",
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
    color: "#66d4b0",
    card: "#0d1614",
    frame: "phone-light",
    short: "AI receipt splitter using Gemini Vision with exact integer math per person.",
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
    color: "#9ea8ff",
    card: "#111021",
    frame: "browser",
    short: "Privacy-first Chromium extension flagging unused subscriptions after 30 days.",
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
    color: "#7ec4f5",
    card: "#0b141c",
    frame: "wide",
    short: "AI accessibility platform: scan WCAG 2.2 issues, trace to code, patch, and verify.",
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
    color: "#e39bc2",
    card: "#1a1016",
    frame: "phone",
    short: "Private client platform: Telegram field sales, admin approvals, and promotional lottery.",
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
  frontend: { label: "Frontend", c: "var(--c-gold)" },
  backend: { label: "Backend", c: "var(--c-indigo)" },
  data: { label: "Data", c: "var(--c-jade)" },
  ai: { label: "AI", c: "var(--c-rose)" },
  engineering: { label: "Engineering", c: "var(--c-silver)" },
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
   Unified Scroll & Resize Engine
   ========================================================================== */
const scrollTasks = [];
const resizeTasks = [];
const onScrollFrame = (fn) => scrollTasks.push(fn);
const onResizeFrame = (fn) => resizeTasks.push(fn);

document.addEventListener("DOMContentLoaded", () => {
  renderProjects();
  renderKeyboard();

  setupSound();
  setupLoader();
  setupTheme();
  setupNavigation();
  setupNavPill();
  setupSplitName();
  setupHeroSpotlight();
  setupFidelField();
  setupReveal();
  setupAboutBlueprint();
  setupClocks();
  setupProjectCards();
  setupCaseStudy();
  setupKeyboard();
  setupTerminal();
  setupContact();
  setupCopyEmail();
  setupPalette();
  setupUnifiedScrollEngine();

  document.querySelectorAll("[data-year]").forEach((el) => { el.textContent = new Date().getFullYear(); });
});

function setupUnifiedScrollEngine() {
  const header = $(".site-header");
  const root = document.documentElement;
  const toTop = $(".to-top");
  const navLinks = $$(".nav a[href^='#']");
  const sections = navLinks.map((l) => document.querySelector(l.getAttribute("href"))).filter(Boolean);

  let lastY = scrollY;
  let maxScroll = Math.max(1, root.scrollHeight - innerHeight);
  let sectionOffsets = [];
  let currentSectionId = null;
  let scrollTicking = false;
  let resizeTimer = null;

  const measureAll = () => {
    maxScroll = Math.max(1, root.scrollHeight - innerHeight);
    sectionOffsets = sections.map((s) => ({
      id: s.id,
      top: s.getBoundingClientRect().top + scrollY
    }));
    resizeTasks.forEach((fn) => fn());
  };

  const runScrollFrame = () => {
    scrollTicking = false;
    const y = scrollY;
    const vh = innerHeight;

    const progress = maxScroll > 0 ? clamp(y / maxScroll, 0, 1) : 0;
    root.style.setProperty("--progress", progress.toFixed(4));
    header.classList.toggle("scrolled", y > 24);

    if (!document.body.classList.contains("menu-open")) {
      if (y > 600 && y > lastY + 8) header.classList.add("hidden");
      else if (y < lastY - 8 || y <= 600) header.classList.remove("hidden");
    }
    toTop.classList.toggle("show", y > vh * 0.85);
    lastY = y;

    const mid = y + vh * 0.4;
    let activeId = null;
    for (let i = 0; i < sectionOffsets.length; i++) {
      if (sectionOffsets[i].top <= mid) activeId = sectionOffsets[i].id;
    }
    if (activeId !== currentSectionId) {
      currentSectionId = activeId;
      navLinks.forEach((l) => l.classList.toggle("active", activeId !== null && l.getAttribute("href") === `#${activeId}`));
      document.dispatchEvent(new CustomEvent("activesection"));
    }

    for (let i = 0; i < scrollTasks.length; i++) scrollTasks[i](y, vh);
  };

  addEventListener("scroll", () => {
    if (!scrollTicking) { scrollTicking = true; requestAnimationFrame(runScrollFrame); }
  }, { passive: true });

  addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { measureAll(); runScrollFrame(); }, 100);
  }, { passive: true });

  if (document.fonts) document.fonts.ready.then(() => { measureAll(); runScrollFrame(); });
  measureAll();
  runScrollFrame();
}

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

function openResume() {
  window.open(RESUME, "_blank", "noopener");
}

function toGeez(n) {
  const ones = ["", "፩", "፪", "፫", "፬", "፭", "፮", "፯", "፰", "፱"];
  const tens = ["", "፲", "፳", "፴", "፵", "፶", "፷", "፸", "፹", "፺"];
  const two = (x) => tens[Math.floor(x / 10)] + ones[x % 10];
  if (n < 100) return two(n);
  const h = Math.floor(n / 100);
  return (h > 1 ? two(h) : "") + "፻" + two(n % 100);
}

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
   Web Audio Tactile Sound Engine (zero external audio files)
   ========================================================================== */
const sfx = (() => {
  let ctx = null;
  let enabled = true;
  try {
    const saved = localStorage.getItem("sfx");
    if (saved === "off") enabled = false;
  } catch (e) { /* ignore */ }

  const getCtx = () => {
    if (!enabled) return null;
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === "suspended") ctx.resume().catch(() => {});
    return ctx;
  };

  // Tactile mechanical keycap switch click/thock
  const key = (freq = 165) => {
    const c = getCtx();
    if (!c) return;
    const now = c.currentTime;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq * 1.6, now);
    osc.frequency.exponentialRampToValueAtTime(68, now + 0.042);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
    osc.connect(gain).connect(c.destination);
    osc.start(now);
    osc.stop(now + 0.048);
  };

  // Crisp horology / UI selector tick
  const tick = (freq = 540) => {
    const c = getCtx();
    if (!c) return;
    const now = c.currentTime;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.7, now + 0.028);
    gain.gain.setValueAtTime(0.05, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.03);
    osc.connect(gain).connect(c.destination);
    osc.start(now);
    osc.stop(now + 0.032);
  };

  // Warm Ethiopian Tizita pentatonic chord chime
  const chime = () => {
    const c = getCtx();
    if (!c) return;
    const notes = [261.63, 293.66, 329.63, 392.0, 523.25];
    notes.forEach((f, i) => {
      const now = c.currentTime + i * 0.055;
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(f, now);
      gain.gain.setValueAtTime(0.038, now);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.42);
      osc.connect(gain).connect(c.destination);
      osc.start(now);
      osc.stop(now + 0.45);
    });
  };

  const toggle = () => {
    enabled = !enabled;
    try { localStorage.setItem("sfx", enabled ? "on" : "off"); } catch (e) { /* ignore */ }
    if (enabled) chime();
    return enabled;
  };

  return { key, tick, chime, toggle, isEnabled: () => enabled };
})();

function setupSound() {
  const btn = $(".sound-toggle");
  if (!btn) return;
  const sync = () => {
    const on = sfx.isEnabled();
    btn.setAttribute("aria-pressed", String(on));
    btn.setAttribute("title", on ? "UI sound: On" : "UI sound: Off");
  };
  sync();
  btn.addEventListener("click", () => {
    const on = sfx.toggle();
    sync();
    toast(on ? "♪ Tactile audio enabled" : "Tactile audio muted");
  });
}

/* ==========================================================================
   Original Full-Screen "ሰላም / Selam / Hello" Loader (NO ዳ circle)
   ========================================================================== */
function setupLoader() {
  const root = document.documentElement;
  const loader = $(".loader");
  if (!loader) return;

  if (root.classList.contains("skip-loader") || location.hash.startsWith("#/work/")) {
    loader.remove();
    return;
  }

  const words = $$(".loader-words span", loader);
  const count = $(".loader-count", loader);
  const start = performance.now();
  const DURATION = 1650;

  words.forEach((word, i) => {
    setTimeout(() => {
      if (words[i - 1]) { words[i - 1].classList.remove("in"); words[i - 1].classList.add("out"); }
      word.classList.add("in");
      sfx.tick(420 + i * 110);
    }, 60 + i * 480);
  });

  const tick = (now) => {
    const p = clamp((now - start) / DURATION, 0, 1);
    count.textContent = String(Math.round((1 - Math.pow(1 - p, 3)) * 100)).padStart(3, "0");
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);

  setTimeout(() => {
    loader.classList.add("done");
    sfx.chime();
    setTimeout(() => loader.remove(), 950);
  }, DURATION + 120);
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
    meta.setAttribute("content", dark ? "#07080b" : "#f3f0e8");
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
        { duration: 680, easing: "cubic-bezier(0.76, 0, 0.24, 1)", pseudoElement: "::view-transition-new(root)" }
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
  onResizeFrame(() => { if (innerWidth > 980 && nav.classList.contains("open")) close(); });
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
  onResizeFrame(toActive);
}

/* ==========================================================================
   Hero — Variable-font proximity name, Rotator, Ge'ez Fidel Canvas
   ========================================================================== */
function setupSplitName() {
  const hero = $(".hero");
  const targets = $$(".hero-name [data-split]");
  const chars = [];

  targets.forEach((target) => {
    const text = target.textContent;
    target.textContent = "";
    [...text].forEach((letter) => {
      const span = document.createElement("span");
      span.className = "ch";
      span.setAttribute("aria-hidden", "true");
      span.textContent = letter;
      target.appendChild(span);
      chars.push(span);
    });
  });

  if (REDUCED || !FINE_POINTER) return;

  let raf = null;
  let pointer = null;
  let centers = [];

  const cacheCenters = () => {
    centers = chars.map((ch) => {
      const r = ch.getBoundingClientRect();
      return { cx: r.left + r.width / 2, cy: r.top + r.height / 2 + scrollY };
    });
  };
  onResizeFrame(cacheCenters);

  const apply = () => {
    raf = null;
    if (!centers.length) cacheCenters();
    const py = pointer ? pointer.y + scrollY : 0;
    for (let i = 0; i < chars.length; i++) {
      const ch = chars[i];
      if (!pointer) {
        ch.style.removeProperty("--wg");
        ch.style.removeProperty("--wd");
        continue;
      }
      const c = centers[i];
      const d = Math.hypot(pointer.x - c.cx, py - c.cy);
      const f = clamp(1 - d / 400, 0, 1);
      const eased = f * f * (3 - 2 * f);
      ch.style.setProperty("--wg", Math.round(320 + 480 * eased));
      ch.style.setProperty("--wd", Math.round(80 + 20 * eased));
    }
  };

  hero.addEventListener("pointerenter", cacheCenters, { passive: true });
  hero.addEventListener("pointermove", (e) => {
    pointer = { x: e.clientX, y: e.clientY };
    if (!raf) raf = requestAnimationFrame(apply);
  }, { passive: true });
  hero.addEventListener("pointerleave", () => {
    pointer = null;
    if (!raf) raf = requestAnimationFrame(apply);
  }, { passive: true });
}

function setupHeroSpotlight() {
  const canvas = $("#astrolabe-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const readout = $("#inst-readout");
  const pads = $$(".tizita-pad");

  // Ethiopian Tizita Major Pentatonic (C4, D4, E4, G4, A4)
  const NOTES = [
    { glyph: "ሀ", name: "C4", freq: 261.63 },
    { glyph: "ለ", name: "D4", freq: 293.66 },
    { glyph: "ሐ", name: "E4", freq: 329.63 },
    { glyph: "መ", name: "G4", freq: 392.00 },
    { glyph: "ሠ", name: "A4", freq: 440.00 }
  ];

  const ORBIT_GLYPHS = ["ሀ", "ለ", "ሐ", "መ", "ሠ", "ረ", "ሰ", "ቀ", "በ", "ተ", "ነ", "አ"];
  let rotY = 0.4;
  let rotX = -0.25;
  let velY = 0.006;
  let velX = 0;
  let dragging = false;
  let lastX = 0, lastY = 0;
  let pulse = 0;
  let waveFreq = 261.63;
  let phase = 0;
  let visible = true;
  let running = false;

  const playTizita = (idx) => {
    const n = NOTES[idx];
    if (!n) return;
    pulse = 1;
    waveFreq = n.freq;
    if (readout) readout.textContent = `TIZITA · ${n.name} · ${n.freq.toFixed(1)} Hz`;
    pads.forEach((p, i) => p.classList.toggle("is-playing", i === idx));
    setTimeout(() => pads[idx] && pads[idx].classList.remove("is-playing"), 320);

    // Trigger background Fidel canvas ripple too
    document.dispatchEvent(new CustomEvent("fidelpulse"));

    // Synthesize warm resonant Tizita note
    if (!sfx.isEnabled()) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!window._tizitaCtx) window._tizitaCtx = new AC();
    const ac = window._tizitaCtx;
    if (ac.state === "suspended") ac.resume().catch(() => {});
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const sub = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = "sine";
    sub.type = "triangle";
    osc.frequency.setValueAtTime(n.freq, now);
    sub.frequency.setValueAtTime(n.freq * 0.5, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.085, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.65);
    osc.connect(gain);
    sub.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    sub.start(now);
    osc.stop(now + 0.68);
    sub.stop(now + 0.68);
  };

  pads.forEach((pad) => {
    pad.addEventListener("click", () => playTizita(Number(pad.dataset.note)));
  });

  canvas.addEventListener("pointerdown", (e) => {
    dragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    lastX = e.clientX;
    lastY = e.clientY;
    velY = dx * 0.012;
    velX = clamp(dy * 0.012, -0.06, 0.06);
    rotY += velY;
    rotX = clamp(rotX + velX, -1.1, 1.1);
  });
  canvas.addEventListener("pointerup", () => { dragging = false; });

  const draw = () => {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const w = canvas.clientWidth || 340;
    const h = canvas.clientHeight || 270;
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const styles = getComputedStyle(document.documentElement);
    const accent = styles.getPropertyValue("--accent").trim() || "#dec79b";
    const faint = styles.getPropertyValue("--faint").trim() || "#5f616d";

    const cx = w / 2;
    const cy = h / 2 - 10;
    const R = Math.min(w, h) * 0.34 * (1 + pulse * 0.08);

    if (!dragging && !REDUCED) {
      rotY += velY;
      velY += (0.006 - velY) * 0.05;
    }
    pulse *= 0.92;
    phase += 0.08 + pulse * 0.14;

    const cosY = Math.cos(rotY), sinY = Math.sin(rotY);
    const cosX = Math.cos(rotX), sinX = Math.sin(rotX);
    const project = (x, y, z) => {
      const x1 = x * cosY - z * sinY;
      const z1 = z * cosY + x * sinY;
      const y2 = y * cosX - z1 * sinX;
      const z2 = z1 * cosX + y * sinX;
      const scale = 280 / (280 + z2);
      return { x: cx + x1 * scale, y: cy + y2 * scale, z: z2, s: scale };
    };

    // Outer shockwave ring when a note plays
    if (pulse > 0.02) {
      ctx.strokeStyle = accent;
      ctx.globalAlpha = pulse * 0.55;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(cx, cy, R * (1.15 + (1 - pulse) * 0.45), 0, Math.PI * 2);
      ctx.stroke();
    }

    // Wireframe meridian & latitude rings
    ctx.lineWidth = 1;
    for (let m = 0; m < 4; m++) {
      const a = (m * Math.PI) / 4;
      ctx.strokeStyle = m === 0 ? accent : faint;
      ctx.globalAlpha = m === 0 ? 0.55 : 0.25;
      ctx.beginPath();
      for (let i = 0; i <= 40; i++) {
        const t = (i / 40) * Math.PI * 2;
        const px = Math.cos(t) * Math.cos(a) * R;
        const py = Math.sin(t) * R;
        const pz = Math.cos(t) * Math.sin(a) * R;
        const p = project(px, py, pz);
        i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y);
      }
      ctx.stroke();
    }

    // Orbiting Ge'ez glyphs in 3D space
    ctx.font = `600 13px "Noto Sans Ethiopic", sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    for (let i = 0; i < ORBIT_GLYPHS.length; i++) {
      const a = (i / ORBIT_GLYPHS.length) * Math.PI * 2;
      const orbR = R * 1.18;
      const p = project(Math.cos(a) * orbR, Math.sin(a * 2) * (R * 0.22), Math.sin(a) * orbR);
      ctx.fillStyle = p.z < 0 ? accent : faint;
      ctx.globalAlpha = p.z < 0 ? 0.95 : 0.35;
      ctx.fillText(ORBIT_GLYPHS[i], p.x, p.y);
    }

    // Addis Ababa beacon node (9.03°N, 38.74°E)
    const lat = (9.03 * Math.PI) / 180;
    const lon = (38.74 * Math.PI) / 180;
    const beacon = project(
      Math.cos(lat) * Math.cos(lon) * R,
      -Math.sin(lat) * R,
      Math.cos(lat) * Math.sin(lon) * R
    );
    ctx.globalAlpha = 1;
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.arc(beacon.x, beacon.y, 4 + pulse * 3, 0, Math.PI * 2);
    ctx.fill();

    // Live acoustic waveform at bottom of stage
    const wy = h - 30;
    ctx.strokeStyle = accent;
    ctx.globalAlpha = 0.65;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    for (let x = 24; x <= w - 24; x += 3) {
      const norm = (x - 24) / (w - 48);
      const env = Math.sin(norm * Math.PI);
      const amp = (3 + pulse * 14) * env;
      const y = wy + Math.sin(norm * (waveFreq / 28) + phase) * amp;
      x === 24 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.globalAlpha = 1;
  };

  const loop = () => {
    if (!running) return;
    draw();
    requestAnimationFrame(loop);
  };
  const start = () => {
    if (running || !visible || document.hidden) return;
    running = true;
    requestAnimationFrame(loop);
  };
  const stop = () => { running = false; };

  draw();
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; visible ? start() : stop(); }).observe(canvas);
  document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
  document.addEventListener("themechange", draw);
  start();
}

function setupFidelField() {
  const canvas = $(".fidel-field");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const hero = canvas.parentElement;
  const GLYPHS = [..."ሀሁሂሃሄህሆለሉሊላሌልሎሐሑሒሓሔሕሖመሙሚማሜምሞሠሡሢሣሤሥሦረሩሪራሬርሮሰሱሲሳሴስሶሸሹሺሻሼሽሾቀቁቂቃቄቅቆበቡቢባቤብቦተቱቲታቴትቶቸቹቺቻቼችቾነኑኒናኔንኖአኡኢኣኤእኦከኩኪካኬክኮወዉዊዋዌውዎዐዑዒዓዔዕዖዘዙዚዛዜዝዞየዩዪያዬይዮደዱዲዳዴድዶጀጁጂጃጄጅጆገጉጊጋጌግጎጠጡጢጣጤጥጦፀፁፂፃፄፅፆፈፉፊፋፌፍፎፐፑፒፓፔፕፖ"];

  const base = document.createElement("canvas");
  const bctx = base.getContext("2d");
  let w = 0, h = 0, dpr = 1, cell = 28, cols = 0, rows = 0;
  let chars, energy;
  let colors = {};
  let pointer = { x: -1e4, y: -1e4, on: false };
  let running = false, visible = true;

  const readColors = () => {
    const s = getComputedStyle(document.documentElement);
    colors.base = s.getPropertyValue("--faint").trim();
    colors.hot = s.getPropertyValue("--accent").trim();
  };

  const font = () => `${Math.round(cell * 0.54)}px "Noto Sans Ethiopic", "Nyala", sans-serif`;

  const drawBase = () => {
    bctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    bctx.clearRect(0, 0, w, h);
    bctx.font = font();
    bctx.textAlign = "center";
    bctx.textBaseline = "middle";
    bctx.fillStyle = colors.base;
    bctx.globalAlpha = 0.36;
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
    cell = w >= 2000 ? 34 : w < 700 ? 32 : 28;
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
      const R = 140;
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
      pointer.on = false;
    }

    if (!REDUCED && Math.random() < 0.14) {
      energy[Math.floor(Math.random() * energy.length)] = 0.5 + Math.random() * 0.45;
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
      if (Math.random() < e * 0.09) chars[i] = Math.floor(Math.random() * GLYPHS.length);
      ctx.clearRect(x, y, cell, cell);
      ctx.globalAlpha = Math.min(1, e * 1.05);
      ctx.fillText(GLYPHS[chars[i]], x + cell / 2, y + cell / 2);
      energy[i] = e * 0.92;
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
    pointer.x = e.clientX;
    pointer.y = e.clientY + scrollY;
    pointer.on = true;
  }, { passive: true });
  hero.addEventListener("pointerleave", () => { pointer.on = false; }, { passive: true });

  onResizeFrame(resize);
  document.addEventListener("themechange", () => { readColors(); drawBase(); frame(); });
  document.addEventListener("fidelpulse", () => {
    if (!energy) return;
    for (let k = 0; k < 28; k++) {
      energy[Math.floor(Math.random() * energy.length)] = 0.75 + Math.random() * 0.25;
    }
  });
  document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    visible ? start() : stop();
  }).observe(hero);
  start();
}

/* ==========================================================================
   Reveal & Word-Scrubbed Manifesto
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
  }, { threshold: 0.12, rootMargin: "0px 0px -30px" });
  els.forEach((el) => io.observe(el));
}

function setupAboutBlueprint() {
  const layers = $$(".arch-layer[data-layer]");
  const tag = $("#arch-tag");
  const title = $("#arch-title");
  const desc = $("#arch-desc");
  const code = $("#arch-code");
  const projBtn = $("#arch-project");
  if (!layers.length || !tag) return;

  const DATA = [
    {
      tag: "LAYER 01 · CLIENT & RUNTIME",
      title: "Zero-bloat interfaces that work even offline.",
      desc: "From sub-100ms Service Worker PWAs to Manifest V3 browser extensions with 100% local on-device storage.",
      code: "cache.match(req) → LocalStorage → <100ms render",
      projLabel: "Sit with Him ↗",
      slug: "sit-with-him"
    },
    {
      tag: "LAYER 02 · APIS & DETERMINISTIC MATH",
      title: "APIs where the server owns the truth.",
      desc: "Express & Node services with integer minor-unit arithmetic, largest-remainder rounding, and rate-limited endpoints.",
      code: "splitMinorUnits(totalCents, shares) → exact sum",
      projLabel: "TabSplit ↗",
      slug: "tabsplit"
    },
    {
      tag: "LAYER 03 · GROUNDED AI WORKFLOWS",
      title: "AI that reads and patches — verified by code.",
      desc: "Gemini Vision receipt extraction and automated axe-core WCAG 2.2 source-code tracing with deterministic patch verification.",
      code: "scan(url) → traceAST() → patch() → reVerify()",
      projLabel: "AccessPilot ↗",
      slug: "accesspilot"
    },
    {
      tag: "LAYER 04 · DATA, AUTH & OPERATIONS",
      title: "Structured Postgres with Row-Level Security.",
      desc: "Supabase & PostgreSQL schemas powering Telegram field-sales bots, manager financial approvals, and guest share links.",
      code: "RLS policy → Telegram webhook → admin reconcile",
      projLabel: "Zebo Operations ↗",
      slug: "zebo"
    }
  ];

  layers.forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.layer);
      const d = DATA[idx];
      if (!d) return;
      layers.forEach((l, i) => {
        const on = i === idx;
        l.classList.toggle("is-active", on);
        l.setAttribute("aria-selected", String(on));
      });
      tag.textContent = d.tag;
      title.textContent = d.title;
      desc.textContent = d.desc;
      code.textContent = d.code;
      projBtn.textContent = d.projLabel;
      projBtn.dataset.openCase = d.slug;
      sfx.tick(480 + idx * 70);
    });
  });

  projBtn.addEventListener("click", () => {
    sfx.chime();
    openCase(projBtn.dataset.openCase, { trigger: projBtn });
  });
}

/* ==========================================================================
   Clocks & Addis Horology Dial
   ========================================================================== */
function setupClocks() {
  const arc = $("#dial-arc");
  const update = () => {
    const t = addisNow();
    $$("[data-clock='gc']").forEach((el) => { el.textContent = t.gc; });
    $$("[data-clock='et']").forEach((el) => { el.textContent = t.et; });
    $$("[data-clock='ec-date']").forEach((el) => { el.textContent = t.ecDate; });
    $$("[data-clock='ec-date-am']").forEach((el) => { el.textContent = t.ecDateAm; });
    $$("[data-clock='ec-year']").forEach((el) => { el.textContent = t.ec.year; });
    if (arc) {
      const dayOfYear = (t.ec.month - 1) * 30 + t.ec.day;
      const pct = clamp(dayOfYear / 365, 0, 1);
      arc.style.strokeDashoffset = (326.7 * (1 - pct)).toFixed(1);
    }
  };
  update();
  setInterval(update, 15000);
}

/* ==========================================================================
   Projects — Stacked 3D Cards + Full-Screen Case Study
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
      <article class="pcard" id="project-${p.slug}" data-slug="${p.slug}" style="--i:${i}; --p:${p.color}; --card:${p.card}">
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
  const desktop = window.matchMedia("(min-width: 981px) and (min-height: 701px)");

  cards.forEach((card) => {
    card.addEventListener("click", (e) => {
      const opener = e.target.closest("[data-open-case]");
      if (opener) { openCase(opener.dataset.openCase, { trigger: opener }); return; }
      if (e.target.closest("a, button, .plink")) return;
      openCase(card.dataset.slug, { trigger: $("[data-open-case]", card) });
    });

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

  const stackEl = $("#project-stack");
  let stackActive = true;
  let metrics = [];

  if (stackEl && "IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => { stackActive = entry.isIntersecting; }, { rootMargin: "200px" }).observe(stackEl);
  }

  const measureCards = () => {
    if (!desktop.matches || REDUCED) {
      cards.forEach((card) => {
        card.style.transform = "";
        card.style.setProperty("--dim", 0);
      });
      metrics = [];
      return;
    }
    cards.forEach((card) => { card.style.transform = ""; });
    metrics = cards.map((card) => ({
      stickyTop: parseFloat(getComputedStyle(card).top) || 0,
      height: card.offsetHeight
    }));
  };

  const updateStack = () => {
    if (!desktop.matches || REDUCED || !stackActive || !metrics.length) return;
    for (let i = 0; i < cards.length - 1; i++) {
      const card = cards[i];
      const next = cards[i + 1];
      const m = metrics[i];
      const nextTop = next.getBoundingClientRect().top;
      const p = clamp((m.stickyTop + m.height - nextTop) / m.height, 0, 1);
      const scale = 1 - p * 0.04;
      card.style.transform = p > 0.005 ? `scale3d(${scale.toFixed(4)}, ${scale.toFixed(4)}, 1)` : "";
      card.style.setProperty("--dim", (p * 0.28).toFixed(3));
    }
  };

  onResizeFrame(() => { measureCards(); updateStack(); });
  onScrollFrame(updateStack);
  desktop.addEventListener("change", () => { measureCards(); updateStack(); });
  measureCards();
  updateStack();
}

/* ==========================================================================
   Case Study Overlay (#/work/<slug>)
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
      <button class="case-next" type="button" data-next="${next.slug}" style="--next:${next.color}">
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
  setTimeout(() => { const t = $("#case-title"); if (t) t.focus({ preventScroll: true }); }, wasOpen ? 100 : 400);
}

function closeCase({ fromHistory = false } = {}) {
  const el = $("#case");
  if (!caseState.open) return;
  caseState.open = false;
  el.classList.remove("open");
  ["main", ".site-header", ".footer"].forEach((s) => { const n = $(s); if (n) n.inert = false; });
  document.body.classList.remove("no-scroll");

  setTimeout(() => { if (!caseState.open) el.hidden = true; }, REDUCED ? 0 : 750);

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
   Toolkit — Mechanical Keyboard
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

  const press = (key, sound = true) => {
    key.classList.add("pressed");
    if (sound) sfx.key(150 + (key.dataset.key.charCodeAt(0) % 70));
    setTimeout(() => key.classList.remove("pressed"), 240);
  };

  keys.forEach((k) => k.addEventListener("click", () => press(k, true)));

  legend.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-filter]");
    if (!btn) return;
    const f = btn.dataset.filter;
    $$("button", legend).forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
    keys.forEach((k) => k.classList.toggle("dim", f !== "all" && k.dataset.cat !== f));
    sfx.tick(500);
    keys.filter((k) => f === "all" || k.dataset.cat === f).forEach((k, i) => setTimeout(() => press(k, false), i * 35));
  });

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
   Interactive Zsh Shell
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
  <span class="t-gold">whoami</span>        who is this guy
  <span class="t-gold">about</span>         the longer version
  <span class="t-gold">projects</span>      list selected work  <span class="t-dim">(alias: ls)</span>
  <span class="t-gold">open</span> <span class="t-indigo">&lt;name&gt;</span>   open a case study, e.g. <span class="t-dim">open tabsplit</span>
  <span class="t-gold">skills</span>        the toolkit
  <span class="t-gold">contact</span>       ways to reach me
  <span class="t-gold">email</span>         copy my email address
  <span class="t-gold">resume</span>        open my CV in a new tab
  <span class="t-gold">date</span>          time in Addis — both calendars
  <span class="t-gold">theme</span>         toggle light / dark
  <span class="t-gold">clear</span>         clean the screen
  <span class="t-dim">…and a few hidden ones. Try being polite in Amharic.</span>`),

    whoami: () => print(
`<span class="t-bold">Dagmawi Tesfu</span> <span class="t-dim">(ዳግማዊ ተስፉ)</span>
Software Engineer · Addis Ababa, Ethiopia
CS student building full-stack products & AI-powered developer tools.
<span class="t-jade">status:</span> open to opportunities`),

    about: () => print(
`I am a Computer Science student and software engineer from Ethiopia. I specialize in building full-stack applications and AI-powered developer workflows that turn complex problems into reliable products.

My work spans end-to-end engineering: intuitive interfaces, resilient APIs, structured data models, deterministic AI integrations, testing, and production deployment.`),

    projects: () => {
      print(PROJECTS.map((p, i) =>
        `<span class="t-dim">${pad(i + 1)}</span>  <button type="button" class="t-link" data-open-case="${p.slug}">${esc(p.shortTitle || p.title)}</button>  <span class="t-dim">— ${esc(p.type)}</span>`
      ).join("\n") + `\n<span class="t-dim">Click a name, or type</span> <span class="t-gold">open &lt;name&gt;</span>`);
    },

    open: (args) => {
      const q = args.join(" ").toLowerCase().trim();
      if (!q) { print(`<span class="t-rose">usage:</span> open &lt;name&gt;  — try <span class="t-gold">open unsub</span>`); return; }
      const p = PROJECTS.find((x) => x.slug.includes(q.replace(/\s+/g, "-")) || x.title.toLowerCase().includes(q) || (x.shortTitle || "").toLowerCase().includes(q));
      if (!p) { print(`<span class="t-rose">open:</span> no project matching "${esc(q)}"`); return; }
      print(`<span class="t-jade">→</span> opening ${esc(p.title)}…`);
      setTimeout(() => openCase(p.slug, { trigger: input }), 300);
    },

    skills: () => print(SKILLS.map(([cat, items]) =>
      `<span class="t-gold">${SKILL_CATS[cat].label.padEnd(12)}</span>${esc(items.join(", "))}`
    ).join("\n")),

    contact: () => print(
`<span class="t-gold">email</span>     <a href="mailto:${EMAIL}">${EMAIL}</a>
<span class="t-gold">github</span>    <a href="${GITHUB}" target="_blank" rel="noreferrer">github.com/DagmTesfu</a>
<span class="t-gold">linkedin</span>  <a href="${LINKEDIN}" target="_blank" rel="noreferrer">linkedin.com/in/dagmawi-tesfu</a>`),

    email: async () => { await copyEmail(); print(`<span class="t-jade">✓</span> ${EMAIL} copied to clipboard`); },
    resume: () => { openResume(); print(`<span class="t-jade">↗</span> opening Dagmawi_Tesfu_Resume.pdf in new tab`); },
    github: () => { window.open(GITHUB, "_blank", "noopener"); print("opening GitHub…"); },
    linkedin: () => { window.open(LINKEDIN, "_blank", "noopener"); print("opening LinkedIn…"); },

    date: () => {
      const t = addisNow();
      print(
`<span class="t-gold">Gregorian</span>   ${t.gcDate}  ${t.gc} EAT (UTC+3)
<span class="t-indigo">Ethiopian</span>   ${t.ecDate}  <span class="t-dim">·</span> <span lang="am">${t.ecDateAm}</span>
<span class="t-jade">Local clock</span> ${t.et}  <span class="t-dim">(the Ethiopian day starts counting at sunrise)</span>`);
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

    selam: () => print(`<span class="t-gold" lang="am">ሰላም!</span> Selam — "hello" and "peace" in Amharic. Welcome.`),
    coffee: () => print(`<span class="t-indigo">☕ ቡና</span> Buna is ready. Ethiopia shares coffee three rounds at a time — abol, tona, baraka. Let's build something.`),
    exit: () => print("There is no exit. Only shipping."),

    sudo: (args) => {
      if (args.join(" ") === "hire-me" || args.join(" ") === "hire me") {
        print(`<span class="t-dim">[sudo] password for recruiter: ********</span>`);
        setTimeout(() => print(`<span class="t-gold">✓ access granted.</span> Preparing a warm introduction…`), 450);
        setTimeout(() => {
          print(`<span class="t-jade">→</span> scrolling to contact. Message pre-filled.`);
          const msg = $("#message");
          if (msg && !msg.value) {
            msg.value = "Hi Dagmawi — I found you through your portfolio and I'd love to talk about a role.";
            msg.dispatchEvent(new Event("input"));
          }
          $("#contact").scrollIntoView({ behavior: REDUCED ? "auto" : "smooth" });
          setTimeout(() => $("#name").focus({ preventScroll: true }), 800);
        }, 1050);
        return;
      }
      print(`<span class="t-rose">nice try.</span> try <span class="t-gold">sudo hire-me</span>`);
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
    else print(`<span class="t-rose">zsh: command not found:</span> ${esc(name)}. Type <span class="t-gold">help</span>.`);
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

  const boot = () => {
    print(`<span class="t-dim">Last login: ${addisNow().ecDate} on ttys019</span>`);
    print(`<span class="t-gold">dagmawi.sh</span> v2019.13 <span class="t-dim">— Ethiopian calendar edition</span>`);
    print(`Type <span class="t-gold">help</span> to see what I can do.\n`);
    if (REDUCED) { run("whoami"); return; }
    const demo = "whoami";
    let i = 0;
    const type = () => {
      input.value = demo.slice(0, ++i);
      if (i < demo.length) setTimeout(type, 80);
      else setTimeout(() => { run(demo); input.value = ""; }, 260);
    };
    setTimeout(type, 400);
  };

  const io = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    io.disconnect();
    boot();
  }, { threshold: 0.35 });
  io.observe($("#term"));
}

/* ==========================================================================
   Contact Form — ADD → YOU Boarding Pass Ticket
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
  const passenger = $("#ticket-passenger");
  const plane = $(".route-line", form);

  const progress = () => {
    const cleanName = nameIn.value.trim();
    const filled = [cleanName, emailIn.validity.valid && emailIn.value, message.value.trim()].filter(Boolean).length;
    if (plane) plane.style.setProperty("--plane", `${6 + filled * 28}%`);
    const code = cleanName.replace(/[^a-z]/gi, "").slice(0, 3).toUpperCase();
    if (to) to.textContent = code.length >= 2 ? code : "YOU";
    if (passenger) passenger.textContent = cleanName || "Your team";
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
      if (plane) plane.style.setProperty("--plane", "100%");
      form.classList.add("sent");
      sfx.chime();
      status.textContent = "Message sent. Thank you for reaching out.";
      label.textContent = "Sent ✓";
      toast("✓ Boarding pass sent — talk soon");
      setTimeout(() => {
        form.reset();
        form.classList.remove("sent");
        label.textContent = "Send message";
        progress();
      }, 4200);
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

/* ==========================================================================
   Command Palette (Ctrl/⌘ + K, or /)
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
    setTimeout(() => $(sel).scrollIntoView({ behavior: REDUCED ? "auto" : "smooth" }), caseState.open ? 350 : 0);
  };
  const open = (url) => () => window.open(url, "_blank", "noopener");

  const commands = [
    { group: "Navigate", label: "Home", icon: "⌂", run: go("#top") },
    { group: "Navigate", label: "About", icon: GEEZ_NUM[1], run: go("#about") },
    { group: "Navigate", label: "Selected work", icon: GEEZ_NUM[2], run: go("#work") },
    { group: "Navigate", label: "Toolkit", icon: GEEZ_NUM[3], run: go("#toolkit") },
    { group: "Navigate", label: "Shell", icon: GEEZ_NUM[4], run: go("#terminal") },
    { group: "Navigate", label: "Contact", icon: GEEZ_NUM[5], run: go("#contact") },
    ...PROJECTS.map((p, i) => ({ group: "Case studies", label: p.shortTitle || p.title, icon: pad(i + 1), hint: p.kind, run: () => openCase(p.slug) })),
    { group: "Actions", label: "View resume (PDF)", icon: "↗", hint: "Opens in tab", run: openResume },
    { group: "Actions", label: "Copy email address", icon: "⧉", hint: EMAIL, run: () => copyEmail() },
    { group: "Actions", label: "Toggle light / dark theme", icon: "◐", run: () => window.toggleTheme() },
    { group: "Links", label: "GitHub", icon: "↗", hint: "DagmTesfu", run: open(GITHUB) },
    { group: "Links", label: "LinkedIn", icon: "↗", run: open(LINKEDIN) },
    { group: "Links", label: "Send an email", icon: "@", run: () => { location.href = `mailto:${EMAIL}`; } }
  ];

  let filtered = commands;
  let selected = 0;

  const render = () => {
    list.innerHTML = "";
    if (!filtered.length) {
      list.innerHTML = '<li class="palette-empty">No results. Try “tabsplit”, “resume”, or “theme”.</li>';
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
