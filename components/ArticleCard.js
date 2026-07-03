// C:\Users\Srivarshitha.narla\.gemini\antigravity\scratch\news-portal-audit\components\ArticleCard.js

module.exports = function ArticleCard(article, isHero = false) {
  const initials = article.author
    .split(' ')
    .map(n => n[0])
    .join('')
    .substring(0, 2)
    .toUpperCase();

  return `
    <article class="article-card${isHero ? ' hero-card' : ''}" data-testid="article-card-${article.id}">
      <div class="card-image-wrapper">
        <span class="card-category">${article.category}</span>
        <img 
          src="${article.imageUrl}" 
          alt="Featured image for ${article.title}" 
          class="card-image"
          loading="lazy"
          width="400"
          height="250"
        />
      </div>
      <div class="card-content">
        <div class="card-meta">
          <div class="card-author">
            <span class="author-avatar" aria-hidden="true">${initials}</span>
            <span>By ${article.author}</span>
          </div>
          <time datetime="${new Date(article.date).toISOString().split('T')[0]}">${article.date}</time>
        </div>
        <h2 class="card-title" data-testid="article-title-${article.id}">
          <a href="/article/${article.id}" id="title-link-${article.id}">${article.title}</a>
        </h2>
        <p class="card-excerpt" data-testid="article-excerpt-${article.id}">
          ${article.excerpt}
        </p>
        <div class="card-footer">
          <a 
            href="/article/${article.id}" 
            class="read-more-btn" 
            data-testid="article-link-${article.id}"
            aria-label="Read full article: ${article.title}"
          >
            Read Full Article
          </a>
        </div>
      </div>
    </article>
  `;
};
