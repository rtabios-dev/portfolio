# TABIOS.DEV — Engineering Portfolio

Personal engineering portfolio of **Rolando Tabios** — Full-Stack Ruby on Rails, React, MySQL, and Google Cloud Platform (GCP) developer building Finance & Credit ERP systems, real-time factory monitors, and cloud web applications.

- **Live Portfolio:** [rtabios-dev.github.io/portfolio](https://rtabios-dev.github.io/portfolio/)
- **GitHub:** [github.com/rtabios-dev](https://github.com/rtabios-dev)
- **LinkedIn:** [linkedin.com/in/rolando-jr-tabios](https://www.linkedin.com/in/rolando-jr-tabios/)
- **Email:** [rolandotabiosjrr@gmail.com](mailto:rolandotabiosjrr@gmail.com)
- **Featured Live Platform:** [cathaydrug.com](https://cathaydrug.com/)

---

## Featured Systems

| # | System | Domain | Core Stack |
| :- | :--- | :--- | :--- |
| **01** | **Cathay Drug Content Management System** | Two-Server Cloud CMS & Public Web | Rails 8 API, React 18/19, Cloud SQL (MySQL), GCP VMs & GCS, Nginx, PHP-FPM, Cloudflare Turnstile |
| **02** | **Accounts Payable & Request for Payment (AP/RFP)** | Finance ERP | Native Ruby on Rails, MySQL, SQL Reporting |
| **03** | **Digital Output Monitoring** *(1st Place Project)* | Real-Time Factory Edge Operations | Python, PHP, Raspberry Pi, Local DB, HTML/CSS/JS |
| **04** | **Consignment Reconciliation System (CRS)** | Credit ERP | Rails 8, MySQL, Background Jobs, CSV & PDF Reports |
| **05** | **OSCA & PWD Monitoring System** | Credit ERP | Native Ruby on Rails, MySQL, Excel/CSV Ingestion, Transaction Screening PDFs |
| **06** | **Christmas Party Live Scoring, Voting & Stage System** | Broadcast Live Event Platform | Ruby on Rails, JavaScript, Google Sheets Sync, MySQL, `2688×640` LED Wall UI |
| **07** | **Claims & Contract Management Module** *(Ongoing)* | Finance ERP | Native Ruby on Rails, MySQL, SQL SKU/Ex-VAT Aggregations |

---

## Design & Technical Highlights

- **Editorial Swiss Light UI** — High-contrast `#FAFAF8` / `#111110` palette with `1px` structural grids, zero heavy background videos, and zero distracting animations.
- **System Blueprints & Interactive Case Studies** — Custom inline SVG architecture diagrams paired with an accessible native `<dialog>` modal (`closedby="any"` + Safari fallback, scroll-chain containment) and multi-clip video switcher.
- **Performance-First Media** — All demo walkthroughs are trimmed, privacy-redacted, and compressed (`H.264 -movflags +faststart`) with `preload="none"` and poster frames so initial page load stays fast on static hosts.
- **Zero Build Dependencies** — Pure semantic HTML, modern layered CSS (`@layer`), and vanilla JS—deploys cleanly to **Cloudflare Pages** or **GitHub Pages** with zero build step.

---

## Project Structure

```text
portfolio/
├── index.html          # Semantic markup, Swiss Bento layout, SVG blueprints & <dialog> modal
├── css/
│   ├── main.css        # Stylesheet entry point
│   ├── base.css        # Design tokens, @layer setup & typography
│   ├── layout.css      # Responsive grid & section containers
│   └── component.css   # Navigation, cards, filter bar, modal & demo player
├── js/
│   └── portfolio.js    # Category filtering, case study data, modal media switcher & clipboard
└── assets/
    └── demos/          # Compressed, privacy-redacted MP4 walkthroughs & poster thumbnails
```

## Local Preview

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.
