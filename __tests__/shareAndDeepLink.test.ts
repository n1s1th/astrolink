import {SpaceArticle} from '../src/features/articles/types/article.types';
import {
  buildArticleDeepLink,
  buildShareMessage,
  formatPublishedDate,
  parseArticleIdFromDeepLink,
} from '../src/features/articles/utils/shareAndDeepLink';

describe('shareAndDeepLink utilities', () => {
  it('builds a valid astrolink://item/<id> deep link', () => {
    expect(buildArticleDeepLink(30129)).toBe('astrolink://item/30129');
  });

  it('parses valid deep links and rejects invalid URIs', () => {
    expect(parseArticleIdFromDeepLink('astrolink://item/30129')).toBe(30129);
    expect(parseArticleIdFromDeepLink('astrolink://item/42/')).toBe(42);
    expect(parseArticleIdFromDeepLink('astrolink://item/77?ref=share')).toBe(
      77,
    );
    expect(parseArticleIdFromDeepLink('https://example.com/item/42')).toBeNull();
    expect(parseArticleIdFromDeepLink('astrolink://item/abc')).toBeNull();
    expect(parseArticleIdFromDeepLink('astrolink://item/0')).toBeNull();
  });

  it('formats share message with both deep link and web URL', () => {
    const article: SpaceArticle = {
      id: 9876,
      title: 'Starship Orbital Flight Test',
      url: 'https://spacenews.com/starship-test',
      image_url: 'https://spacenews.com/starship.jpg',
      news_site: 'SpaceNews',
      summary: 'Summary text',
      published_at: '2026-12-01T12:00:00Z',
      updated_at: '2026-12-01T12:00:00Z',
      featured: false,
    };

    const message = buildShareMessage(article);
    expect(message).toContain('Starship Orbital Flight Test');
    expect(message).toContain('astrolink://item/9876');
    expect(message).toContain('https://spacenews.com/starship-test');
  });

  it('handles invalid ISO dates gracefully', () => {
    expect(formatPublishedDate('not-a-date')).toBe('Unknown date');
  });
});
