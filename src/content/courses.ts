import type { CourseId, CourseMeta } from './types';

/** All courses of the product, in the order shown during onboarding. */
export const COURSES: CourseMeta[] = [
  {
    id: 'python',
    name: { uz: 'Python asoslari', ru: 'Основы Python', en: 'Python basics' },
    blurb: {
      uz: 'Dasturlashni noldan boshlash uchun eng qulay til.',
      ru: 'Самый удобный язык, чтобы начать программировать с нуля.',
      en: 'The friendliest language for starting to code from zero.',
    },
    badge: 'Py',
    color: '#3776AB',
    ink: '#FFFFFF',
    demoUnitId: 'python-u1',
  },
  {
    id: 'html',
    name: { uz: 'HTML va CSS asoslari', ru: 'Основы HTML и CSS', en: 'HTML & CSS basics' },
    blurb: {
      uz: 'O‘z veb-sahifangizni yasashni o‘rganing.',
      ru: 'Научитесь собирать свою веб-страницу.',
      en: 'Learn to build your own web page.',
    },
    badge: '</>',
    color: '#D9542B',
    ink: '#FFFFFF',
    demoUnitId: null,
  },
  {
    id: 'javascript',
    name: { uz: 'JavaScript asoslari', ru: 'Основы JavaScript', en: 'JavaScript basics' },
    blurb: {
      uz: 'Veb-sahifalarni jonlantiradigan til.',
      ru: 'Язык, который оживляет веб-страницы.',
      en: 'The language that brings web pages to life.',
    },
    badge: 'JS',
    color: '#F0DB4F',
    ink: '#0D214A',
    demoUnitId: null,
  },
  {
    id: 'java',
    name: { uz: 'Java asoslari', ru: 'Основы Java', en: 'Java basics' },
    blurb: {
      uz: 'Katta loyihalarda ishlatiladigan mustahkam til.',
      ru: 'Надёжный язык для больших проектов.',
      en: 'A solid language used in large projects.',
    },
    badge: 'Ja',
    color: '#B07219',
    ink: '#FFFFFF',
    demoUnitId: null,
  },
  {
    id: 'csharp',
    name: { uz: 'C# asoslari', ru: 'Основы C#', en: 'C# basics' },
    blurb: {
      uz: 'O‘yinlar va ilovalar uchun zamonaviy til.',
      ru: 'Современный язык для игр и приложений.',
      en: 'A modern language for games and apps.',
    },
    badge: 'C#',
    color: '#7B3F9E',
    ink: '#FFFFFF',
    demoUnitId: null,
  },
  {
    id: 'cpp',
    name: { uz: 'C++ asoslari', ru: 'Основы C++', en: 'C++ basics' },
    blurb: {
      uz: 'Tez ishlaydigan dasturlar uchun kuchli til.',
      ru: 'Мощный язык для быстрых программ.',
      en: 'A powerful language for fast programs.',
    },
    badge: 'C++',
    color: '#00599C',
    ink: '#FFFFFF',
    demoUnitId: null,
  },
];

export function getCourse(id: CourseId): CourseMeta {
  const course = COURSES.find((c) => c.id === id);
  // COURSES covers every CourseId, so this never happens at runtime.
  if (!course) throw new Error(`Unknown course: ${id}`);
  return course;
}
