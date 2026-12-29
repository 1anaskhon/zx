import type { Exercise } from '../engine/types';
import { CITIES } from './cities';
import { getCourse } from './courses';
import { PYTHON_UNIT_1 } from './python/unit1';
import { PYTHON_UNIT_1_EXERCISES } from './python/unit1.exercises';
import {
  CITY_IDS,
  type CityId,
  type CourseId,
  type LessonMeta,
  type Localized,
  type UnitMeta,
} from './types';

export { CITIES } from './cities';
export { COURSES, getCourse } from './courses';
export { PYTHON_UNIT_1 } from './python/unit1';
export { getLessonTeach } from './python/unit1.teach';
export type { LessonTeach } from './types';
export * from './types';

/** Units that have lessons and exercises. */
const UNITS: Record<string, UnitMeta> = {
  [PYTHON_UNIT_1.id]: PYTHON_UNIT_1,
};

/** The demo unit (5 lessons) for a course, or null when the course has no content yet. */
export function getDemoUnit(courseId: CourseId): UnitMeta | null {
  const unitId = getCourse(courseId).demoUnitId;
  return unitId ? (UNITS[unitId] ?? null) : null;
}

/* Exercises grouped by lesson id, built once from the authored content. */
const LESSON_EXERCISES: Record<string, Exercise[]> = {};
for (const exercise of PYTHON_UNIT_1_EXERCISES) {
  (LESSON_EXERCISES[exercise.lessonId] ??= []).push(exercise);
}

/** Exercises of a lesson, in authoring order. Empty when the lesson has none. */
export function getLessonExercises(lessonId: string): Exercise[] {
  return LESSON_EXERCISES[lessonId] ?? [];
}

export interface LessonContext {
  unit: UnitMeta;
  lesson: LessonMeta;
}

/** Unit and lesson metadata for a lesson id, or null when the lesson does not exist. */
export function getLessonContext(lessonId: string): LessonContext | null {
  for (const unit of Object.values(UNITS)) {
    const lesson = unit.lessons.find((item) => item.id === lessonId);
    if (lesson) return { unit, lesson };
  }
  return null;
}

/**
 * A mixed practice set: `count` exercises drawn from the finished lessons.
 * Returns an empty list when no lesson has been finished yet.
 */
export function getPracticeExercises(lessonIds: readonly string[], count = 6): Exercise[] {
  const pool = lessonIds.flatMap((id) => LESSON_EXERCISES[id] ?? []);
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, Math.min(count, pool.length));
}

export interface UpcomingStop {
  unitIndex: number;
  city: CityId;
}

/** Cities that come after the given unit. Unit 1 is Samarkand, unit 2 Bukhara, and so on. */
export function getUpcomingStops(afterUnitIndex: number): UpcomingStop[] {
  return CITY_IDS.slice(afterUnitIndex).map((city, i) => ({
    unitIndex: afterUnitIndex + 1 + i,
    city,
  }));
}

export function cityName(city: CityId): Localized {
  return CITIES[city].name;
}
