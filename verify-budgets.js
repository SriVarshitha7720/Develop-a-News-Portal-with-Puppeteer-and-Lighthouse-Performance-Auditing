// C:\Users\Srivarshitha.narla\.gemini\antigravity\scratch\news-portal-audit\verify-budgets.js

const fs = require('fs');
const path = require('path');

const reports = [
  {
    name: 'Articles Listing Page',
    file: 'articles-lighthouse.json',
    checkMetrics: true
  },
  {
    name: 'Article Detail Page',
    file: 'article-detail-lighthouse.json',
    checkMetrics: false // Core Web Vitals checks specifically target the main articles page per requirements
  }
];

let failed = false;

reports.forEach(reportInfo => {
  const filePath = path.join(__dirname, 'performance-reports', reportInfo.file);
  console.log(`\n========================================`);
  console.log(`Verifying budgets for: ${reportInfo.name}`);
  console.log(`File: ${reportInfo.file}`);
  console.log(`========================================`);

  if (!fs.existsSync(filePath)) {
    console.error(`ERROR: Report file not found at ${filePath}`);
    failed = true;
    return;
  }

  const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

  // 1. Performance Score Check
  const perfScore = data.categories.performance.score * 100;
  if (perfScore >= 85) {
    console.log(`[PASS] Performance Score: ${perfScore.toFixed(1)} (Budget: >= 85)`);
  } else {
    console.error(`[FAIL] Performance Score: ${perfScore.toFixed(1)} (Budget: >= 85)`);
    failed = true;
  }

  // 2. Accessibility Score Check
  const accScore = data.categories.accessibility.score * 100;
  if (accScore >= 90) {
    console.log(`[PASS] Accessibility Score: ${accScore.toFixed(1)} (Budget: >= 90)`);
  } else {
    console.error(`[FAIL] Accessibility Score: ${accScore.toFixed(1)} (Budget: >= 90)`);
    failed = true;
  }

  // 3. Core Web Vitals Checks (FCP, LCP, CLS, TBT)
  if (reportInfo.checkMetrics) {
    const fcp = data.audits['first-contentful-paint'].numericValue; // ms
    const lcp = data.audits['largest-contentful-paint'].numericValue; // ms
    const cls = data.audits['cumulative-layout-shift'].numericValue;
    const tbt = data.audits['total-blocking-time'].numericValue; // ms

    // FCP: <= 2.0s (2000ms)
    if (fcp <= 2000) {
      console.log(`[PASS] First Contentful Paint: ${(fcp / 1000).toFixed(2)}s (Budget: <= 2.0s)`);
    } else {
      console.error(`[FAIL] First Contentful Paint: ${(fcp / 1000).toFixed(2)}s (Budget: <= 2.0s)`);
      failed = true;
    }

    // LCP: <= 2.5s (2500ms)
    if (lcp <= 2500) {
      console.log(`[PASS] Largest Contentful Paint: ${(lcp / 1000).toFixed(2)}s (Budget: <= 2.5s)`);
    } else {
      console.error(`[FAIL] Largest Contentful Paint: ${(lcp / 1000).toFixed(2)}s (Budget: <= 2.5s)`);
      failed = true;
    }

    // CLS: <= 0.1
    if (cls <= 0.1) {
      console.log(`[PASS] Cumulative Layout Shift: ${cls.toFixed(4)} (Budget: <= 0.1)`);
    } else {
      console.error(`[FAIL] Cumulative Layout Shift: ${cls.toFixed(4)} (Budget: <= 0.1)`);
      failed = true;
    }

    // TBT: <= 300ms
    if (tbt <= 300) {
      console.log(`[PASS] Total Blocking Time: ${tbt.toFixed(1)}ms (Budget: <= 300ms)`);
    } else {
      console.error(`[FAIL] Total Blocking Time: ${tbt.toFixed(1)}ms (Budget: <= 300ms)`);
      failed = true;
    }
  }
});

console.log(`\n========================================`);
if (failed) {
  console.error('RESULT: Budget verification FAILED.');
  process.exit(1);
} else {
  console.log('RESULT: All budgets passed successfully!');
  process.exit(0);
}
