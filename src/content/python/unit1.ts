import type { UnitMeta } from '../types';

/**
 * Python — Unit 1: Samarkand ("First steps").
 *
 * This file holds the unit map (5 lessons × 8 exercises). The exercises
 * themselves live in `unit1.exercises.ts` and are attached to each lesson by
 * its `id`.
 */
export const PYTHON_UNIT_1: UnitMeta = {
  id: 'python-u1',
  index: 1,
  city: 'samarkand',
  title: {
    uz: 'Birinchi qadamlar',
    ru: 'Первые шаги',
    en: 'First steps',
  },
  summary: {
    uz: 'Python bilan tanishuv: matn chiqarish, o‘zgaruvchilar, ma’lumot turlari, kiritish va shartlar.',
    ru: 'Знакомство с Python: вывод текста, переменные, типы данных, ввод и условия.',
    en: 'Meet Python: printing text, variables, data types, input and conditions.',
  },
  contentStatus: 'demo',
  lessons: [
    {
      id: 'python-u1-l1',
      index: 1,
      title: { uz: 'Salom, dunyo!', ru: 'Привет, мир!', en: 'Hello, world!' },
      summary: {
        uz: 'print() bilan birinchi dasturingizni yozing.',
        ru: 'Напишите первую программу с print().',
        en: 'Write your first program with print().',
      },
      exerciseCount: 8,
      estimatedMinutes: 5,
    },
    {
      id: 'python-u1-l2',
      index: 2,
      title: { uz: 'O‘zgaruvchilar', ru: 'Переменные', en: 'Variables' },
      summary: {
        uz: 'Qiymatlarni nom bilan saqlashni o‘rganing.',
        ru: 'Научитесь хранить значения под именами.',
        en: 'Learn to store values under names.',
      },
      exerciseCount: 8,
      estimatedMinutes: 5,
    },
    {
      id: 'python-u1-l3',
      index: 3,
      title: { uz: 'Ma’lumot turlari', ru: 'Типы данных', en: 'Data types' },
      summary: {
        uz: 'Matn, butun son va kasr sonlarni ajrating.',
        ru: 'Различайте строки, целые и дробные числа.',
        en: 'Tell strings, whole numbers and decimals apart.',
      },
      exerciseCount: 8,
      estimatedMinutes: 5,
    },
    {
      id: 'python-u1-l4',
      index: 4,
      title: { uz: 'Kiritish', ru: 'Ввод', en: 'Input' },
      summary: {
        uz: 'input() bilan foydalanuvchidan ma’lumot oling.',
        ru: 'Получайте данные от пользователя с помощью input().',
        en: 'Get data from the user with input().',
      },
      exerciseCount: 8,
      estimatedMinutes: 5,
    },
    {
      id: 'python-u1-l5',
      index: 5,
      title: { uz: 'Shartlar', ru: 'Условия', en: 'Conditions' },
      summary: {
        uz: 'if yordamida dasturga qaror qabul qildiring.',
        ru: 'Научите программу принимать решения с помощью if.',
        en: 'Make your program decide with if.',
      },
      exerciseCount: 8,
      estimatedMinutes: 5,
    },
    {
      id: 'python-u1-l6',
      index: 6,
      title: { uz: 'Mini loyiha', ru: 'Мини-проект', en: 'Mini project' },
      summary: {
        uz: 'O‘tilgan bilimlar bilan kichik dastur yozing.',
        ru: 'Напиши небольшую программу, используя изученное.',
        en: 'Write a small program using what you learned.',
      },
      exerciseCount: 1,
      estimatedMinutes: 10,
    },
  ],
};
