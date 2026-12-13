import {useAppSelector} from '../store/hooks';
import {ColorPalette, getThemeColors, ThemeMode} from './tokens';

export interface ActiveTheme {
  mode: ThemeMode;
  isDark: boolean;
  colors: ColorPalette;
}

export const useTheme = (): ActiveTheme => {
  const mode = useAppSelector(state => state.theme.mode);
  return {
    mode,
    isDark: mode === 'dark',
    colors: getThemeColors(mode),
  };
};
