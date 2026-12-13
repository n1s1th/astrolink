import AsyncStorage from '@react-native-async-storage/async-storage';
import {SpaceArticle} from '../../articles/types/article.types';

const FAVOURITES_STORAGE_KEY = '@astrolink/favourites';

export const loadFavourites = async (): Promise<SpaceArticle[]> => {
  try {
    const raw = await AsyncStorage.getItem(FAVOURITES_STORAGE_KEY);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed as SpaceArticle[];
  } catch {
    return [];
  }
};

export const saveFavourites = async (items: SpaceArticle[]): Promise<void> => {
  try {
    await AsyncStorage.setItem(FAVOURITES_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Non-fatal: keep in-memory favourites state
  }
};
