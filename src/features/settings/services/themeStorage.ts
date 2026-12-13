import AsyncStorage from '@react-native-async-storage/async-storage';
import {ThemeMode} from '../../../theme/tokens';

const THEME_STORAGE_KEY = '@astrolink/theme_mode';

export const loadThemeMode = async (): Promise<ThemeMode | null> => {
  try {
    const value = await AsyncStorage.getItem(THEME_STORAGE_KEY);
    if (value === 'light' || value === 'dark') {
      return value;
    }
    return null;
  } catch {
    return null;
  }
};

export const saveThemeMode = async (mode: ThemeMode): Promise<void> => {
  try {
    await AsyncStorage.setItem(THEME_STORAGE_KEY, mode);
  } catch {
    // Non-fatal: theme preference falls back to in-memory state
  }
};
