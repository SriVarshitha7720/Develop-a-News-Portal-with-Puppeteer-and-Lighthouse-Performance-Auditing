// C:\Users\Srivarshitha.narla\.gemini\antigravity\scratch\news-portal-audit\server.js

const express = require('express');
const path = require('path');
const fs = require('fs');

const Layout = require('./components/Layout');
const ArticlesPage = require('./components/ArticlesPage');
const ArticleDetailPage = require('./components/ArticleDetailPage');
const SearchPage = require('./components/SearchPage');

const app = express();
const PORT = process.env.PORT || 3000;

// Load mock data
const mockDataPath = path.join(__dirname, 'mockData.json');
let articles = [];
try {
  articles = JSON.parse(fs.readFileSync(mockDataPath, 'utf8'));
} catch (err) {
  console.error('Failed to load mockData.json. Make sure to run generate-data.js first.', err);
}

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));
// Specific mapping for css to support clean URLs
app.use('/css', express.static(path.join(__dirname, 'public')));

// Root route redirects to articles
app.get('/', (req, res) => {
  res.redirect('/articles');
});

// Articles listing page
app.get('/articles', (req, res) => {
  const content = ArticlesPage(articles);
  const html = Layout({
    title: 'Discover Latest Insights',
    description: 'Explore our comprehensive selection of news, articles, and analysis across technology, science, finance, and space.',
    content: content
  });
  res.setHeader('Content-Type', 'text/html');
  res.send(html);
});

// Article detail page
app.get('/article/:id', (req, res) => {
  const articleId = parseInt(req.params.id, 10);
  const article = articles.find(a => a.id === articleId);

  if (!article) {
    const notFoundHtml = Layout({
      title: 'Article Not Found',
      description: 'The requested article could not be found.',
      content: `
        <div class="container" style="text-align: center; padding: 100px 0;">
          <h1 class="section-title">404 - Article Not Found</h1>
          <p style="color: var(--text-secondary); margin-bottom: 30px;">The article you are looking for does not exist or has been removed.</p>
          <a href="/articles" class="search-button" style="display: inline-block;">Return to Articles</a>
        </div>
      `
    });
    return res.status(404).send(notFoundHtml);
  }

  const content = ArticleDetailPage(article);
  const html = Layout({
    title: article.title,
    description: article.excerpt,
    content: content
  });
  res.setHeader('Content-Type', 'text/html');
  res.send(html);
});

// Search page
app.get('/search', (req, res) => {
  const query = (req.query.q || '').trim();
  
  if (!query) {
    return res.redirect('/articles');
  }

  // Filter articles based on query (case-insensitive match in title, excerpt, category, content, or keywords)
  const queryLower = query.toLowerCase();
  const filteredArticles = articles.filter(article => {
    return (
      article.title.toLowerCase().includes(queryLower) ||
      article.excerpt.toLowerCase().includes(queryLower) ||
      article.category.toLowerCase().includes(queryLower) ||
      article.content.toLowerCase().includes(queryLower) ||
      article.keywords.some(kw => kw.toLowerCase().includes(queryLower))
    );
  });

  const content = SearchPage(query, filteredArticles);
  const html = Layout({
    title: `Search Results for "${query}"`,
    description: `Browse search results matching "${query}" at Nexus News Portal.`,
    content: content
  });
  res.setHeader('Content-Type', 'text/html');
  res.send(html);
});

// Dynamic SVG Image Placeholders (Ultra performance, 0ms latency, beautiful gradients)
const colorPairs = [
  { c1: '#6366f1', c2: '#14b8a6' }, // Indigo to Teal
  { c1: '#f43f5e', c2: '#ec4899' }, // Rose to Pink
  { c1: '#8b5cf6', c2: '#d946ef' }, // Purple to Fuchsia
  { c1: '#3b82f6', c2: '#06b6d4' }, // Blue to Cyan
  { c1: '#f59e0b', c2: '#e11d48' }, // Amber to Rose
  { c1: '#10b981', c2: '#3b82f6' }  // Emerald to Blue
];

app.get('/images/article-:id.svg', (req, res) => {
  const id = parseInt(req.params.id, 10) || 1;
  const pair = colorPairs[(id - 1) % colorPairs.length];
  
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="800" height="450">
    <defs>
      <linearGradient id="grad${id}" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:${pair.c1};stop-opacity:1" />
        <stop offset="100%" style="stop-color:${pair.c2};stop-opacity:1" />
      </linearGradient>
    </defs>
    <rect width="100%" height="100%" fill="url(#grad${id})" />
    <path d="M 0,450 L 0,350 Q 200,250 400,350 T 800,200 L 800,450 Z" fill="rgba(255, 255, 255, 0.08)" />
    <path d="M 0,450 L 0,220 Q 300,390 550,180 T 800,280 L 800,450 Z" fill="rgba(255, 255, 255, 0.04)" />
    <circle cx="680" cy="120" r="60" fill="rgba(255, 255, 255, 0.06)" />
    <text x="60" y="360" fill="rgba(255, 255, 255, 0.85)" font-family="-apple-system, BlinkMacSystemFont, 'Outfit', 'Segoe UI', sans-serif" font-size="32" font-weight="bold" letter-spacing="1">NEXUS MEDIA</text>
    <text x="60" y="395" fill="rgba(255, 255, 255, 0.55)" font-family="-apple-system, BlinkMacSystemFont, 'Inter', 'Segoe UI', sans-serif" font-size="16" letter-spacing="0.5">ARTICLE REFERENCE ID: 00${id}</text>
  </svg>`;

  res.setHeader('Content-Type', 'image/svg+xml');
  res.setHeader('Cache-Control', 'public, max-age=31536000'); // Cache for 1 year
  res.send(svg);
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
