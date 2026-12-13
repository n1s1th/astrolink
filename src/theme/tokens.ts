export type ThemeMode = 'light' | 'dark';

export interface ColorPalette {
  background: string;
  surface: string;
  surfaceElevated: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  primary: string;
  primaryText: string;
  primarySoft: string;
  accent: string;
  border: string;
  danger: string;
  dangerSoft: string;
  success: string;
  successSoft: string;
  favourite: string;
  tabBarBackground: string;
  statusBarStyle: 'dark-content' | 'light-content';
}

export const lightColors: ColorPalette = {
  background: '#F4F6FB',
  surface: '#FFFFFF',
  surfaceElevated: '#EEF2FF',
  textPrimary: '#0F172A',
  textSecondary: '#475569',
  textMuted: '#64748B',
  primary: '#2563EB',
  primaryText: '#FFFFFF',
  primarySoft: '#DBEAFE',
  accent: '#7C3AED',
  border: '#E2E8F0',
  danger: '#DC2626',
  dangerSoft: '#FEE2E2',
  success: '#16A34A',
  successSoft: '#DCFCE7',
  favourite: '#E11D48',
  tabBarBackground: '#FFFFFF',
  statusBarStyle: 'dark-content',
};

export const darkColors: ColorPalette = {
  background: '#070B19',
  surface: '#111827',
  surfaceElevated: '#1E293B',
  textPrimary: '#F8FAFC',
  textSecondary: '#CBD5E1',
  textMuted: '#94A3B8',
  primary: '#60A5FA',
  primaryText: '#070B19',
  primarySoft: '#1E3A5F',
  accent: '#A78BFA',
  border: '#1F2937',
  danger: '#F87171',
  dangerSoft: '#3F1D24',
  success: '#4ADE80',
  successSoft: '#143524',
  favourite: '#FB7185',
  tabBarBackground: '#0D1324',
  statusBarStyle: 'light-content',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

export const radii = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
} as const;

export const typography = {
  hero: {
    fontSize: 28,
    lineHeight: 34,
    fontWeight: '700' as const,
  },
  title: {
    fontSize: 22,
    lineHeight: 28,
    fontWeight: '700' as const,
  },
  subtitle: {
    fontSize: 17,
    lineHeight: 24,
    fontWeight: '600' as const,
  },
  body: {
    fontSize: 15,
    lineHeight: 22,
    fontWeight: '400' as const,
  },
  bodyMedium: {
    fontSize: 15,
    lineHeight: 22,
    fontWeight: '500' as const,
  },
  caption: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '400' as const,
  },
  label: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '600' as const,
    letterSpacing: 0.4,
  },
} as const;

export const touchTarget = {
  minSize: 48,
} as const;

export const getThemeColors = (mode: ThemeMode): ColorPalette =>
  mode === 'dark' ? darkColors : lightColors;
