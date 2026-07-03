// C:\Users\Srivarshitha.narla\.gemini\antigravity\scratch\news-portal-audit\components\ArticlesPage.js

const ArticleCard = require('./ArticleCard');

module.exports = function ArticlesPage(articles) {
  const cardsHtml = articles.map((article, index) => ArticleCard(article, index === 0)).join('\n');

  return `
    <div class="container">
      <h1 class="section-title">Latest Articles</h1>

      <!-- Search Section -->
      <div class="search-container">
        <form action="/search" method="GET" class="search-form" role="search">
          <div class="search-input-wrapper">
            <input 
              type="search" 
              id="search-input"
              name="q" 
              data-testid="search-input" 
              class="search-input" 
              placeholder="Search news, topics, keywords..." 
              required
              aria-label="Search articles"
            />
          </div>
          <button type="submit" data-testid="search-button" class="search-button" aria-label="Submit search">
            Search
          </button>
        </form>
      </div>

      <!-- Category Filter Pills Bar -->
      <div class="category-filters" role="navigation" aria-label="Category filter options">
        <a href="/articles" class="filter-pill active">All Topics</a>
        <a href="/search?q=Technology" class="filter-pill">Technology</a>
        <a href="/search?q=Science" class="filter-pill">Science</a>
        <a href="/search?q=Space" class="filter-pill">Space</a>
        <a href="/search?q=Health" class="filter-pill">Health</a>
        <a href="/search?q=Finance" class="filter-pill">Finance</a>
        <a href="/search?q=Environment" class="filter-pill">Environment</a>
      </div>

      <!-- Articles Grid -->
      <div class="articles-grid" data-testid="articles-list" id="articles-list">
        ${cardsHtml}
      </div>
    </div>
  `;
};
