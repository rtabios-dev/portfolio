const CASE_STUDIES = {
  "cathay-drug": {
    kicker: "Case Study 01 // Two-Server Cloud CMS & Public Web",
    title: "Cathay Drug Content Management System",
    context: "Two-VM GCP Architecture · Rails 8 + React + Cloud SQL + GCS + Nginx + PHP-FPM",
    problem:
      "Coupling a corporate CMS and database directly to public website traffic creates downtime risk and unnecessary security exposure during maintenance, while non-technical staff still need self-service control over pharmaceutical pages, product catalogs, and articles.",
    architecture:
      "Architected across two isolated GCP servers separated by a Google Cloud Storage (GCS) static-release pipeline. Server 1 (Admin CMS VM) runs a Rails 8 API (Puma + Nginx) and React 19 + Vite admin app backed by Cloud SQL for MySQL—featuring 2FA with recovery codes, page versioning, and audit logs. Publishing bundles pages, sections, products, therapeutic classes, articles, navigation, and referenced media into timestamped GCS release snapshots with a verified manifest before updating active-release.json. Server 2 (Public Web VM) serves the React + Vite frontend via Nginx behind Cloudflare, reading published releases directly from GCS alongside an isolated PHP-FPM contact endpoint protected by Cloudflare Turnstile.",
    highlights: [
      "Two-VM separation: public pharmaceutical website remains live from GCS snapshots even when the CMS Admin VM is stopped",
      "Immutable timestamped release publishing (JSON + media bundles + manifest verification) supporting safe activation and rollback",
      "Admin CMS security & governance: two-factor authentication (2FA) with recovery codes, versioned pages, and audit logging",
      "Isolated PHP-FPM contact service secured with Cloudflare Turnstile verification and zero direct public database connectivity",
    ],
    impact:
      "Delivered high availability, stronger security isolation, and full non-technical publishing control—proving end-to-end architecture across Rails 8, React, Cloud SQL, GCS, Nginx, Cloudflare, and PHP-FPM.",
    tags: [
      "Rails 8 API",
      "React 18 / 19",
      "Cloud SQL (MySQL)",
      "GCP (VMs & GCS)",
      "Nginx & Puma",
      "PHP-FPM & Turnstile",
    ],
    liveUrl: "https://cathaydrug.com/",
    demos: [
      {
        label: "01 · Admin CMS Walkthrough",
        src: "assets/demos/cms-admin-demo.mp4",
        poster: "assets/demos/cms-admin-poster.jpg",
        caption:
          "Admin CMS walkthrough: 2FA sign-in, dashboard & audit logs, live visual page builder, bulk product import, rich article editor, media library, roles, settings, and dark mode.",
      },
    ],
  },
  "ap-rfp": {
    kicker: "Case Study 02 // Finance & ERP",
    title: "Accounts Payable & Request for Payment (AP/RFP)",
    context: "Finance ERP · Native Rails + MySQL + Live Accounting Preview",
    problem:
      "Recording company expenses and tracking payment requests manually created blind spots around approvals, budget discipline, and audit traceability.",
    architecture:
      "Engineered in Native Ruby on Rails with a strict relational MySQL schema. Request for Payment submissions flow through controlled validation stages before entering the Accounts Payable tracking ledger.",
    highlights: [
      "Centralized expense recording with structured request-for-payment intake",
      "Built-in spending controls and status-gated approval checkpoints",
      "Relational MySQL ledger designed for accurate SQL summaries and audits",
      "Server-rendered Native Rails UI optimized for high-speed daily finance work",
    ],
    impact:
      "Gave the finance team reliable visibility and stronger control over organizational expenses, cutting down manual follow-ups and improving audit readiness.",
    tags: ["Native Ruby on Rails", "MySQL", "SQL", "Expense Controls"],
    demos: [
      {
        label: "01 · Accounts Payable",
        src: "assets/demos/ap-rfp-demo.mp4",
        poster: "assets/demos/ap-rfp-poster.jpg",
        caption:
          "Accounts Payable module: AP List, AP Registry, AP Ledger, AP Approval, and New Accounts Payable entry with Debit/Credit & VAT breakdown.",
      },
      {
        label: "02 · Request for Payment (RFP)",
        src: "assets/demos/rfp-demo.mp4",
        poster: "assets/demos/rfp-poster.jpg",
        caption:
          "Request for Payment module: RFP List, New Request For Payment form, Posted AP List, and AP Payment Registry with Excel export.",
      },
    ],
  },
  "production-monitor": {
    kicker: "Case Study 03 // 1st Place Project · Real-Time Operations",
    title: "Digital Output Monitoring",
    context: "1st Place Award · Machine → Raspberry Pi (Python + PHP + Local DB) → Web Display",
    problem:
      "Production supervisors relied on delayed manual tallies, making it difficult to spot cycle-time drift, downtime events, or hourly target variances while assembly shifts were actively running.",
    architecture:
      "Designed a resilient edge pipeline on Raspberry Pi: Python captures live production machine signals and persists hourly Plan vs. Actual counts, NG quantities, and downtime directly into an on-device local database, while a PHP backend serves the persisted data to a real-time HTML, CSS, and JavaScript floor display mounted right on the assembly line.",
    highlights: [
      "Awarded 1st Place Project in previous company engineering/improvement competition",
      "Production Machine → Raspberry Pi edge architecture with on-device local database persistence",
      "Hourly Plan vs. Actual output table, cycle-time tracking, NG quantities, downtime graphs, and live achievement gauges",
      "Python machine capture paired with a PHP backend and high-contrast HTML/CSS/JS floor monitor",
    ],
    impact:
      "Earned 1st Place Project recognition and shifted assembly floor operations from end-of-shift hindsight to live hourly target and downtime visibility.",
    tags: ["1st Place Project", "PHP", "Python", "Raspberry Pi", "Local Database", "HTML", "CSS", "JavaScript"],
    demos: [
      {
        type: "image",
        heading: "Live Factory-Floor Installation",
        label: "01 · Live Assembly Floor Monitor",
        src: "assets/demos/DOM-PIC.jpg",
        alt: "Digital Output Monitoring web dashboard running live on a mounted factory-floor monitor showing hourly Plan vs Actual output, progress bars, and production graphs",
        caption:
          "Actual production-floor installation running live hourly Plan vs. Actual output, progress bars, downtime tracking, and production graphs (1st Place Project winner).",
      },
    ],
  },
  consignment: {
    kicker: "Case Study 04 // Credit ERP · Consignment Ledger",
    title: "Consignment Reconciliation System (CRS)",
    context: "Credit ERP · Rails 8 + MySQL + Background Rebuild Pipeline",
    problem:
      "Tracking consignment inventory across multiple hospitals and companies required cross-checking delivery receipts, invoices, credit memos, credited sales, and stock-level contracts manually—making ending balances, lot/expiry tracking, and invoice preparation slow and error-prone.",
    architecture:
      "Built in Ruby on Rails 8 and MySQL with role-gated Credit access across two dedicated workflows: (1) a centralized CSV/Excel Consumption Report uploader (up to 20 MB with duplicate checks and backward-compatible header mapping) that builds quotation-enriched Invoice Upload CSVs and VAT-summarized Invoice Report PDFs; and (2) an asynchronous background rebuild pipeline with single-flight run tracking that refreshes raw source tables and constructs a reconciliation ledger grouped by company, reference, lot number, and expiry date.",
    highlights: [
      "Dual-workflow Credit ERP architecture: Consumption Report CSV/PDF invoice builders + full asynchronous background ledger rebuilds",
      "Accurate consignment math: groups by company, reference, lot & expiry; treats Credit Memos (CM) as negative quantities to restore balance; deduplicates multi-company stock metrics",
      "Transaction-locked inline Stock-Level Adjustment recording every update with shared audit status logs",
      "Multi-company Customer Stock-on-Hand summary, per-company & combined Product Summaries, and drill-down Product Details with CSV/PDF export",
    ],
    impact:
      "Replaced slow manual consignment spreadsheets with a reliable, auditable Rails 8 reconciliation engine—giving the Credit team instant stock-on-hand, ending inventory, and variance visibility across customers and products.",
    tags: [
      "Ruby on Rails 8",
      "MySQL",
      "Background Jobs",
      "Transaction Locking",
      "CSV & PDF Reporting",
    ],
    demos: [
      {
        label: "01 · CRS Reconciliation Walkthrough",
        src: "assets/demos/crs-demo.mp4",
        poster: "assets/demos/crs-poster.jpg",
        caption:
          "Consignment Reconciliation System (CRS) walkthrough: consumption report uploads, delivery receipts, invoices, credit memos, stock-on-hand monitoring, ending inventory KPIs, and product-level DR-vs-Invoice reconciliation (data blurred for confidentiality).",
      },
    ],
  },
  "osca-pwd": {
    kicker: "Case Study 05 // Credit ERP",
    title: "OSCA & PWD Monitoring System",
    context: "Credit ERP · Native Rails + MySQL · Ingestion & Variance PDF",
    problem:
      "Senior Citizen (OSCA/SCD) and PWD discount transactions arrived from multiple distributors in separate Excel and CSV spreadsheets with inconsistent customer codes—forcing Credit staff to total rebates manually, compare claims by hand, and struggle to trace questioned lines back to their source file.",
    architecture:
      "Built as a Credit ERP module in Native Ruby on Rails and MySQL. A universal Excel/CSV uploader detects headers, applies distributor-specific customer lookup rules across multiple partner formats, checks company-scoped file fingerprints to flag duplicate uploads, and persists linked upload headers, supporting document metadata, and individual transaction rows with original source row numbers.",
    highlights: [
      "Multi-distributor Excel (.xlsx) & CSV ingestion with distributor-specific customer lookup rules and file-fingerprint duplicate checks",
      "Full audit traceability linking every imported row back to its upload header, supporting file metadata, and original spreadsheet row number",
      "Paginated raw transaction filtering and grouped Customer Summaries supporting selective CSV and PDF exports",
      "Transaction Screening PDF generator computing monthly totals, company share, payment/bank details, and exact variance (Total OSCA Rebates − Claims)",
    ],
    impact:
      "Centralized scattered distributor spreadsheets into one auditable MySQL system, accelerating rebate-vs-claim verification and producing sign-off-ready Transaction Screening PDFs for payment processing.",
    tags: [
      "Native Ruby on Rails",
      "MySQL",
      "Excel / CSV Ingestion",
      "Audit Traceability",
      "PDF & CSV Reporting",
    ],
    demos: [
      {
        label: "01 · OSCA & PWD Walkthrough",
        src: "assets/demos/osca-pwd-demo.mp4",
        poster: "assets/demos/osca-pwd-poster.jpg",
        caption:
          "OSCA & PWD Monitoring walkthrough: uploaded raw transactions, multi-distributor Excel/CSV upload template, grouped Customer Summary with CSV/PDF export, and Upload Details with Transaction Screening PDF (table data blurred for confidentiality).",
      },
    ],
  },
  "event-display": {
    kicker: "Case Study 06 // Broadcast-Grade Live Event Platform",
    title: "Christmas Party Live Scoring, Voting & Stage System",
    context: "Adult Gala & Kids Party · Unified Admin Control + 2688×640 LED Wall",
    problem:
      "Large company Christmas events previously relied on paper judge scorecards, manual Excel tallying, disconnected PowerPoint decks, and separate audio players—causing dead air, human math errors, bandwagon voting bias, soundcheck spoilers, and stretched visuals on ultra-wide stage LED walls.",
    architecture:
      "Engineered as a centralized real-time stage production module inside the ERP using Ruby on Rails, MySQL, JavaScript, and live Google Sheets sync. One Admin Control Panel drives the entire LED Wall (proportionally scaled for both 16:9 projectors and ultra-wide 2688×640 panoramic walls) with zero flicker, 1-click Adult Gala vs. Kids Party theme switching, spoiler-free Pre-Event Test Mode, synchronized 20s/30s timers, and integrated MP3/MP4 playback.",
    highlights: [
      "Digital Judge Scoring Portal (1–10 star zero-scroll tablet UI for up to 5 judges) + real-time QR audience mobile voting synced from Google Forms/Sheets",
      "Fairness & Suspense Engine: blind alias codenames (ORION, ATLAS, AURORA, NOVA) during live voting, automated Tie-Breaker Mode locking non-tied rankings, and one-by-one dramatic podium reveals",
      "Interactive Stage Game Suite: Decode the Rebus (picture/MP4 + 30s timer + millisecond 0.000s fastest-answer ranking), Guess the Song, and Guess the Commercial",
      "Operator-first reliability: 1-click Pre-Event Test Mode to prevent spoilers during soundcheck + instant Adult Gala / Kids Party theme switching",
    ],
    impact:
      "Eliminated manual tabulation delays and screen-switching dead air, transforming passive company parties into transparent, high-energy whole-venue experiences across both Adult Gala and Kids events.",
    tags: [
      "Ruby on Rails",
      "JavaScript & Media Sync",
      "Google Sheets Sync",
      "MySQL",
      "2688×640 LED Wall UI",
    ],
  },
  "claims-contract": {
    kicker: "Case Study 07 // Finance ERP · Ongoing",
    title: "Claims & Contract Management Module",
    context: "Finance ERP · In Active Development · Native Rails + MySQL",
    problem:
      "Validating customer rebate claims against active contracts and territory credited sales involves multiple variables—company, customer, source of sale, coverage windows, and product-level ex-VAT totals—making manual calculation slow and error-prone.",
    architecture:
      "Built as a Native Ruby on Rails Finance ERP module aligned with the Accounts Payable UI system. Supports both contract-linked claims (auto-populating customer, payee/provider, employee, territory, RSM, coverage dates, and rebate terms from the contract header) and manual non-contract claims. Each saved record generates a deterministic reference (CRN-YYYYMMDD-INITIALS-SEQ) based on creation date, encoder initials, and daily sequence.",
    highlights: [
      "Dual intake flow supporting With Contract (header auto-population) and Without Contract manual claims",
      "Automated unique reference numbering (CRN-YYYYMMDD-INITIALS-SEQ) with daily sequencing",
      "SQL credited-sales generation filtered by company, customer, Source of Sale, and coverage dates—grouped by product SKU & name with ex-VAT sums",
      "Interactive product filtering, eligible-row selection, live rebate percentage computation, and multi-criteria list filtering (company, reference, payee, customer, contract dates)",
    ],
    impact:
      "Currently in active development to standardize rebate claim validation, eliminate manual spreadsheet totals, and give finance full audit visibility from contract header to computed entitlement.",
    tags: ["Native Ruby on Rails", "MySQL", "SQL Grouping & Ex-VAT", "Finance ERP", "Ongoing"],
  },
};

/* ---------- Category Filter ---------- */
const filterButtons = document.querySelectorAll("[data-filter]");
const projectCards = document.querySelectorAll("[data-project-id]");
const filterStatus = document.getElementById("filter-status");

const CATEGORY_LABELS = {
  all: "all 7 systems (6 shipped, 1 ongoing)",
  "web-cloud": "Web & Cloud systems",
  "finance-erp": "Finance & ERP systems",
  realtime: "Real-Time & Live systems",
};

const applyFilter = (category) => {
  let visibleCount = 0;

  projectCards.forEach((card) => {
    const matches = category === "all" || card.dataset.category === category;
    card.hidden = !matches;
    if (matches) visibleCount += 1;
  });

  filterButtons.forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.filter === category));
  });

  if (filterStatus) {
    filterStatus.textContent =
      category === "all"
        ? `Showing ${CATEGORY_LABELS.all}`
        : `Showing ${visibleCount} ${CATEGORY_LABELS[category] ?? "systems"}`;
  }
};

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => applyFilter(btn.dataset.filter));
});

/* ---------- Accessible Case Study Dialog ---------- */
const dialog = document.getElementById("case-study-dialog");
const dialogKicker = document.getElementById("dialog-kicker");
const dialogTitle = document.getElementById("dialog-title");
const dialogProblem = document.getElementById("dialog-problem");
const dialogArchitecture = document.getElementById("dialog-architecture");
const dialogHighlights = document.getElementById("dialog-highlights");
const dialogImpact = document.getElementById("dialog-impact");
const dialogTags = document.getElementById("dialog-tags");
const dialogContext = document.getElementById("dialog-context");
const dialogLiveLink = document.getElementById("dialog-live-link");
const dialogInquire = document.getElementById("dialog-inquire");
const dialogDemoWrap = document.getElementById("dialog-demo-wrap");
const dialogMediaTitle = document.getElementById("dialog-media-title");
const dialogDemoTabs = document.getElementById("dialog-demo-tabs");
const dialogVideo = document.getElementById("dialog-video");
const dialogImage = document.getElementById("dialog-image");
const dialogDemoCaption = document.getElementById("dialog-demo-caption");

const resetDialogMedia = () => {
  if (dialogVideo) {
    dialogVideo.pause();
    dialogVideo.removeAttribute("src");
    dialogVideo.removeAttribute("poster");
    dialogVideo.load();
    dialogVideo.hidden = true;
  }
  if (dialogImage) {
    dialogImage.removeAttribute("src");
    dialogImage.alt = "";
    dialogImage.hidden = true;
  }
};

const loadDemoClip = (demos, index) => {
  const clip = demos[index];
  if (!clip || !dialogDemoCaption) return;

  resetDialogMedia();

  if (dialogMediaTitle) {
    dialogMediaTitle.textContent =
      clip.heading || (clip.type === "image" ? "Live System Preview" : "UI Walkthrough Demo");
  }

  if (clip.type === "image" && dialogImage) {
    dialogImage.src = clip.src;
    dialogImage.alt = clip.alt || clip.label || "Project screenshot";
    dialogImage.hidden = false;
  } else if (dialogVideo) {
    dialogVideo.poster = clip.poster || "";
    dialogVideo.src = clip.src;
    dialogVideo.load();
    dialogVideo.hidden = false;
  }

  dialogDemoCaption.textContent = clip.caption || "";

  if (dialogDemoTabs) {
    dialogDemoTabs.querySelectorAll(".demo-tab").forEach((btn, i) => {
      btn.setAttribute("aria-pressed", String(i === index));
    });
  }
};

const openCaseStudy = (projectId) => {
  const study = CASE_STUDIES[projectId];
  if (!study || !dialog) return;

  dialogKicker.textContent = study.kicker;
  dialogTitle.textContent = study.title;
  dialogProblem.textContent = study.problem;
  dialogArchitecture.textContent = study.architecture;
  dialogImpact.textContent = study.impact;
  dialogContext.textContent = study.context;

  if (dialogLiveLink) {
    if (study.liveUrl) {
      dialogLiveLink.href = study.liveUrl;
      dialogLiveLink.hidden = false;
    } else {
      dialogLiveLink.removeAttribute("href");
      dialogLiveLink.hidden = true;
    }
  }

  const demos = study.demos || (study.demo ? [study.demo] : []);

  if (dialogDemoWrap && dialogVideo && dialogDemoCaption && dialogDemoTabs) {
    if (demos.length > 0) {
      if (demos.length > 1) {
        dialogDemoTabs.replaceChildren(
          ...demos.map((clip, idx) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "demo-tab";
            btn.textContent = clip.label || `Demo ${idx + 1}`;
            btn.setAttribute("aria-pressed", String(idx === 0));
            btn.addEventListener("click", () => loadDemoClip(demos, idx));
            return btn;
          })
        );
        dialogDemoTabs.hidden = false;
      } else {
        dialogDemoTabs.replaceChildren();
        dialogDemoTabs.hidden = true;
      }

      loadDemoClip(demos, 0);
      dialogDemoWrap.hidden = false;
    } else {
      resetDialogMedia();
      dialogDemoTabs.replaceChildren();
      dialogDemoTabs.hidden = true;
      dialogDemoCaption.textContent = "";
      dialogDemoWrap.hidden = true;
    }
  }

  dialogHighlights.replaceChildren(
    ...study.highlights.map((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      return li;
    })
  );

  dialogTags.replaceChildren(
    ...study.tags.map((tag) => {
      const li = document.createElement("li");
      li.textContent = tag;
      return li;
    })
  );

  dialog.showModal();
};

document.querySelectorAll("[data-open-case]").forEach((button) => {
  button.addEventListener("click", () => openCaseStudy(button.dataset.openCase));
});

if (dialog) {
  dialog.addEventListener("close", () => {
    resetDialogMedia();
    dialog.returnValue = "";
  });

  if (dialogInquire) {
    dialogInquire.addEventListener("click", () => {
      dialog.close();
    });
  }

  // Fallback for browsers without native <dialog closedby="any"> support (e.g., Safari)
  if (!("closedBy" in HTMLDialogElement.prototype)) {
    const isOutside = (event) => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };

    let pressedOutside = false;
    dialog.addEventListener("pointerdown", (event) => {
      pressedOutside = isOutside(event);
    });
    dialog.addEventListener("pointerup", (event) => {
      if (pressedOutside && isOutside(event)) {
        dialog.close();
      }
      pressedOutside = false;
    });
  }
}

/* ---------- Start at Initial Hero on Refresh (unless URL has #hash) ---------- */
if (!window.location.hash && "scrollRestoration" in history) {
  history.scrollRestoration = "manual";
  window.scrollTo({ top: 0, left: 0, behavior: "instant" });
}

/* ---------- Interactive 3D Isometric Hero Stack ---------- */
const isoStack = document.getElementById("hero-iso-stack");
const stackDetail = document.getElementById("stack-detail");
const stackDetailTag = document.getElementById("stack-detail-tag");
const stackDetailText = document.getElementById("stack-detail-text");

const STACK_LAYER_INFO = {
  react: {
    tag: "React · Frontend",
    text: "React 18/19 & Native UI — CMS visual builder, public pharma web & live floor monitors",
  },
  rails: {
    tag: "Rails · Backend",
    text: "Rails 8 API & Native Rails — AP/RFP, CRS background ledgers, OSCA/PWD, Claims & CMS",
  },
  mysql: {
    tag: "MySQL · Database",
    text: "MySQL & SQL — relational finance controls, ex-VAT SKU grouping & row-level audit trails",
  },
  gcp: {
    tag: "GCP · Cloud",
    text: "GCP Cloud — 2-VM isolation, Cloud SQL, GCS immutable releases, Nginx & Turnstile",
  },
};

const DEFAULT_STACK_DETAIL = {
  tag: "Stack",
  text: "Hover or click any layer to inspect production systems",
};

if (isoStack) {
  let lockedLayer = "";

  const updateDetail = (layer) => {
    if (!stackDetail || !stackDetailTag || !stackDetailText) return;
    const info = layer ? STACK_LAYER_INFO[layer] : null;
    if (info) {
      stackDetail.dataset.active = "true";
      stackDetailTag.textContent = info.tag;
      stackDetailText.textContent = info.text;
    } else {
      delete stackDetail.dataset.active;
      stackDetailTag.textContent = DEFAULT_STACK_DETAIL.tag;
      stackDetailText.textContent = DEFAULT_STACK_DETAIL.text;
    }
  };

  const activateLayer = (layer) => {
    if (!STACK_LAYER_INFO[layer]) return;
    isoStack.dataset.active = layer;
    updateDetail(layer);
  };

  const resetLayer = () => {
    if (lockedLayer) {
      activateLayer(lockedLayer);
      return;
    }
    delete isoStack.dataset.active;
    updateDetail("");
  };

  isoStack.querySelectorAll("[data-stack-layer]").forEach((el) => {
    const layer = el.dataset.stackLayer;
    el.addEventListener("mouseenter", () => activateLayer(layer));
    el.addEventListener("focus", () => activateLayer(layer));
    el.addEventListener("blur", resetLayer);
    el.addEventListener("click", () => {
      lockedLayer = lockedLayer === layer ? "" : layer;
      if (lockedLayer) {
        activateLayer(lockedLayer);
      } else {
        resetLayer();
      }
    });
    el.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        el.dispatchEvent(new Event("click"));
      }
    });
  });

  isoStack.addEventListener("mouseleave", resetLayer);
}

/* ---------- Copy Email Helper ---------- */
const copyEmailBtn = document.getElementById("copy-email-btn");
const copyFeedback = document.getElementById("copy-feedback");

if (copyEmailBtn && copyFeedback) {
  copyEmailBtn.addEventListener("click", async () => {
    const email = copyEmailBtn.dataset.email;
    if (!email) return;

    try {
      await navigator.clipboard.writeText(email);
      copyFeedback.textContent = `Copied ${email} to clipboard.`;
    } catch {
      copyFeedback.textContent = `Email: ${email}`;
    }
  });
}
