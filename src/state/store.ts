import { useSyncExternalStore } from 'react';
import { isCourseId, type CourseId } from '../content/types';
import { DEFAULT_LANGUAGE, isLanguage, type Language } from '../i18n/languages';
import { readJson, writeJson } from '../lib/storage';

export type ThemePreference = 'light' | 'dark' | 'system';
export type Palette = 'turquoise' | 'gold' | 'lapis';
export type ExperienceLevel = 'beginner' | 'some' | 'confident';
export type DailyGoal = 5 | 10 | 15;

export const DAILY_GOALS: readonly DailyGoal[] = [5, 10, 15];
export const EXPERIENCE_LEVELS: readonly ExperienceLevel[] = ['beginner', 'some', 'confident'];
export const THEME_PREFERENCES: readonly ThemePreference[] = ['light', 'dark', 'system'];
export const PALETTES: readonly Palette[] = ['turquoise', 'gold', 'lapis'];

/**
 * Everything Phase 1 knows about the learner. It is persisted to localStorage
 * under `swallow.state.v1`. Later phases add progress, streaks, coins and the
 * account here; Supabase sync will only read and write this object.
 */
export interface PersistedState {
  version: 1;
  onboarded: boolean;
  language: Language;
  courseId: CourseId;
  experienceLevel: ExperienceLevel | null;
  dailyGoalMinutes: DailyGoal | null;
  theme: ThemePreference;
  palette: Palette;
}

const STORAGE_KEY = 'state.v1';

const DEFAULT_STATE: PersistedState = {
  version: 1,
  onboarded: false,
  language: DEFAULT_LANGUAGE,
  courseId: 'python',
  experienceLevel: null,
  dailyGoalMinutes: null,
  theme: 'system',
  palette: 'turquoise',
};

function isDailyGoal(value: unknown): value is DailyGoal {
  return value === 5 || value === 10 || value === 15;
}

function isExperienceLevel(value: unknown): value is ExperienceLevel {
  return value === 'beginner' || value === 'some' || value === 'confident';
}

function isThemePreference(value: unknown): value is ThemePreference {
  return value === 'light' || value === 'dark' || value === 'system';
}

function isPalette(value: unknown): value is Palette {
  return value === 'turquoise' || value === 'gold' || value === 'lapis';
}

function sanitize(raw: unknown): PersistedState {
  if (typeof raw !== 'object' || raw === null) return DEFAULT_STATE;
  const r = raw as Record<string, unknown>;
  return {
    version: 1,
    onboarded: r.onboarded === true,
    language: isLanguage(r.language) ? r.language : DEFAULT_STATE.language,
    courseId: isCourseId(r.courseId) ? r.courseId : DEFAULT_STATE.courseId,
    experienceLevel: isExperienceLevel(r.experienceLevel) ? r.experienceLevel : null,
    dailyGoalMinutes: isDailyGoal(r.dailyGoalMinutes) ? r.dailyGoalMinutes : null,
    theme: isThemePreference(r.theme) ? r.theme : DEFAULT_STATE.theme,
    palette: isPalette(r.palette) ? r.palette : DEFAULT_STATE.palette,
  };
}

function loadState(): PersistedState {
  return sanitize(readJson<unknown>(STORAGE_KEY, null));
}

let state: PersistedState = loadState();
const listeners = new Set<() => void>();

function emit(): void {
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function update(patch: Partial<PersistedState>): void {
  state = { ...state, ...patch };
  writeJson(STORAGE_KEY, state);
  emit();
}

/** Read a slice of the store. Selectors must return stable, comparable values. */
export function useAppState<T>(selector: (s: PersistedState) => T): T {
  return useSyncExternalStore(
    subscribe,
    () => selector(state),
    () => selector(DEFAULT_STATE),
  );
}

export function getState(): PersistedState {
  return state;
}

export const actions = {
  setLanguage(language: Language): void {
    update({ language });
  },
  setCourse(courseId: CourseId): void {
    update({ courseId });
  },
  setExperienceLevel(experienceLevel: ExperienceLevel): void {
    update({ experienceLevel });
  },
  setDailyGoal(dailyGoalMinutes: DailyGoal): void {
    update({ dailyGoalMinutes });
  },
  setTheme(theme: ThemePreference): void {
    update({ theme });
  },
  setPalette(palette: Palette): void {
    update({ palette });
  },
  completeOnboarding(): void {
    update({ onboarded: true });
  },
};
