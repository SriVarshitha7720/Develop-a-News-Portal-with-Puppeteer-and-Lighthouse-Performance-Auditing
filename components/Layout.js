// C:\Users\Srivarshitha.narla\.gemini\antigravity\scratch\news-portal-audit\components\Layout.js

module.exports = function Layout({ title, description, content }) {
  const isArticlesList = title.includes('Discover Latest Insights');
  const preloadTag = isArticlesList ? '\n  <link rel="preload" href="/images/article-1.svg" as="image" fetchpriority="high">' : '';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title} | Nexus News Portal</title>
  <meta name="description" content="${description || 'Stay informed with the latest insights on technology, science, finance, and space from Nexus News Portal.'}">
  <link rel="preload" href="/css/style.css" as="style">
  <link rel="stylesheet" href="/css/style.css">${preloadTag}
</head>
<body>
  <header class="site-header" role="banner">
    <div class="header-container">
      <a href="/articles" class="logo" aria-label="Nexus News Portal Home">
        Nexus<span>Portal</span>
      </a>
    </div>
    <div class="progress-container">
      <div class="progress-bar" id="myBar"></div>
    </div>
  </header>

  <main id="main-content">
    ${content}
  </main>

  <footer class="site-footer" role="contentinfo">
    <div class="container">
      <p>&copy; 2026 Nexus News Portal. All rights reserved. Built with performance and accessibility in mind.</p>
    </div>
  </footer>
  <script>
    document.addEventListener('DOMContentLoaded', () => {
      const bar = document.getElementById('myBar');
      if (!bar) return;
      window.addEventListener('scroll', () => {
        const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = height > 0 ? (winScroll / height) * 100 : 0;
        bar.style.width = scrolled + '%';
      }, { passive: true });
    });
  </script>
</body>
</html>
`;
};
