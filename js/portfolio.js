const CASE_STUDIES = {
  "cathay-drug": {
    kicker: "Case Study 01 // Two-Server Cloud CMS & Public Web",
    title: "Cathay Drug Content Management System",
    context: "Rails 8 API · React · MySQL · Nginx & App Env Config · Existing 3rd-Party GCP Architecture",
    overview:
      "A two-server pharmaceutical content management system and public website allowing non-technical staff to manage pages, products, therapeutic classes, articles, and media while serving the public website from published static release snapshots.",
    problem:
      "Directly coupling a corporate CMS database to public website traffic creates downtime risk during admin maintenance and widens the security surface, while internal teams still need reliable self-service control over pharmaceutical content.",
    ownershipScope: "App Implementation · 3rd-Party GCP Architecture",
    contribution:
      "I implemented and maintained application features across the Ruby on Rails 8 API, React admin/public frontends, and MySQL database, and personally configured Nginx and application environment variables within an existing GCP architecture designed by a third-party engineering team. VM access permissions, infrastructure administration, and production deployments were handled by my senior developer, with whom I collaborated closely through code reviews and troubleshooting.",
    architecture:
      "Within the existing two-server GCP setup, Server 1 (Admin CMS) runs the Rails 8 API (Puma behind Nginx) and React 19 + Vite admin frontend backed by MySQL, supporting 2FA, page versioning, audit logs, and release publishing to Google Cloud Storage (active-release.json plus versioned JSON/media bundles). Server 2 (Public Web) serves the React build through Nginx, reading static release snapshots alongside an isolated PHP-FPM contact endpoint using Cloudflare Turnstile.",
    highlights: [
      "Application features across pages, sections, products, therapeutic classes, articles, media, and release publishing",
      "Hands-on Nginx reverse-proxy/site configuration and application environment variable setup",
      "Admin governance support: 2FA with recovery codes, page versioning, and audit logging",
      "Decoupled static-release reading model allowing public content to remain served even if the CMS admin server is stopped",
    ],
    challenges:
      "Coordinating environment-specific configuration across separate admin and public repositories—including Nginx routing, CORS origins for release fetches, and required frontend build flags for Turnstile—without disturbing production settings.",
    learning:
      "What I learned: How to work responsibly inside an existing multi-server cloud architecture, verify Nginx/environment behavior carefully instead of assuming a local build matches production, and document operational handoff checks cleanly.",
    impact:
      "Enabled internal teams to maintain pharmaceutical pages, products, and articles in a structured CMS while preserving the availability and separation of the public website (cathaydrug.com).",
    tags: [
      "Rails 8 API",
      "React 18 / 19",
      "MySQL",
      "Nginx Configuration",
      "Application Env Config",
      "Existing GCP Architecture",
      "PHP-FPM & Turnstile",
    ],
    liveUrl: "https://cathaydrug.com/",
    demos: [
      {
        label: "01 · Admin CMS Walkthrough",
        src: "assets/demos/cms-admin-demo.mp4",
        poster: "assets/demos/cms-admin-poster.jpg",
        caption:
          "Admin CMS walkthrough: 2FA sign-in, dashboard & audit logs, visual page builder, bulk product import, article editor, media library, roles, and settings.",
      },
    ],
  },
  "ap-rfp": {
    kicker: "Case Study 02 // Finance ERP",
    title: "Accounts Payable & Request for Payment (AP/RFP)",
    context: "Finance ERP · Native Rails + MySQL · Senior-Guided Implementation",
    overview:
      "An internal Finance ERP module built in Native Ruby on Rails and MySQL for recording company expenses, submitting structured Requests for Payment (RFP), and tracking Accounts Payable entries through approval checkpoints.",
    problem:
      "Recording expenses and tracking payment requests across disconnected spreadsheets made it difficult for Finance to monitor approval status, review debit/credit and VAT breakdowns, and maintain consistent audit records.",
    ownershipScope: "Hands-On Implementation · Senior-Guided",
    contribution:
      "I personally implemented assigned Native Rails controllers, views, form validations, and MySQL queries for the AP and RFP workflows—discussing accounting requirements with senior developers, requesting code reviews, and refining edge cases based on feedback.",
    architecture:
      "Built as a server-rendered Native Ruby on Rails module backed by relational MySQL tables. Request for Payment entries pass through validation and status transitions before posting into Accounts Payable registries, ledgers, and payment registries with Excel export support.",
    highlights: [
      "Structured Request for Payment (RFP) intake linked cleanly to Accounts Payable (AP) tracking",
      "Accounts Payable List, Registry, Ledger, Approval views, and Debit/Credit + VAT breakdown entry",
      "Status-gated approval checkpoints and relational MySQL records designed for SQL reporting",
      "Posted AP listing and AP Payment Registry with Excel export for Finance operations",
    ],
    challenges:
      "Keeping debit/credit balances, VAT calculations, and status transitions consistent across linked AP and RFP records while preventing unintended edits once requests progressed in the workflow.",
    learning:
      "What I learned: How relational database constraints and strict status transitions protect financial data integrity, and how to translate Finance accounting rules into verifiable Rails validations and SQL summaries.",
    impact:
      "Gave Finance staff one structured workflow for recording expenses, tracking approvals, and auditing payment requests instead of piecing together manual spreadsheets.",
    tags: ["Native Ruby on Rails", "MySQL", "SQL Reporting", "Expense Controls"],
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
    kicker: "Case Study 03 // 2024 First Place Kaizen Award",
    title: "Digital Output Monitoring",
    context: "Nichivi Philippines (MTECH Engineer) · Raspberry Pi + Python + PHP + Local DB + Web UI",
    overview:
      "An edge-hosted factory monitoring application built during my MTECH Engineering role at Nichivi Philippines Corporation to capture industrial machine signals and display live assembly production output on the shop floor.",
    problem:
      "Production supervisors relied on delayed manual tallies, making it hard to spot hourly target gaps, NG counts, or downtime events while assembly shifts were actively running.",
    ownershipScope: "End-to-End Implementation · 2024 Kaizen 1st Place",
    contribution:
      "I personally developed this system end-to-end as an MTECH Engineer—bridging industrial machine signals into a Raspberry Pi, writing the Python signal capture and local database persistence layer, building the PHP backend, and designing the real-time HTML, CSS, and JavaScript floor display.",
    architecture:
      "Industrial production machine signals feed into a Raspberry Pi running Python capture scripts that persist hourly Plan vs. Actual counts, NG quantities, and downtime into a local on-device database so temporary network issues do not lose shift counts. A PHP backend queries the local database and serves live data to a high-contrast HTML, CSS, and JavaScript dashboard mounted on the assembly floor.",
    highlights: [
      "Received the First Place Kaizen Project Award (2024) at Nichivi Philippines Corporation",
      "Direct hardware-to-software integration capturing live industrial machine signals on Raspberry Pi",
      "On-device local database persistence supporting reliable shift count tracking",
      "Live hourly Plan vs. Actual tables, NG counts, downtime tracking, and high-visibility floor graphs",
    ],
    challenges:
      "Handling real-world industrial machine signals cleanly so counts stayed accurate without false triggers, and designing a high-contrast web UI readable from across an active manufacturing line.",
    learning:
      "What I learned: How software solves real operational bottlenecks when designed around actual floor workflows, and how local persistence makes edge monitoring resilient in factory environments.",
    impact:
      "Earned the 2024 First Place Kaizen Project Award and gave floor supervisors live hourly visibility into production output and downtime during active shifts.",
    tags: [
      "First Place Kaizen (2024)",
      "Raspberry Pi",
      "Python",
      "PHP",
      "Local Database",
      "HTML5 & CSS3",
      "JavaScript",
      "Industrial Signals",
    ],
    demos: [
      {
        type: "image",
        heading: "Live Factory-Floor Installation",
        label: "01 · Live Assembly Floor Monitor",
        src: "assets/demos/DOM-PIC.jpg",
        alt: "Digital Output Monitoring web dashboard running live on a mounted factory-floor monitor showing hourly Plan vs Actual output, progress bars, and production graphs",
        caption:
          "Actual assembly-floor installation displaying live hourly Plan vs. Actual output, progress bars, downtime tracking, and production graphs (2024 First Place Kaizen Project Award).",
      },
    ],
  },
  consignment: {
    kicker: "Case Study 04 // Credit ERP · Consignment Ledger",
    title: "Consignment Reconciliation System (CRS)",
    context: "Credit ERP · Rails 8 + MySQL · Senior-Guided Implementation",
    overview:
      "A Ruby on Rails 8 Credit ERP module supporting two consignment workflows: uploading consumption reports to generate invoice CSV/PDF files, and reconciling consignment inventory across delivery receipts, invoices, credit memos, and customer stock-level contracts.",
    problem:
      "Reconciling consignment stock across multiple customers and companies required cross-checking delivery receipts, invoices, credit memos, credited sales, and stock-level contracts manually—making ending balances, lot/expiry tracking, and invoice preparation slow and error-prone.",
    ownershipScope: "Hands-On Implementation · Senior-Guided",
    contribution:
      "I implemented assigned Rails 8 controllers, service objects, MySQL reconciliation queries, CSV/PDF builders, and UI views—working collaboratively with senior engineers on consignment math edge cases, background rebuild tracking, transaction locking, and code review refinements.",
    architecture:
      "Built in Ruby on Rails 8 and MySQL with role-gated Credit access. Consumption report uploads parse validated CSV/Excel files (with duplicate checks and template compatibility) to produce invoice-upload CSVs and VAT-summarized invoice PDFs. Separately, a background rebuild job refreshes raw consignment tables and reconstructs ledger summaries grouped by company, reference, lot number, and expiry date, with transaction-locked inline stock-level adjustments recorded in audit status tables.",
    highlights: [
      "Dual Credit workflow: Consumption Report CSV/Excel upload + Invoice CSV/PDF generation, separate from ledger rebuilds",
      "Lot and expiry grouping treating Credit Memos as negative quantities so ending balances calculate accurately",
      "Asynchronous background rebuild tracking preventing overlapping rebuild runs",
      "Transaction-locked inline Stock-Level Adjustment with audit status history and multi-company CSV/PDF exports",
    ],
    challenges:
      "Handling real-world consignment edge cases cleanly: multi-company stock deduplication, credit memo sign handling, backward-compatible upload header variants, and preventing race conditions during stock-level updates.",
    learning:
      "What I learned: Why separating file ingestion from ledger rebuild pipelines keeps business state clearer, how database row locking prevents concurrent overwrite bugs, and how to test inventory formulas against real multi-lot data.",
    impact:
      "Consolidated scattered consignment spreadsheets into one auditable Rails 8 and MySQL Credit workflow with consistent ending inventory, variance visibility, and standardized exports.",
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
          "Consignment Reconciliation System (CRS) walkthrough: consumption report uploads, delivery receipts, invoices, credit memos, stock-on-hand monitoring, ending inventory KPIs, and product-level reconciliation (data blurred for confidentiality).",
      },
    ],
  },
  "osca-pwd": {
    kicker: "Case Study 05 // Credit ERP",
    title: "OSCA & PWD Monitoring System",
    context: "Credit ERP · Native Rails + MySQL · Senior-Guided Implementation",
    overview:
      "A Credit ERP monitoring module in Native Ruby on Rails and MySQL for ingesting Senior Citizen (OSCA/SCD) and PWD sales spreadsheets from distributors, organizing customer summaries, and generating Transaction Screening reports for claims review.",
    problem:
      "OSCA and PWD transaction files arrived from multiple distributors in separate Excel and CSV spreadsheets with differing customer codes—forcing Credit staff to total discounts and rebates manually while making it hard to trace questioned rows back to their original upload.",
    ownershipScope: "Hands-On Implementation · Senior-Guided",
    contribution:
      "I personally implemented the Native Rails upload processing, distributor customer-lookup rules, MySQL filtering/summary views, and CSV/PDF export builders—collaborating with senior developers to validate business formulas, trace edge cases, and refine code quality via review.",
    architecture:
      "Built inside the Native Rails ERP using MySQL. Uploads detect expected column headers, apply distributor-specific customer lookup rules, check company-scoped file fingerprints for repeat file uploads, and store linked header records, supporting document metadata, and individual rows with their original spreadsheet row number. Customer summaries feed directly into a Transaction Screening PDF calculating rebate-vs-claim variance and company share.",
    highlights: [
      "Multi-distributor Excel (.xlsx) and CSV ingestion with distributor-specific customer lookup rules",
      "File-fingerprint duplicate upload detection and row-level traceability back to original file and row number",
      "Paginated transaction filtering and grouped Customer Summaries with selective CSV and PDF export",
      "Transaction Screening PDF computing monthly totals, bank/payment details, and exact rebate-vs-claim variance",
    ],
    challenges:
      "Supporting inconsistent distributor customer-code formats and historical records where products changed companies over time without breaking upload reliability or audit traceability.",
    learning:
      "What I learned: How storing upload headers, supporting document records, and source row numbers makes financial data auditable, and why careful validation prevents duplicate imports without blocking valid historical data.",
    impact:
      "Centralized scattered distributor OSCA/PWD files into one searchable MySQL module, streamlining Credit team claims review and Transaction Screening PDF preparation.",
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
          "OSCA & PWD Monitoring walkthrough: uploaded raw transactions, multi-distributor Excel/CSV upload form, grouped Customer Summary with CSV/PDF export, and Transaction Screening PDF flow (table data blurred for confidentiality).",
      },
    ],
  },
  "event-display": {
    kicker: "Case Study 06 // Live Event & Stage Platform",
    title: "Christmas Party Live Scoring, Voting & Stage System",
    context: "Collaborative Build · Senior Developer & Cross-Department Event Committee",
    overview:
      "An internal real-time QR scoring, live voting, and stage game web platform built for company Christmas events (Adult Gala Night and Kids Christmas Party), operated from a single Admin control dashboard.",
    problem:
      "Previous company events relied on manual paper tallying, disconnected spreadsheets, separate PowerPoint decks, and standalone audio players—creating delays between segments, risk of manual calculation errors, bandwagon voting bias, and stretched graphics on ultra-wide stage LED walls.",
    ownershipScope: "Collaborative · Senior Dev & Event Committee",
    contribution:
      "I worked collaboratively with my senior developer and the cross-department event committee to implement the Rails backend views, live QR scoring and voting chart updates, interactive game screens, timers, and LED wall display layouts—iterating directly from committee requirements and live rehearsals.",
    architecture:
      "Implemented inside the internal Ruby on Rails and MySQL application with JavaScript-driven live stage updates and Google Sheets QR scoring/voting synchronization. One operator dashboard controls contestant screens, 1-click Adult Gala / Kids Party theming, spoiler-free Pre-Event Test Mode, countdown timers, MP3/MP4 playback, blind alias live charts, tie-breaker locking, and proportional viewport scaling for both 16:9 projectors and ultra-wide 2688×640 LED walls.",
    highlights: [
      "Live QR scoring and audience mobile voting synced in real time from Google Forms/Sheets",
      "Blind alias codenames during live voting, automated Tie-Breaker Mode locking non-tied rankings, and one-by-one winner reveals",
      "Interactive Stage Games: Decode the Rebus (millisecond 0.000s fastest-answer ranking), Guess the Song, and Guess the Commercial",
      "1-click Pre-Event Test Mode for spoiler-free soundcheck and proportional scaling for 2688×640 panoramic LED walls",
    ],
    challenges:
      "Coordinating live state changes across real-time QR scoring/voting updates, timers, audio cues, and an ultra-wide 2688×640 LED wall so transitions stayed flicker-free under live event pressure.",
    learning:
      "What I learned: How to gather fast-changing requirements from non-technical cross-department stakeholders, design safe rehearsal/test modes for live operations, and build responsive layouts for non-standard ultra-wide screens.",
    impact:
      "Unified live QR scoring, voting, games, timers, and reveals into one maintainable internal platform—eliminating manual score tallying and supporting both the Adult Gala and Kids Christmas Party smoothly.",
    tags: [
      "Ruby on Rails",
      "JavaScript & Media Sync",
      "Google Sheets Sync",
      "MySQL",
      "2688×640 LED Wall UI",
    ],
    demos: [
      {
        label: "01 · Live Stage & Admin Walkthrough",
        src: "assets/demos/christmas-party-demo.mp4",
        poster: "assets/demos/christmas-party-poster.jpg",
        caption:
          "Christmas Party Live Scoring & Stage System walkthrough: Admin control console, Star of the Night 2026 intro, live QR code voting with blind codenames, silhouette podium reveals, Guess the Song, Guess the Commercial, and Decode the Rebus.",
      },
    ],
  },
  "claims-contract": {
    kicker: "Case Study 07 // Finance ERP · Ongoing",
    title: "Claims & Contract Management Module",
    context: "Finance ERP · In Active Development · Senior-Guided Implementation",
    overview:
      "An ongoing Native Ruby on Rails Finance ERP module for recording, monitoring, and processing customer contract and non-contract claims by connecting claim coverage criteria to territory credited sales and computing rebate entitlements.",
    problem:
      "Validating customer rebate claims against contract headers and territory credited sales requires filtering across company, customer, source of sale, coverage dates, and ex-VAT SKU totals—making manual spreadsheet computation slow and prone to mismatch.",
    ownershipScope: "Ongoing Implementation · Senior-Guided",
    contribution:
      "I am actively implementing the Native Rails intake forms, contract auto-population logic, deterministic CRN reference sequencing, MySQL SKU/ex-VAT aggregation queries, and rebate calculation views—presenting each milestone to senior developers for code review and technical feedback.",
    architecture:
      "Built in Native Ruby on Rails and MySQL following the existing Finance/AP visual system. Supports With Contract claims (auto-populating customer, payee/provider, employee, territory, RSM, coverage dates, and rebate details) and manual Without Contract claims, generating unique daily references (CRN-YYYYMMDD-INITIALS-SEQ). The show view queries territory credited sales filtered by company, customer, source of sale, and coverage dates, grouping by product SKU and name with summed ex-VAT amounts for live rebate calculation.",
    highlights: [
      "Dual intake flow supporting With Contract (auto-populated header fields) and Without Contract manual claims",
      "Deterministic unique reference numbering (CRN-YYYYMMDD-INITIALS-SEQ) using date, encoder initials, and daily sequence",
      "MySQL credited-sales aggregation grouped by SKU and product name with summed ex-VAT amounts",
      "Interactive product filtering, eligible-row selection, computed rebate totals, and multi-criteria list filtering",
    ],
    challenges:
      "Ensuring SQL aggregations accurately filter overlapping coverage dates, companies, and sources of sale while keeping contract and non-contract claim flows clean within one unified Finance UI.",
    learning:
      "What I learned: How to structure SQL grouping queries cleanly for financial ex-VAT totals, design deterministic sequential reference numbers safely, and incorporate senior code-review feedback iteratively during active development.",
    impact:
      "In active development to standardize Finance claim validation, replace manual ex-VAT rebate spreadsheets, and provide clear traceability from contract terms to selected credited sales.",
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
const dialogOverview = document.getElementById("dialog-overview");
const dialogProblem = document.getElementById("dialog-problem");
const dialogOwnershipScope = document.getElementById("dialog-ownership-scope");
const dialogContribution = document.getElementById("dialog-contribution");
const dialogArchitecture = document.getElementById("dialog-architecture");
const dialogHighlights = document.getElementById("dialog-highlights");
const dialogChallenges = document.getElementById("dialog-challenges");
const dialogLearning = document.getElementById("dialog-learning");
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
  if (dialogOverview) dialogOverview.textContent = study.overview || "";
  dialogProblem.textContent = study.problem;
  if (dialogOwnershipScope) dialogOwnershipScope.textContent = study.ownershipScope || "";
  if (dialogContribution) dialogContribution.textContent = study.contribution || "";
  dialogArchitecture.textContent = study.architecture;
  if (dialogChallenges) dialogChallenges.textContent = study.challenges || "";
  if (dialogLearning) dialogLearning.textContent = study.learning || "";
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

if (isoStack) {
  let lockedLayer = "";

  const activateLayer = (layer) => {
    if (!layer) return;
    isoStack.dataset.active = layer;
  };

  const resetLayer = () => {
    if (lockedLayer) {
      activateLayer(lockedLayer);
      return;
    }
    delete isoStack.dataset.active;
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

  // Subtle 3D perspective mouse tilt (respects reduced motion & pointer type)
  const stackStage = isoStack.closest(".stack-stage");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (stackStage && !prefersReducedMotion.matches) {
    let rafId = 0;

    stackStage.addEventListener("pointermove", (event) => {
      if (event.pointerType === "touch") return;
      const rect = stackStage.getBoundingClientRect();
      const nx = (event.clientX - rect.left) / rect.width - 0.5;
      const ny = (event.clientY - rect.top) / rect.height - 0.5;
      const tiltY = (nx * 9).toFixed(2);
      const tiltX = (-ny * 7).toFixed(2);

      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        isoStack.style.setProperty("--tilt-x", `${tiltX}deg`);
        isoStack.style.setProperty("--tilt-y", `${tiltY}deg`);
      });
    });

    stackStage.addEventListener("pointerleave", () => {
      if (rafId) cancelAnimationFrame(rafId);
      isoStack.style.setProperty("--tilt-x", "0deg");
      isoStack.style.setProperty("--tilt-y", "0deg");
    });
  }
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
