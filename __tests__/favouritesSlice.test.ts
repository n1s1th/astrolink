import {SpaceArticle} from '../src/features/articles/types/article.types';
import favouritesReducer, {
  clearFavourites,
  hydrateFavourites,
  toggleFavourite,
} from '../src/features/favourites/store/favouritesSlice';

const sampleArticle: SpaceArticle = {
  id: 24501,
  title: 'Artemis Mission Completes Lunar Orbit Milestone',
  url: 'https://example.com/artemis',
  image_url: 'https://example.com/artemis.jpg',
  news_site: 'SpaceNews',
  summary: 'NASA confirms successful orbital burn around the Moon.',
  published_at: '2026-12-10T10:00:00Z',
  updated_at: '2026-12-10T10:30:00Z',
  featured: true,
};

const secondArticle: SpaceArticle = {
  ...sampleArticle,
  id: 24502,
  title: 'James Webb Captures Distant Exoplanet Atmosphere',
};

describe('favouritesSlice', () => {
  it('adds an article when toggled for the first time and removes it on second toggle', () => {
    const initial = {items: [], hydrated: true};

    const afterAdd = favouritesReducer(initial, toggleFavourite(sampleArticle));
    expect(afterAdd.items).toHaveLength(1);
    expect(afterAdd.items[0].id).toBe(24501);

    const afterSecondAdd = favouritesReducer(
      afterAdd,
      toggleFavourite(secondArticle),
    );
    expect(afterSecondAdd.items.map(item => item.id)).toEqual([24502, 24501]);

    const afterRemove = favouritesReducer(
      afterSecondAdd,
      toggleFavourite(sampleArticle),
    );
    expect(afterRemove.items.map(item => item.id)).toEqual([24502]);
  });

  it('hydrates persisted favourites and clears them cleanly', () => {
    const hydrated = favouritesReducer(
      {items: [], hydrated: false},
      hydrateFavourites.fulfilled([sampleArticle], 'requestId'),
    );
    expect(hydrated.hydrated).toBe(true);
    expect(hydrated.items).toHaveLength(1);

    const cleared = favouritesReducer(hydrated, clearFavourites());
    expect(cleared.items).toHaveLength(0);
  });
});
