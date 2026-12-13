export interface ArticleAuthor {
  name: string;
}

export interface ArticleLaunch {
  launch_id: string;
  provider: string;
}

export interface ArticleEvent {
  event_id: number;
  provider: string;
}

export interface SpaceArticle {
  id: number;
  title: string;
  authors?: ArticleAuthor[];
  url: string;
  image_url: string;
  news_site: string;
  summary: string;
  published_at: string;
  updated_at: string;
  featured: boolean;
  launches?: ArticleLaunch[];
  events?: ArticleEvent[];
}

export interface SpaceArticlesResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: SpaceArticle[];
}
