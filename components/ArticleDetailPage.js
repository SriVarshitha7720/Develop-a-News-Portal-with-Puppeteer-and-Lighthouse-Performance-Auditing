// C:\Users\Srivarshitha.narla\.gemini\antigravity\scratch\news-portal-audit\components\ArticleDetailPage.js

module.exports = function ArticleDetailPage(article) {
  // Format content paragraphs
  const paragraphsHtml = article.content
    .split('\n\n')
    .map(p => `<p>${p}</p>`)
    .join('\n');

  return `
    <div class="article-detail-container">
      <a href="/articles" class="back-link" data-testid="back-to-articles" id="back-to-articles">
        Back to Articles
      </a>

      <article>
        <header class="detail-header">
          <span class="detail-category">${article.category}</span>
          <h1 class="detail-title" data-testid="article-title">${article.title}</h1>
          <div class="detail-meta-row">
            <div class="detail-meta-item" data-testid="article-author">
              By <strong>${article.author}</strong>
            </div>
            <div class="detail-meta-item">
              Published on <time datetime="${new Date(article.date).toISOString().split('T')[0]}" data-testid="article-date"><strong>${article.date}</strong></time>
            </div>
          </div>
        </header>

        <div class="detail-image-wrapper">
          <img 
            src="${article.imageUrl}" 
            alt="Featured image for ${article.title}" 
            class="detail-featured-image" 
            data-testid="article-featured-image"
            width="800"
            height="450"
          />
        </div>

        <div class="detail-content" data-testid="article-content">
          ${paragraphsHtml}
        </div>
      </article>
    </div>
  `;
};
