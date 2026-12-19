const FOUNDER_CHECKOUT_URL = "https://payments.cashfree.com/forms/milestery-founder";
const STANDARD_CHECKOUT_URL = "https://payments.cashfree.com/forms/milestery-annual";
const YOUTUBE_VIDEO_ID = "6Rb-VeYKbAw";

const PASS_STATS_URL = "https://nlzywxazddndmjgrplle.supabase.co/functions/v1/pass-stats";
const REF_STORAGE_KEY = "milestery_ref";
const REF_LOCAL_KEY = "milestery_ref_v1";
const REF_TTL_MS = 14 * 24 * 60 * 60 * 1000;

function sanitizeRef(raw) {
  if (typeof raw !== "string") return "";
  return raw.trim().replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 50);
}

function getCreatorRef() {
  try {
    const params = new URLSearchParams(window.location.search);
    const fromUrl = sanitizeRef(params.get("ref") || params.get("utm_source") || "");
    if (fromUrl) {
      try {
        localStorage.setItem(REF_LOCAL_KEY, JSON.stringify({ ref: fromUrl, savedAt: Date.now() }));
      } catch {
        // Ignore storage quota / privacy mode errors
      }
      try {
        sessionStorage.setItem(REF_STORAGE_KEY, fromUrl);
      } catch {
        // Ignore storage errors
      }
      return fromUrl;
    }

    try {
      const rawStored = localStorage.getItem(REF_LOCAL_KEY);
      if (rawStored) {
        const parsed = JSON.parse(rawStored);
        const storedRef = sanitizeRef(parsed && parsed.ref);
        const savedAt = Number(parsed && parsed.savedAt);
        const age = Date.now() - savedAt;
        if (storedRef && Number.isFinite(savedAt) && age >= 0 && age < REF_TTL_MS) {
          try {
            sessionStorage.setItem(REF_STORAGE_KEY, storedRef);
          } catch {
            // Ignore storage errors
          }
          return storedRef;
        }
        localStorage.removeItem(REF_LOCAL_KEY);
      }
    } catch {
      // Ignore invalid JSON or storage errors
    }

    return sanitizeRef(sessionStorage.getItem(REF_STORAGE_KEY) || "");
  } catch {
    return "";
  }
}

function redirectLegacyPricingHash() {
  const path = window.location.pathname;
  const isHome = path === "/" || path.endsWith("/index.html") || path === "/index.html";
  if (isHome && window.location.hash === "#pricing") {
    window.location.replace(`pricing/${window.location.search}`);
    return true;
  }
  return false;
}

function resolveRelativeFallback(target) {
  const inSubfolder = /\/(airlines|how-it-works|pricing|faq)(\/index\.html|\/)?$/.test(window.location.pathname);
  return inSubfolder ? `../${target}` : target;
}

function buildCheckoutUrl(baseUrl, ref) {
  if (typeof baseUrl !== "string" || !baseUrl) return "/contact";
  if (!baseUrl.startsWith("https://")) {
    return baseUrl.startsWith("/") ? baseUrl : resolveRelativeFallback(baseUrl);
  }
  if (!ref) return baseUrl;

  try {
    const url = new URL(baseUrl);
    url.searchParams.set("utm_source", ref);
    return url.toString();
  } catch {
    const separator = baseUrl.includes("?") ? "&" : "?";
    return `${baseUrl}${separator}utm_source=${encodeURIComponent(ref)}`;
  }
}

function applyCheckoutLink(baseUrl, ref) {
  const buyBtn = document.getElementById("btn-buy-pass");
  if (!buyBtn) return;
  buyBtn.href = buildCheckoutUrl(baseUrl, ref);
}

/* Mobile Slide-Down Navigation */
function initNavigation() {
  const menuBtn = document.getElementById("nav-menu-btn");
  const mobileDrawer = document.getElementById("mobile-drawer");
  if (!menuBtn || !mobileDrawer) return;

  menuBtn.addEventListener("click", () => {
    const nextOpen = !mobileDrawer.classList.contains("is-open");
    mobileDrawer.classList.toggle("is-open", nextOpen);
    menuBtn.setAttribute("aria-expanded", String(nextOpen));
  });

  mobileDrawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileDrawer.classList.remove("is-open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && mobileDrawer.classList.contains("is-open")) {
      mobileDrawer.classList.remove("is-open");
      menuBtn.setAttribute("aria-expanded", "false");
    }
  });
}

/* Scroll-Reveal Observer */
function initScrollReveal() {
  const nodes = document.querySelectorAll("[data-reveal]");
  if (!nodes.length) return;

  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced || !("IntersectionObserver" in window)) {
    nodes.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.05, rootMargin: "0px 0px 80px 0px" }
  );

  nodes.forEach((el) => observer.observe(el));
}

/* Milestery Live Walkthrough Embed */
function initWalkthroughVideo() {
  const videoId = typeof YOUTUBE_VIDEO_ID === "string" ? YOUTUBE_VIDEO_ID.trim() : "";
  if (!videoId) return;

  const stage = document.getElementById("walkthrough-stage");
  if (!stage) return;

  const cleanId = videoId.replace(/[^a-zA-Z0-9_-]/g, "");
  if (!cleanId) return;

  const iframe = document.createElement("iframe");
  iframe.src = `https://www.youtube-nocookie.com/embed/${cleanId}?rel=0`;
  iframe.title = "Milestery 60-Second Live Walkthrough";
  iframe.loading = "lazy";
  iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
  iframe.allowFullscreen = true;

  stage.classList.add("has-video");
  stage.innerHTML = "";
  stage.appendChild(iframe);
}

/* Homepage Hero Interactive Scanner Mockup */
const HERO_MOCKUP_DATA = {
  qatar: {
    route: "DOH → LHR · Privilege Club",
    chips: [
      { label: "Saver Only", highlight: true },
      { label: "Off-Peak", highlight: true },
      { label: "Business" }
    ],
    footerLeft: "Qatar Airways · Live Session",
    footerRight: "Click row for seat drawer",
    rows: [
      {
        date: "Tue, 14 Oct",
        badges: [
          { text: "Qsuite", green: true },
          { text: "Saver", green: true }
        ],
        pts: "43,000 Avios",
        tax: "+ ₹18,420",
        drawer: "QR 003 · 2 Business seats · Qsuite confirmed"
      },
      {
        date: "Thu, 16 Oct",
        badges: [
          { text: "Qsuite", green: true },
          { text: "Off-Peak", green: false }
        ],
        pts: "43,000 Avios",
        tax: "+ ₹18,420",
        drawer: "QR 011 · 4 Business seats · B777-300ER Qsuite"
      }
    ]
  },
  virgin: {
    route: "DEL → LHR · Flying Club",
    chips: [
      { label: "FREE", highlight: true },
      { label: "No Login Needed", highlight: true },
      { label: "3-Cabin Drawer" }
    ],
    footerLeft: "Virgin Atlantic · Full-Year Scan",
    footerRight: "Copy · Export CSV",
    rows: [
      {
        date: "Wed, 05 Nov",
        badges: [
          { text: "SAVER", green: true },
          { text: "Economy", green: false }
        ],
        pts: "6,000 pts",
        tax: "+ ₹8,150",
        drawer: "VS 301 · Economy 6k · Premium 18.5k · Upper Class 47.5k"
      },
      {
        date: "Mon, 10 Nov",
        badges: [
          { text: "Upper Class", green: true },
          { text: "Saver", green: false }
        ],
        pts: "47,500 pts",
        tax: "+ ₹24,800",
        drawer: "VS 355 · Upper Class Suite · 3 seats available"
      }
    ]
  },
  qantas: {
    route: "BLR → SYD · Qantas & Oneworld",
    chips: [
      { label: "Classic Only", highlight: true },
      { label: "Excl. Classic Plus", highlight: true },
      { label: "Max 110k cap" }
    ],
    footerLeft: "Qantas · Emirates / Oneworld",
    footerRight: "Skips Jetstar Business",
    rows: [
      {
        date: "Fri, 21 Nov",
        badges: [
          { text: "Classic", green: true },
          { text: "Business", green: true }
        ],
        pts: "68,400 pts",
        tax: "+ AUD 218",
        drawer: "QF 68 · Non-stop Business Classic Reward · 2 seats"
      },
      {
        date: "Sun, 23 Nov",
        badges: [
          { text: "Partner", green: false },
          { text: "Classic", green: true }
        ],
        pts: "72,000 pts",
        tax: "+ AUD 295",
        drawer: "MH / QF via KUL · Business Classic · Taxes shown"
      }
    ]
  },
  flyingblue: {
    route: "BOM → CDG / AMS · Flying Blue",
    chips: [
      { label: "Full-Year / Pick Months", highlight: true },
      { label: "Promo Badges", highlight: true },
      { label: "Max 60k / pax" }
    ],
    footerLeft: "Air France & KLM · Direct Full-Year & Pick Months",
    footerRight: "Lowest First · CSV",
    rows: [
      {
        date: "Tue, 02 Dec",
        badges: [
          { text: "Promo", green: true },
          { text: "Business", green: true }
        ],
        pts: "45,000 mi",
        tax: "+ €194",
        drawer: "AF 217 · Promo Reward Business · 25% monthly discount"
      },
      {
        date: "Sat, 06 Dec",
        badges: [
          { text: "Saver", green: true },
          { text: "Premium", green: false }
        ],
        pts: "30,000 mi",
        tax: "+ €142",
        drawer: "KL 878 · KLM Premium Comfort · Direct to AMS"
      }
    ]
  }
};

function initHeroScannerMockup() {
  const container = document.getElementById("hero-scanner-mockup");
  if (!container) return;

  const tabs = container.querySelectorAll("[data-mockup-tab]");
  const bodyEl = document.getElementById("scanner-mockup-body");
  const routeEl = document.getElementById("scanner-route");
  const chipsEl = document.getElementById("scanner-chips");
  const rowsEl = document.getElementById("scanner-rows");
  const footerLeftEl = document.getElementById("scanner-footer-left");
  const footerRightEl = document.getElementById("scanner-footer-right");

  const order = ["qatar", "virgin", "qantas", "flyingblue"];
  let currentIndex = 0;
  let timerId = null;
  let userPaused = false;

  function renderPanel(key, immediate = false) {
    const data = HERO_MOCKUP_DATA[key];
    if (!data || !bodyEl) return;

    tabs.forEach((tab) => {
      const active = tab.getAttribute("data-mockup-tab") === key;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });

    const populate = () => {
      if (routeEl) routeEl.textContent = data.route;
      if (footerLeftEl) footerLeftEl.textContent = data.footerLeft;
      if (footerRightEl) footerRightEl.textContent = data.footerRight;

      if (chipsEl) {
        chipsEl.innerHTML = "";
        data.chips.forEach((chip) => {
          const span = document.createElement("span");
          span.className = chip.highlight ? "scanner-chip is-highlight" : "scanner-chip";
          span.textContent = chip.label;
          chipsEl.appendChild(span);
        });
      }

      if (rowsEl) {
        rowsEl.innerHTML = "";
        data.rows.forEach((row, idx) => {
          const rowDiv = document.createElement("div");
          rowDiv.className = idx === 0 ? "scanner-row is-expanded" : "scanner-row";

          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "scanner-row-btn";
          btn.setAttribute("aria-expanded", String(idx === 0));

          const left = document.createElement("div");
          left.className = "scanner-row-left";

          const dateSpan = document.createElement("span");
          dateSpan.className = "scanner-date";
          dateSpan.textContent = row.date;

          const badgesWrap = document.createElement("div");
          badgesWrap.className = "scanner-badges";
          row.badges.forEach((b) => {
            const badge = document.createElement("span");
            badge.className = b.green ? "mini-badge mini-badge--green" : "mini-badge";
            badge.textContent = b.text;
            badgesWrap.appendChild(badge);
          });

          left.appendChild(dateSpan);
          left.appendChild(badgesWrap);

          const right = document.createElement("div");
          right.className = "scanner-row-right";

          const ptsSpan = document.createElement("div");
          ptsSpan.className = "scanner-pts";
          ptsSpan.textContent = row.pts;

          const taxSpan = document.createElement("div");
          taxSpan.className = "scanner-tax";
          taxSpan.textContent = row.tax;

          right.appendChild(ptsSpan);
          right.appendChild(taxSpan);

          btn.appendChild(left);
          btn.appendChild(right);

          const drawer = document.createElement("div");
          drawer.className = "scanner-drawer";
          drawer.textContent = row.drawer;

          btn.addEventListener("click", () => {
            userPaused = true;
            stopAutoCycle();
            const expanded = rowDiv.classList.toggle("is-expanded");
            btn.setAttribute("aria-expanded", String(expanded));
          });

          rowDiv.appendChild(btn);
          rowDiv.appendChild(drawer);
          rowsEl.appendChild(rowDiv);
        });
      }

      bodyEl.classList.remove("is-fading");
    };

    if (immediate) {
      populate();
      return;
    }

    bodyEl.classList.add("is-fading");
    window.setTimeout(populate, 180);
  }

  function startAutoCycle() {
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || userPaused || timerId) return;
    timerId = window.setInterval(() => {
      currentIndex = (currentIndex + 1) % order.length;
      renderPanel(order[currentIndex], false);
    }, 4500);
  }

  function stopAutoCycle() {
    if (timerId) {
      window.clearInterval(timerId);
      timerId = null;
    }
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const key = tab.getAttribute("data-mockup-tab");
      const idx = order.indexOf(key);
      if (idx !== -1) currentIndex = idx;
      userPaused = true;
      stopAutoCycle();
      renderPanel(key, false);
    });
  });

  container.addEventListener("mouseenter", stopAutoCycle);
  container.addEventListener("mouseleave", () => {
    if (!userPaused) startAutoCycle();
  });

  renderPanel(order[0], true);
  startAutoCycle();
}

/* Airlines Deep-Dive Spotlight (airlines.html) */
const AIRLINE_SPOTLIGHT = {
  virgin: {
    badgeText: "Free Forever",
    badgeClass: "badge badge-free",
    program: "Virgin Atlantic Flying Club",
    title: "Virgin Atlantic",
    loginNote: "Airline login required: No — scans immediately after installing Chrome extension.",
    capabilities: [
      "Zero Virgin Atlantic login required — test speed and privacy in seconds.",
      "Full-year scan or Pick Months mode for targeted date windows.",
      "Instant cabin toggle across Upper Class, Premium, and Economy.",
      "Interactive 3-cabin comparison drawer showing points and taxes together.",
      "One-click clipboard Copy and clean CSV spreadsheet export."
    ],
    previewHeader: "Virgin Atlantic · Floating Panel",
    previewRoute: "DEL → LHR · Full-Year Scan",
    previewRows: [
      { date: "05 Nov · Economy Saver", badge: "SAVER", pts: "6,000 pts", tax: "+ ₹8,150" },
      { date: "10 Nov · Upper Class", badge: "Upper", pts: "47,500 pts", tax: "+ ₹24,800" }
    ],
    drawerTitle: "3-Cabin Comparison Drawer",
    drawerBody: "VS 301 · Economy: 6,000 pts · Premium: 18,500 pts · Upper Class: 47,500 pts (3 seats)"
  },
  qatar: {
    badgeText: "Milestery Pass",
    badgeClass: "badge badge-pass",
    program: "Qatar Airways Privilege Club (Avios)",
    title: "Qatar Airways",
    loginNote: "Airline login required: Yes — sign into your Qatar Airways account inside Chrome.",
    capabilities: [
      "Full-year Privilege Club Avios calendar scanner across your selected months.",
      "Dedicated Saver and Off-Peak filters to strip out double-Avios flexi pricing.",
      "Click-to-expand live flight drawer showing exact remaining seat counts.",
      "Automatic Qsuite aircraft badges highlighted directly in the flight list.",
      "One-click Copy and CSV export for multi-leg trip planning."
    ],
    previewHeader: "Qatar Airways · Floating Panel",
    previewRoute: "DOH → LHR · Saver & Off-Peak",
    previewRows: [
      { date: "14 Oct · QR 003", badge: "Qsuite", pts: "43,000 Avios", tax: "+ ₹18,420" },
      { date: "16 Oct · QR 011", badge: "Off-Peak", pts: "43,000 Avios", tax: "+ ₹18,420" }
    ],
    drawerTitle: "Expanded Flight Drawer",
    drawerBody: "QR 003 · 2 Business seats · Qsuite confirmed"
  },
  qantas: {
    badgeText: "Milestery Pass",
    badgeClass: "badge badge-pass",
    program: "Qantas Frequent Flyer · Oneworld & Emirates",
    title: "Qantas · Oneworld",
    loginNote: "Airline login required: No — scans Full Year or Pick Months directly inside Chrome.",
    capabilities: [
      "Scans Qantas, Emirates, JAL, Cathay, and Oneworld partner reward inventory in one calendar.",
      "Classic Only filter excludes inflated Classic Plus fares to isolate true Classic Rewards.",
      "Optional Min and Max points caps to skip unwanted Jetstar Business hops.",
      "Fast click-to-expand operating airline details with 30-minute local caching, plus multi-cabin points & taxes.",
      "Instant Copy and CSV export for partner itinerary tracking."
    ],
    previewHeader: "Qantas · Oneworld Panel",
    previewRoute: "BLR → SYD · Classic Reward Only",
    previewRows: [
      { date: "21 Nov · QF 68 Direct", badge: "Classic", pts: "68,400 pts", tax: "+ AUD 218" },
      { date: "23 Nov · Partner Oneworld", badge: "Business", pts: "72,000 pts", tax: "+ AUD 295" }
    ],
    drawerTitle: "Operating Airline Details · 30-min Cache",
    drawerBody: "Classic Only · Min 50k / Max 110k cap (Jetstar Business skipped) · Qantas, Emirates, JAL, Cathay & Oneworld"
  },
  flyingblue: {
    badgeText: "Milestery Pass",
    badgeClass: "badge badge-pass",
    program: "Air France & KLM Flying Blue",
    title: "Air France & KLM",
    loginNote: "Airline login required: Yes — sign into Air France or KLM inside Chrome.",
    capabilities: [
      "Fast direct Full-Year (12 months) or Pick Months calendar scanning inside Chrome.",
      "Custom From/To route search, instant route swap, cabin & passenger (1–4 pax) controls.",
      "Max Miles / Pax cap, Lowest Only & Lowest First sorting, and automatic Promo Reward badges.",
      "Built-in rate-limit cooldown guard to keep your airline session running smoothly.",
      "One-click Copy and CSV export."
    ],
    previewHeader: "Flying Blue · Direct Full-Year & Pick Months",
    previewRoute: "BOM → CDG / AMS · Direct Full-Year & Pick Months",
    previewRows: [
      { date: "02 Dec · AF 217 Business", badge: "Promo", pts: "45,000 mi", tax: "+ €194" },
      { date: "06 Dec · KL 878 Premium", badge: "Saver", pts: "30,000 mi", tax: "+ €142" }
    ],
    drawerTitle: "Scanner Controls & Promo Badges",
    drawerBody: "1–4 pax · Max 60,000 mi/pax · Lowest Only & Lowest First · Rate-limit cooldown guard ON"
  }
};

function initAirlinesSpotlight() {
  const stage = document.getElementById("spotlight-stage");
  const tabs = document.querySelectorAll("[data-spotlight-tab]");
  if (!stage || !tabs.length) return;

  const badgeEl = document.getElementById("spotlight-badge");
  const programEl = document.getElementById("spotlight-program");
  const titleEl = document.getElementById("spotlight-title");
  const loginEl = document.getElementById("spotlight-login");
  const listEl = document.getElementById("spotlight-list");
  const prevHeadEl = document.getElementById("spotlight-preview-head");
  const prevRouteEl = document.getElementById("spotlight-preview-route");
  const prevRowsEl = document.getElementById("spotlight-preview-rows");
  const drawerTitleEl = document.getElementById("spotlight-drawer-title");
  const drawerBodyEl = document.getElementById("spotlight-drawer-body");

  function selectSpotlight(key, immediate = false) {
    const data = AIRLINE_SPOTLIGHT[key];
    if (!data) return;

    tabs.forEach((tab) => {
      const active = tab.getAttribute("data-spotlight-tab") === key;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });

    const render = () => {
      if (badgeEl) {
        badgeEl.textContent = data.badgeText;
        badgeEl.className = data.badgeClass;
      }
      if (programEl) programEl.textContent = data.program;
      if (titleEl) titleEl.textContent = data.title;
      if (loginEl) loginEl.textContent = data.loginNote;

      if (listEl) {
        listEl.innerHTML = "";
        data.capabilities.forEach((item) => {
          const li = document.createElement("li");
          li.textContent = item;
          listEl.appendChild(li);
        });
      }

      if (prevHeadEl) prevHeadEl.textContent = data.previewHeader;
      if (prevRouteEl) prevRouteEl.textContent = data.previewRoute;
      if (drawerTitleEl) drawerTitleEl.textContent = data.drawerTitle;
      if (drawerBodyEl) drawerBodyEl.textContent = data.drawerBody;

      if (prevRowsEl) {
        prevRowsEl.innerHTML = "";
        data.previewRows.forEach((r) => {
          const row = document.createElement("div");
          row.className = "scanner-row";
          row.innerHTML = `
            <div class="scanner-row-btn" style="cursor:default;">
              <div class="scanner-row-left">
                <span class="scanner-date"></span>
                <div class="scanner-badges"><span class="mini-badge mini-badge--green"></span></div>
              </div>
              <div class="scanner-row-right">
                <div class="scanner-pts"></div>
                <div class="scanner-tax"></div>
              </div>
            </div>
          `;
          row.querySelector(".scanner-date").textContent = r.date;
          row.querySelector(".mini-badge").textContent = r.badge;
          row.querySelector(".scanner-pts").textContent = r.pts;
          row.querySelector(".scanner-tax").textContent = r.tax;
          prevRowsEl.appendChild(row);
        });
      }

      stage.classList.remove("is-fading");
    };

    if (immediate) {
      render();
      return;
    }

    stage.classList.add("is-fading");
    window.setTimeout(render, 150);
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      selectSpotlight(tab.getAttribute("data-spotlight-tab"), false);
    });
  });

  // Allow deep-linking via #virgin, #qatar, #qantas, #flyingblue
  const hashKey = window.location.hash.replace("#", "").toLowerCase();
  const initialKey = AIRLINE_SPOTLIGHT[hashKey] ? hashKey : "virgin";
  selectSpotlight(initialKey, true);
}

/* Smooth FAQ Accordion (faq.html) */
function initFaqAccordion() {
  const items = document.querySelectorAll(".faq-item");
  if (!items.length) return;

  items.forEach((item) => {
    const trigger = item.querySelector(".faq-trigger");
    const icon = item.querySelector(".faq-icon");
    if (!trigger) return;

    trigger.addEventListener("click", () => {
      const nextOpen = !item.classList.contains("is-open");
      item.classList.toggle("is-open", nextOpen);
      trigger.setAttribute("aria-expanded", String(nextOpen));
      if (icon) icon.textContent = nextOpen ? "−" : "+";
    });
  });
}

/* Live Founder Pass Counter (index.html + pricing.html) */
async function initPassStats(ref) {
  const heroPill = document.getElementById("hero-status-pill");
  const heroText = document.getElementById("hero-status-text");
  const heroPriceCta = document.getElementById("hero-price-cta");

  const cardKicker = document.getElementById("pass-card-kicker");
  const cardTitle = document.getElementById("pass-card-title");
  const cardPrice = document.getElementById("pass-card-price");
  const cardAnchor = document.getElementById("pass-card-anchor");
  const progressWrap = document.getElementById("founder-progress-wrap");
  const progressTrack = document.getElementById("founder-progress-track");
  const progressFill = document.getElementById("founder-progress-fill");
  const counterText = document.getElementById("founder-counter-text");
  const buyBtn = document.getElementById("btn-buy-pass");

  applyCheckoutLink(FOUNDER_CHECKOUT_URL, ref);

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);
    const res = await fetch(PASS_STATS_URL, {
      method: "GET",
      headers: { Accept: "application/json" },
      signal: controller.signal
    });
    clearTimeout(timeoutId);

    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();

    const founderOpen = data && data.founderOpen === true;
    const claimed = Number(data && data.claimed);
    const total = Number(data && data.total);
    const remaining = Number(data && data.remaining);

    if (data && data.founderOpen === false) {
      if (heroPill) heroPill.classList.add("is-standard");
      if (heroText) heroText.textContent = "ANNUAL PASS · ₹2,499/YR · ALL 4 AIRLINES INCLUDED";
      if (heroPriceCta) heroPriceCta.textContent = "See Pricing — ₹2,499/yr";

      if (cardKicker) cardKicker.textContent = "Annual Software Pass";
      if (cardTitle) cardTitle.textContent = "Milestery Annual Pass";
      if (cardPrice) cardPrice.textContent = "₹2,499";
      if (cardAnchor) cardAnchor.style.display = "none";
      if (progressWrap) progressWrap.style.display = "none";
      if (buyBtn) buyBtn.textContent = "Get Annual Pass — ₹2,499/yr";

      applyCheckoutLink(STANDARD_CHECKOUT_URL, ref);
      return;
    }

    if (
      founderOpen &&
      Number.isFinite(claimed) &&
      Number.isFinite(total) &&
      Number.isFinite(remaining) &&
      total > 0
    ) {
      const safeClaimed = Math.max(0, Math.min(total, Math.round(claimed)));
      const safeRemaining = Math.max(0, Math.min(total, Math.round(remaining)));
      const pct = Math.max(0, Math.min(100, Math.round((safeClaimed / total) * 100)));

      if (heroText) {
        heroText.textContent = `FOUNDER'S PASS · ${safeRemaining} OF ${total} SPOTS LEFT AT ₹1,499/YR`;
      }
      if (progressFill) {
        requestAnimationFrame(() => {
          progressFill.style.width = `${pct}%`;
        });
      }
      if (counterText) {
        counterText.textContent = `${safeClaimed} of ${total} Founder's Passes claimed · ${safeRemaining} left at ₹1,499/yr`;
      }
      applyCheckoutLink(FOUNDER_CHECKOUT_URL, ref);
      return;
    }

    throw new Error("Incomplete pass-stats payload");
  } catch {
    if (heroText) heroText.textContent = "FOUNDER'S PASS · LIMITED TO FIRST 100 AT ₹1,499/YR";
    if (progressTrack) progressTrack.style.display = "none";
    if (counterText) counterText.textContent = "Limited to first 100 Founder's Passes";
    applyCheckoutLink(FOUNDER_CHECKOUT_URL, ref);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const ref = getCreatorRef();
  if (redirectLegacyPricingHash()) return;

  initNavigation();
  initScrollReveal();
  initWalkthroughVideo();
  initHeroScannerMockup();
  initAirlinesSpotlight();
  initFaqAccordion();
  initPassStats(ref);
});
