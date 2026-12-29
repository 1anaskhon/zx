import { useSyncExternalStore } from 'react';
import { readJson, writeJson } from '../lib/storage';

/** Per-lesson attempt statistics. */
export interface LessonAnalytics {
  lessonId: string;
  attempts: number;
  correct: number;
  total: number;
  lastAt: number;
}

interface AnalyticsState {
  version: 1;
  lessons: Record<string, LessonAnalytics>;
}

const STORAGE_KEY = 'analytics.v1';

function emptyState(): AnalyticsState {
  return { version: 1, lessons: {} };
}

function sanitize(raw: unknown): AnalyticsState {
  if (typeof raw !== 'object' || raw === null) return emptyState();
  const r = raw as Record<string, unknown>;
  const lessons: Record<string, LessonAnalytics> = {};
  if (typeof r.lessons === 'object' && r.lessons !== null) {
    for (const [id, value] of Object.entries(r.lessons as Record<string, unknown>)) {
      if (typeof value !== 'object' || value === null) continue;
      const v = value as Record<string, unknown>;
      if (
        typeof v.attempts === 'number' &&
        typeof v.correct === 'number' &&
        typeof v.total === 'number' &&
        typeof v.lastAt === 'number'
      ) {
        lessons[id] = {
          lessonId: id,
          attempts: Math.max(0, Math.floor(v.attempts)),
          correct: Math.max(0, Math.floor(v.correct)),
          total: Math.max(0, Math.floor(v.total)),
          lastAt: v.lastAt,
        };
      }
    }
  }
  return { version: 1, lessons };
}

let state: AnalyticsState = sanitize(readJson<unknown>(STORAGE_KEY, null));
const listeners = new Set<() => void>();

function emit(): void {
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function commit(next: AnalyticsState): void {
  state = next;
  writeJson(STORAGE_KEY, next);
  emit();
}

export function useAnalytics<T>(selector: (s: AnalyticsState) => T): T {
  return useSyncExternalStore(
    subscribe,
    () => selector(state),
    () => selector(emptyState()),
  );
}

/** Record one finished lesson for analytics. */
export function recordLessonAttempt(lessonId: string, correct: number, total: number): void {
  const previous = state.lessons[lessonId];
  commit({
    ...state,
    lessons: {
      ...state.lessons,
      [lessonId]: {
        lessonId,
        attempts: (previous?.attempts ?? 0) + 1,
        correct: (previous?.correct ?? 0) + correct,
        total: (previous?.total ?? 0) + total,
        lastAt: Date.now(),
      },
    },
  });
}

/** Lessons sorted by accuracy ascending (hardest first). */
export function hardestLessons(limit = 3): LessonAnalytics[] {
  return Object.values(state.lessons)
    .filter((item) => item.total > 0)
    .map((item) => ({ ...item, accuracy: item.correct / item.total }))
    .sort((a, b) => a.accuracy - b.accuracy || b.attempts - a.attempts)
    .slice(0, limit);
}

export function resetAnalytics(): void {
  commit(emptyState());
}