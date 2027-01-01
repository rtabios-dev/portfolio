# TABIOS.DEV — Engineering Portfolio

Engineering portfolio of **Rolando A. Tabios Jr.** — **Junior Full-Stack Developer** (`Ruby on Rails · React · MySQL`) with ~1 year of professional web development experience at The Cathay Drug Company, Inc. and an engineering background in manufacturing automation.

- **Live Portfolio:** [rtabios-dev.github.io/portfolio](https://rtabios-dev.github.io/portfolio/)
- **Resume (ATS PDF):** [Rolando_Tabios_Jr_Resume.pdf](https://rtabios-dev.github.io/portfolio/assets/resume/Rolando_Tabios_Jr_Resume.pdf)
- **GitHub:** [github.com/rtabios-dev](https://github.com/rtabios-dev)
- **LinkedIn:** [linkedin.com/in/rolando-jr-tabios](https://www.linkedin.com/in/rolando-jr-tabios/)
- **Email:** [rolandotabiosjrr@gmail.com](mailto:rolandotabiosjrr@gmail.com)
- **Featured Live Platform:** [cathaydrug.com](https://cathaydrug.com/)

---

## Featured Systems

| # | System | Domain | Ownership & Scope | Core Stack |
| :- | :--- | :--- | :--- | :--- |
| **01** | **Cathay Drug Content Management System** | Two-Server Cloud CMS & Public Web | App features, Nginx & env config (within 3rd-party GCP architecture; senior handled VM/infra admin & deployments) | Rails 8 API, React 18/19, MySQL, Nginx, PHP-FPM |
| **02** | **Accounts Payable & Request for Payment (AP/RFP)** | Finance ERP | Hands-on Rails & MySQL implementation with senior guidance & reviews | Native Ruby on Rails, MySQL, SQL Reporting |
| **03** | **Digital Output Monitoring** *(2024 1st Place Kaizen)* | Real-Time Factory Edge Operations | Sole end-to-end build during MTECH Engineer role (Nichivi) | Python, PHP, Raspberry Pi, Local DB, HTML/CSS/JS |
| **04** | **Consignment Reconciliation System (CRS)** | Credit ERP | Hands-on Rails 8 & MySQL implementation with senior guidance & reviews | Rails 8, MySQL, Background Jobs, CSV & PDF |
| **05** | **OSCA & PWD Monitoring System** | Credit ERP | Hands-on Rails & MySQL implementation with senior guidance & reviews | Native Ruby on Rails, MySQL, Excel/CSV, PDF |
| **06** | **Christmas Party Live Scoring, Voting & Stage System** | Live Event & Stage Platform | Collaborative build with senior developer & cross-department committee | Ruby on Rails, JavaScript, Google Sheets Sync, MySQL |
| **07** | **Claims & Contract Management Module** *(Ongoing)* | Finance ERP | Ongoing Rails & MySQL implementation with senior guidance & reviews | Native Ruby on Rails, MySQL, SQL Aggregations |

---

## Design & Technical Highlights

- **Editorial Swiss Light UI** — High-contrast `#FAFAF8` / `#111110` palette with `1px` structural grids, frameless interactive 3D isometric stack, and responsive layouts.
- **Transparent Case Studies & System Blueprints** — Custom inline SVG diagrams paired with an accessible native `<dialog>` modal detailing Project Overview, Business Problem, Actual Contribution & Ownership Boundaries, Technical Implementation, Engineering Challenges & Key Learnings, and Business Value.
- **Performance-First Media** — Compressed, privacy-redacted walkthrough demos (`H.264 -movflags +faststart`) with `preload="none"` and poster frames.
- **Zero Build Dependencies** — Pure semantic HTML, modern layered CSS (`@layer`), and vanilla JavaScript.

---

## Project Structure

```text
portfolio/
├── index.html                    # Semantic markup, Swiss Bento layout, SVG blueprints & <dialog> modal
├── css/
│   ├── main.css                  # Stylesheet entry point
│   ├── base.css                  # Design tokens, @layer setup & typography
│   ├── layout.css                # Responsive grid & section containers
│   └── component.css             # Navigation, cards, filter bar, 3D stack & modal
├── js/
│   └── portfolio.js              # Category filtering, 7 structured case studies & modal media switcher
└── assets/
    ├── demos/                    # Compressed, privacy-redacted MP4 walkthroughs & live factory photo
    └── resume/                   # ATS-ready PDF resume & editable HTML source
```

## Local Preview

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.
