import { useEffect, useSyncExternalStore } from 'react';
import { useAppState, type ThemePreference } from './store';

const DARK_QUERY = '(prefers-color-scheme: dark)';

function systemPrefersDark(): boolean {
  return typeof window !== 'undefined' && window.matchMedia(DARK_QUERY).matches;
}

function subscribeSystemTheme(callback: () => void): () => void {
  const mql = window.matchMedia(DARK_QUERY);
  mql.addEventListener('change', callback);
  return () => mql.removeEventListener('change', callback);
}

/** Tracks the device's dark-mode setting. */
export function useSystemDark(): boolean {
  return useSyncExternalStore(subscribeSystemTheme, systemPrefersDark, () => false);
}

export function resolveTheme(preference: ThemePreference, systemDark: boolean): 'light' | 'dark' {
  if (preference === 'system') return systemDark ? 'dark' : 'light';
  return preference;
}

/** Resolves the active theme preference against the system setting. */
export function useResolvedTheme(): 'light' | 'dark' {
  const preference = useAppState((s) => s.theme);
  const systemDark = useSystemDark();
  return resolveTheme(preference, systemDark);
}

/** Keeps the `dark` class on <html> in sync with the chosen theme. */
export function useApplyTheme(): 'light' | 'dark' {
  const resolved = useResolvedTheme();
  const palette = useAppState((s) => s.palette);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', resolved === 'dark');
    root.style.colorScheme = resolved;
    root.dataset.palette = palette;
  }, [resolved, palette]);

  return resolved;
}
