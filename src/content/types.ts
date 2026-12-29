import type { Language } from '../i18n/languages';

/** A string (or value) available in every interface language. */
export type Localized<T = string> = Record<Language, T>;

/** Pick the value for the active interface language. */
export function pick<T>(value: Localized<T>, lang: Language): T {
  return value[lang];
}

export const COURSE_IDS = ['python', 'html', 'javascript', 'java', 'csharp', 'cpp'] as const;
export type CourseId = (typeof COURSE_IDS)[number];

export function isCourseId(value: unknown): value is CourseId {
  return typeof value === 'string' && (COURSE_IDS as readonly string[]).includes(value);
}

/** Each unit of the journey is a city on the Silk Road. */
export const CITY_IDS = ['samarkand', 'bukhara', 'khiva', 'namangan', 'tashkent'] as const;
export type CityId = (typeof CITY_IDS)[number];

/** The seven exercise types of the exercise engine. */
export const EXERCISE_TYPES = [
  'choose',
  'fillBlank',
  'orderLines',
  'matchPairs',
  'predictOutput',
  'fixCode',
  'writeCode',
] as const;
export type ExerciseType = (typeof EXERCISE_TYPES)[number];

export interface LessonMeta {
  id: string;
  /** 1-based position inside the unit. */
  index: number;
  title: Localized;
  summary: Localized;
  exerciseCount: number;
  estimatedMinutes: number;
}

export interface UnitMeta {
  id: string;
  /** 1-based unit number, shared across courses (unit 1 is always the first city). */
  index: number;
  city: CityId;
  title: Localized;
  summary: Localized;
  lessons: LessonMeta[];
  /**
   * 'demo'    — unit with authored lessons and playable exercises.
   * 'planned' — the unit is not written yet.
   */
  contentStatus: 'demo' | 'planned';
}

export interface CourseMeta {
  id: CourseId;
  name: Localized;
  blurb: Localized;
  /** Short tile label, e.g. "Py" or "JS". */
  badge: string;
  /** Tile background colour. */
  color: string;
  /** Ink colour used on top of the tile. */
  ink: string;
  /** Unit that the static path preview can show, if any. */
  demoUnitId: string | null;
}

/** One short teaching block inside a lesson intro. */
export interface LessonTeachSection {
  title: Localized;
  body: Localized;
  /** Optional code example (always in English). */
  code?: string;
  /** Optional output of the example. */
  output?: string;
}

/** A common mistake and how to fix it. */
export interface LessonTeachPitfall {
  title: Localized;
  body: Localized;
  /** Code that triggers the mistake. */
  badCode?: string;
  /** Corrected code. */
  goodCode?: string;
}

/** Teaching content shown before the exercises of a lesson. */
export interface LessonTeach {
  /** What the learner will learn in this lesson. */
  goal: Localized;
  /** Short explanation blocks. */
  sections: LessonTeachSection[];
  /** Common mistakes and how to avoid them. */
  pitfalls: LessonTeachPitfall[];
}
