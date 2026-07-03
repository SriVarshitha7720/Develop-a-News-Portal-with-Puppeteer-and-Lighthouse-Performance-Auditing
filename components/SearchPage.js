// C:\Users\Srivarshitha.narla\.gemini\antigravity\scratch\news-portal-audit\components\SearchPage.js

const ArticleCard = require('./ArticleCard');

module.exports = function SearchPage(query, articles) {
  const cardsHtml = articles.map(article => ArticleCard(article)).join('\n');
  const count = articles.length;

  return `
    <div class="container">
      <a href="/articles" class="back-link" id="back-to-articles-from-search">
        Back to Articles
      </a>

      <h1 class="section-title">Search Results</h1>

      <div class="search-results-info">
        Found <span data-testid="results-count">${count}</span> result${count === 1 ? '' : 's'} for 
        <span class="search-query" data-testid="search-query-display">&ldquo;${query}&rdquo;</span>
      </div>

      ${count > 0 ? `
        <div class="articles-grid" data-testid="search-results-list" id="search-results-list">
          ${cardsHtml}
        </div>
      ` : `
        <div class="no-results">
          <h2 class="no-results-title">No Articles Found</h2>
          <p class="no-results-desc">We couldn't find any articles matching your search query. Try searching for different keywords or browse all categories.</p>
          <a href="/articles" class="search-button" style="display: inline-block;">Browse All Articles</a>
        </div>
      `}
    </div>
  `;
};
