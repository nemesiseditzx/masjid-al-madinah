import { ARTICLES } from '../../data/articles.mjs';
import { icon, pageHero, btn } from '../ui.mjs';

function renderBody(article) {
  return article.body
    .filter((b) => !(b.type === 'h' && /^By\s/.test(b.text)))
    .map((b) => {
      if (b.type === 'h') return `<h2 class="mm-article__h">${b.text}</h2>`;
      if (b.type === 'quote') return `<blockquote class="mm-article__quote"><p>${b.text}</p></blockquote>`;
      return `<p>${b.text}</p>`;
    })
    .join('\n      ');
}

export function articlesIndex() {
  const body = `
    ${pageHero({
      eyebrow: 'Articles',
      title: 'Article of the Month',
      arabic: 'وَلَقَدْ كَرَّمْنَا بَنِي آدَمَ',
      lead: 'Each month the masjid shares an article for the community. This month: the Last Sermon of Prophet Muhammad (peace be upon him), with a past article on the merits of Sha’ban.',
    })}

    <section class="sl-section" aria-labelledby="articles-title">
      <div class="sl-container">
        <div class="mm-artlist">
          ${ARTICLES.map(
            (a) => `<article class="mm-artcard sl-rise">
            <p class="mm-eyebrow">${a.kicker}</p>
            <h2 class="sl-heading" id="${a.slug}">${a.title}</h2>
            <p class="mm-artcard__byline">${a.author}</p>
            <p class="sl-muted">${a.summary}</p>
            <a class="sl-btn sl-btn--primary sl-btn--md" href="/articles/${a.slug}/">Read the article${icon('arrow', { size: 18 })}</a>
          </article>`
          ).join('\n          ')}
        </div>
      </div>
    </section>`;
  return {
    route: '/articles/',
    title: 'Articles',
    description: 'Article of the Month from Masjid Al Madinah — the Last Sermon of Prophet Muhammad (peace be upon him) and Sha’ban: merits, do’s and don’ts by Mufti Taqi Usmani.',
    body,
  };
}

function articlePage(article) {
  return {
    route: `/articles/${article.slug}/`,
    title: article.shortTitle,
    description: article.summary,
    body: `
    ${pageHero({
      eyebrow: 'Article of the Month',
      title: article.title,
      lead: article.author,
      meta: article.kicker === 'Current article' ? 'Current article' : 'From the archive of articles',
    })}

    <section class="sl-section" aria-label="Article">
      <div class="sl-container">
        <article class="mm-article sl-rise">
          ${renderBody(article)}
        </article>
        <div class="mm-article__footer">
          ${btn('Back to articles', '/articles/', { variant: 'ghost', size: 'sm', iconName: 'arrow' })}
          ${article.slug === 'last-sermon' ? btn('Read Sha’ban article', '/articles/shaban/', { variant: 'primary', size: 'sm', iconName: 'arrow' }) : btn('Read the Last Sermon', '/articles/last-sermon/', { variant: 'primary', size: 'sm', iconName: 'arrow' })}
        </div>
      </div>
    </section>`,
  };
}

export const lastSermon = () => articlePage(ARTICLES.find((a) => a.slug === 'last-sermon'));
export const shaban = () => articlePage(ARTICLES.find((a) => a.slug === 'shaban'));
