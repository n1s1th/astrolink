import {Share} from 'react-native';
import {SpaceArticle} from '../types/article.types';

export const APP_SCHEME = 'astrolink';

export const buildArticleDeepLink = (itemId: number): string => {
  return `${APP_SCHEME}://item/${itemId}`;
};

export const parseArticleIdFromDeepLink = (url: string): number | null => {
  if (!url) {
    return null;
  }
  const match = url.trim().match(/^astrolink:\/\/item\/(\d+)(?:\/|\?.*)?$/i);
  if (!match) {
    return null;
  }
  const parsed = Number(match[1]);
  return Number.isSafeInteger(parsed) && parsed > 0 ? parsed : null;
};

export const buildShareMessage = (article: SpaceArticle): string => {
  const deepLink = buildArticleDeepLink(article.id);
  return `${article.title}\n\nOpen directly in AstroLink: ${deepLink}\nRead online: ${article.url}`;
};

export const shareArticle = async (article: SpaceArticle): Promise<void> => {
  const deepLink = buildArticleDeepLink(article.id);
  await Share.share({
    title: article.title,
    message: buildShareMessage(article),
    url: deepLink,
  });
};

export const formatPublishedDate = (isoDate: string): string => {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) {
    return 'Unknown date';
  }
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};
