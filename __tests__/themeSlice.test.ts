import themeReducer, {
  hydrateTheme,
  setThemeMode,
  toggleThemeAndPersist,
} from '../src/features/settings/store/themeSlice';

describe('themeSlice', () => {
  it('updates theme mode explicitly via setThemeMode', () => {
    const state = themeReducer(
      {mode: 'dark', hydrated: true},
      setThemeMode('light'),
    );
    expect(state.mode).toBe('light');
  });

  it('hydrates stored theme preference and handles toggle persistence', () => {
    const hydrated = themeReducer(
      {mode: 'dark', hydrated: false},
      hydrateTheme.fulfilled('light', 'req-1'),
    );
    expect(hydrated.mode).toBe('light');
    expect(hydrated.hydrated).toBe(true);

    const toggled = themeReducer(
      hydrated,
      toggleThemeAndPersist.fulfilled('dark', 'req-2'),
    );
    expect(toggled.mode).toBe('dark');
  });
});
