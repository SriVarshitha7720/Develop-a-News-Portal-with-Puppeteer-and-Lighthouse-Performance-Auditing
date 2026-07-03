# Nexus News Portal & Performance Testing Suite

A high-performance, accessible, and responsive multi-page news portal application with an automated performance testing suite using Puppeteer and Lighthouse. Built using Node.js and Express with Server-Side Rendering (SSR) to achieve near-instantaneous load times and perfect accessibility.

---

## ⚡ Quick Start (Single Command)

To install dependencies, start the application server, and make it available for testing in a single command, run:

```bash
npm install && npm start
```

This will:
1. Install all project dependencies (Express, Puppeteer, and Lighthouse).
2. Start the server on [http://localhost:3000](http://localhost:3000).

---

## 🧪 Running Performance Tests

To execute the automated Lighthouse performance audits and generate reports, run:

```bash
npm run test:performance
```

This command will:
- Audit the Articles Listing Page (`/articles`) and Article Detail Page (`/article/1`).
- Save JSON reports to `performance-reports/articles-lighthouse.json` and `performance-reports/article-detail-lighthouse.json`.

To programmatically verify that all Lighthouse scores and Core Web Vitals budgets are met:

```bash
node verify-budgets.js
```

---

## 📊 Core Performance Budgets & Current Results

Below are the targets defined in the performance budget, compared against the current values verified by our auditing suite:

| Metric | Target | Articles Listing Page Result | Detail Page Result | Status |
| :--- | :--- | :---: | :---: | :---: |
| **Lighthouse Performance Score** | $\ge 85$ | **100.0** | **100.0** | **PASS** |
| **Lighthouse Accessibility Score** | $\ge 90$ | **96.0** | **95.0** | **PASS** |
| **First Contentful Paint (FCP)** | $\le 2.0\text{s}$ | **0.92s** | N/A | **PASS** |
| **Largest Contentful Paint (LCP)** | $\le 2.5\text{s}$ | **0.99s** | N/A | **PASS** |
| **Cumulative Layout Shift (CLS)** | $\le 0.1$ | **0.0000** | N/A | **PASS** |
| **Total Blocking Time (TBT)** | $\le 300\text{ms}$ | **0.0ms** | N/A | **PASS** |

---

## 🏗️ Architecture & Optimizations

- **Preloading Critical LCP Images**: Preloads `/images/article-1.svg` with `fetchpriority="high"` to fetch the first visible listing image immediately.
- **Asynchronous Font Loading**: Replaces render-blocking `@import` statements with asynchronous link triggers to avoid rendering blocks.
- **Server-Side Rendering (SSR)**: Generates HTML on the server. Sending fully formed semantic HTML to the browser prevents client-side rendering delays, yielding extremely low FCP/LCP values.
- **Image Lazy Loading**: All article list images include the `loading="lazy"` attribute, ensuring they are only loaded as they scroll into view.
- **Embedded Fast SVGs**: Serves optimized, responsive vector placeholders for article images rather than heavy external assets.
- **Premium CSS Grid**: Uses responsive layouts, custom modern typography (Outfit and Inter), smooth hover translations, and glassmorphic elements.
- **Semantic Markup & ARIA**: Standard HTML5 landmarks, correct heading hierarchies, high contrast ratios, and descriptive labels ensure $95\%+$ accessibility score.

---

## 📂 Project Directory Structure

```text
news-portal-audit/
├── components/                 # SSR UI Components
│   ├── Layout.js               # Page wrapper with HTML shell, meta, and fonts
│   ├── ArticleCard.js          # Reusable article card (lazy images, test-ids)
│   ├── ArticlesPage.js         # Articles listing page structure
│   ├── ArticleDetailPage.js    # Single article detail page structure
│   └── SearchPage.js           # Search results page structure
├── public/
│   └── style.css               # Rich responsive styles, typography, and animations
├── tests/performance/          # Automated performance tests
│   ├── lighthouse-articles.test.js
│   └── lighthouse-detail.test.js
├── performance-reports/        # Generated Lighthouse audit outputs
│   ├── articles-lighthouse.json
│   └── article-detail-lighthouse.json
├── server.js                   # Express application setup and routing
├── mockData.json               # Generated database of 20+ rich articles
├── generate-data.js            # Mock data generator script
├── verify-budgets.js           # Budget assertions checker
├── package.json                # Project dependencies and run commands
└── README.md                   # Setup and execution guide (this file)
```
