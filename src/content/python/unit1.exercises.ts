import type { Exercise } from '../../engine/types';
import type { Localized } from '../types';

/**
 * Python — Unit 1: Samarkand. 5 lessons × 8 exercises.
 *
 * Exercise ids follow the lesson id: `python-u1-l1-e1` … `python-u1-l5-e8`.
 * Code stays in English; prompts and hints are localized.
 */

const c = (code: string): Localized<string> => ({ uz: code, ru: code, en: code });

const L1 = 'python-u1-l1';
const L2 = 'python-u1-l2';
const L3 = 'python-u1-l3';
const L4 = 'python-u1-l4';
const L5 = 'python-u1-l5';
const L6 = 'python-u1-l6';

export const PYTHON_UNIT_1_EXERCISES: Exercise[] = [
  /* ------------------------------------------------ Lesson 1: Hello, world! */
  {
    id: `${L1}-e1`,
    lessonId: L1,
    type: 'choose',
    prompt: {
      uz: 'Ekranga matn chiqarish uchun qaysi buyruq ishlatiladi?',
      ru: 'Какая команда выводит текст на экран?',
      en: 'Which command prints text to the screen?',
    },
    hint: {
      uz: 'Buyruq inglizcha «print» — «chop etmoq» degani.',
      ru: 'Команда называется print — «печатать».',
      en: 'The command is called print, as in “to print”.',
    },
    options: [
      { id: 'a', text: c('say("Salom")'), code: true },
      { id: 'b', text: c('print("Salom")'), code: true },
      { id: 'c', text: c('echo("Salom")'), code: true },
      { id: 'd', text: c('write("Salom")'), code: true },
    ],
    correctOptionId: 'b',
  },
  {
    id: `${L1}-e2`,
    lessonId: L1,
    type: 'fillBlank',
    prompt: {
      uz: 'Bo‘sh joyga shunday qiymat qo‘yingki, dastur ekranga «Salom, dunyo!» chiqarsin.',
      ru: 'Вставь в пропуск такое значение, чтобы программа вывела «Salom, dunyo!».',
      en: 'Fill the blank so the program prints “Salom, dunyo!”.',
    },
    hint: {
      uz: 'Matn har doim qo‘shtirnoq ichida yoziladi.',
      ru: 'Текст всегда пишется в кавычках.',
      en: 'Text always goes inside quotes.',
    },
    parts: ['print(', ')'],
    answers: ['"Salom, dunyo!"'],
    bank: ['"Salom, dunyo!"', 'Salom, dunyo!', 'input', '"print"'],
  },
  {
    id: `${L1}-e3`,
    lessonId: L1,
    type: 'choose',
    prompt: {
      uz: 'Qaysi qator ekranga aynan Salom so‘zini chiqaradi?',
      ru: 'Какая строка выведет на экран ровно слово Salom?',
      en: 'Which line prints exactly the word Salom?',
    },
    hint: {
      uz: 'Qo‘shtirnoqsiz Salom — o‘zgaruvchi nomi. Python bunday nomni topa olmaydi.',
      ru: 'Salom без кавычек — имя переменной. Python не найдёт такую переменную.',
      en: 'Without quotes, Salom is a variable name. Python cannot find it.',
    },
    options: [
      { id: 'a', text: c('print(Salom)'), code: true },
      { id: 'b', text: c('print "Salom"'), code: true },
      { id: 'c', text: c('Print("Salom")'), code: true },
      { id: 'd', text: c('print("Salom")'), code: true },
    ],
    correctOptionId: 'd',
  },
  {
    id: `${L1}-e4`,
    lessonId: L1,
    type: 'orderLines',
    prompt: {
      uz: 'Qatorlarni shunday tartiblangki, avval «Salom!», keyin «Xayr!» chiqsin.',
      ru: 'Расставь строки так, чтобы сначала вывелось «Salom!», а потом «Xayr!».',
      en: 'Order the lines so the program prints “Salom!” first and then “Xayr!”.',
    },
    hint: {
      uz: 'Dastur qatorlarni yuqoridan pastga qarab bajaradi.',
      ru: 'Программа выполняет строки сверху вниз.',
      en: 'The program runs lines from top to bottom.',
    },
    lines: ['print("Xayr!")', 'print("Salom!")'],
    correctOrder: [1, 0],
  },
  {
    id: `${L1}-e5`,
    lessonId: L1,
    type: 'predictOutput',
    prompt: {
      uz: 'Bu dastur ekranga nima chiqaradi?',
      ru: 'Что выведет эта программа?',
      en: 'What does this program print?',
    },
    hint: {
      uz: 'print() qo‘shtirnoq ichidagi matnning o‘zini chiqaradi.',
      ru: 'print() выводит сам текст внутри кавычек.',
      en: 'print() outputs the text itself, without the quotes.',
    },
    code: 'print("Qaldirg‘och")',
    acceptedOutputs: ['Qaldirg‘och'],
  },
  {
    id: `${L1}-e6`,
    lessonId: L1,
    type: 'fillBlank',
    prompt: {
      uz: 'Bo‘sh joyga shunday qiymat qo‘yingki, ekranga 5 soni chiqsin.',
      ru: 'Вставь в пропуск такое значение, чтобы на экране появилось число 5.',
      en: 'Fill the blank so the program prints the number 5.',
    },
    hint: {
      uz: 'Son qo‘shtirnoqsiz yoziladi.',
      ru: 'Число пишется без кавычек.',
      en: 'Numbers are written without quotes.',
    },
    parts: ['print(', ')'],
    answers: ['5'],
    bank: ['5', 'besh', 'print', 'input'],
  },
  {
    id: `${L1}-e7`,
    lessonId: L1,
    type: 'fixCode',
    prompt: {
      uz: 'Kodda xato bor: qo‘shtirnoq yopilmagan. Tuzating.',
      ru: 'В коде ошибка: не закрыта кавычка. Исправь её.',
      en: 'There is a bug: a quote is not closed. Fix it.',
    },
    hint: {
      uz: 'Har bir ochilgan qo‘shtirnoq yana bitta qo‘shtirnoq bilan yopilishi kerak.',
      ru: 'Каждая открытая кавычка должна закрываться второй кавычкой.',
      en: 'Every opening quote needs a matching closing quote.',
    },
    brokenCode: 'print("Salom, dunyo!)',
    solution: 'print("Salom, dunyo!")',
  },
  {
    id: `${L1}-e8`,
    lessonId: L1,
    type: 'writeCode',
    prompt: {
      uz: 'Ekranga «Salom, dunyo!» chiqaradigan dastur yozing.',
      ru: 'Напиши программу, которая выводит «Salom, dunyo!».',
      en: 'Write a program that prints “Salom, dunyo!”.',
    },
    hint: {
      uz: 'print() buyrug‘ini qo‘shtirnoq ichidagi matn bilan yozing.',
      ru: 'Напиши команду print() с текстом в кавычках.',
      en: 'Use print() with the text inside quotes.',
    },
    starterCode: '# Kodni shu yerga yozing\n',
    tests: ['output == "Salom, dunyo!"'],
    modelSolution: 'print("Salom, dunyo!")',
  },

  /* ------------------------------------------------ Lesson 2: Variables */
  {
    id: `${L2}-e1`,
    lessonId: L2,
    type: 'choose',
    prompt: {
      uz: 'Qaysi nom o‘zgaruvchi uchun to‘g‘ri yozilgan?',
      ru: 'Какое имя подходит для переменной?',
      en: 'Which name is valid for a variable?',
    },
    hint: {
      uz: 'Nom harf bilan boshlanadi va bo‘sh joy tutmaydi.',
      ru: 'Имя начинается с буквы и не содержит пробелов.',
      en: 'A name starts with a letter and has no spaces.',
    },
    options: [
      { id: 'a', text: c('1yosh'), code: true },
      { id: 'b', text: c('yosh soni'), code: true },
      { id: 'c', text: c('yosh'), code: true },
      { id: 'd', text: c('print'), code: true },
    ],
    correctOptionId: 'c',
  },
  {
    id: `${L2}-e2`,
    lessonId: L2,
    type: 'fillBlank',
    prompt: {
      uz: 'ism o‘zgaruvchisiga Ali ismini saqlang.',
      ru: 'Сохрани имя Ali в переменной ism.',
      en: 'Store the name Ali in the variable ism.',
    },
    hint: {
      uz: 'Matn qo‘shtirnoq ichida saqlanadi.',
      ru: 'Текст хранится в кавычках.',
      en: 'Text is stored inside quotes.',
    },
    parts: ['ism = ', ''],
    answers: ['"Ali"'],
    bank: ['"Ali"', 'Ali', '"ism"', 'print'],
  },
  {
    id: `${L2}-e3`,
    lessonId: L2,
    type: 'predictOutput',
    prompt: {
      uz: 'Bu dastur ekranga nima chiqaradi?',
      ru: 'Что выведет эта программа?',
      en: 'What does this program print?',
    },
    hint: {
      uz: 'print(x) o‘zgaruvchi ichidagi qiymatni chiqaradi.',
      ru: 'print(x) выводит значение, которое хранится в переменной.',
      en: 'print(x) prints the value stored in the variable.',
    },
    code: 'x = 5\nprint(x)',
    acceptedOutputs: ['5'],
  },
  {
    id: `${L2}-e4`,
    lessonId: L2,
    type: 'choose',
    prompt: {
      uz: 'x = 10 qatoridan keyin x ning qiymati nima?',
      ru: 'Какое значение у x после строки x = 10?',
      en: 'What is the value of x after the line x = 10?',
    },
    hint: {
      uz: '= belgisi o‘ngdagi qiymatni chapdagi nomga saqlaydi.',
      ru: 'Знак = сохраняет значение справа в имени слева.',
      en: 'The = sign stores the value on the right under the name on the left.',
    },
    options: [
      { id: 'a', text: c('x'), code: true },
      { id: 'b', text: c('10'), code: true },
      { id: 'c', text: c('"10"'), code: true },
      { id: 'd', text: c('0'), code: true },
    ],
    correctOptionId: 'b',
  },
  {
    id: `${L2}-e5`,
    lessonId: L2,
    type: 'orderLines',
    prompt: {
      uz: 'Qatorlarni shunday tartiblangki, dastur 6 chiqarsin.',
      ru: 'Расставь строки так, чтобы программа вывела 6.',
      en: 'Order the lines so the program prints 6.',
    },
    hint: {
      uz: 'y ni hisoblashdan oldin x ning qiymati ma’lum bo‘lishi kerak.',
      ru: 'До вычисления y значение x уже должно быть известно.',
      en: 'x must have a value before y is calculated.',
    },
    lines: ['print(y)', 'y = x * 3', 'x = 2'],
    correctOrder: [2, 1, 0],
  },
  {
    id: `${L2}-e6`,
    lessonId: L2,
    type: 'fillBlank',
    prompt: {
      uz: 'Bo‘sh joyga o‘zgaruvchini qo‘ying: ekranga «Salom, Zilola» chiqsin.',
      ru: 'Вставь в пропуск переменную, чтобы вывелось «Salom, Zilola».',
      en: 'Put the variable in the blank so the program prints “Salom, Zilola”.',
    },
    hint: {
      uz: 'Qo‘shtirnoqsiz yozilgan nom o‘zgaruvchini bildiradi.',
      ru: 'Имя без кавычек означает переменную.',
      en: 'A name without quotes refers to the variable.',
    },
    parts: ['ism = "Zilola"\nprint("Salom, " + ', ')'],
    answers: ['ism'],
    bank: ['ism', '"ism"', 'Zilola', 'print'],
  },
  {
    id: `${L2}-e7`,
    lessonId: L2,
    type: 'fixCode',
    prompt: {
      uz: 'yosh — butun son, lekin u matnga qo‘shilmoqda. Xatoni tuzating.',
      ru: 'yosh — целое число, но его прибавляют к тексту. Исправь ошибку.',
      en: 'yosh is a whole number, but it is being added to text. Fix the error.',
    },
    hint: {
      uz: 'Sonni str() bilan matnga aylantiring yoki print() ga vergul bilan bering.',
      ru: 'Преобразуй число в текст через str() или передай его в print() через запятую.',
      en: 'Convert the number with str(), or pass it to print() after a comma.',
    },
    brokenCode: 'yosh = 12\nprint("Yoshim: " + yosh)',
    solution: 'yosh = 12\nprint("Yoshim:", yosh)',
  },
  {
    id: `${L2}-e8`,
    lessonId: L2,
    type: 'writeCode',
    prompt: {
      uz: 'a = 7 va b = 5 qiymatlarini saqlang, so‘ng ularning yig‘indisini ekranga chiqaring.',
      ru: 'Сохрани значения a = 7 и b = 5, затем выведи их сумму.',
      en: 'Store a = 7 and b = 5, then print their sum.',
    },
    hint: {
      uz: 'a + b yig‘indini hisoblaydi, print() esa uni ko‘rsatadi.',
      ru: 'a + b вычисляет сумму, а print() показывает её.',
      en: 'a + b calculates the sum, and print() shows it.',
    },
    starterCode: 'a = 7\nb = 5\n# Yig‘indini chiqaring\n',
    tests: ['a == 7', 'b == 5', 'output == "12"'],
    modelSolution: 'a = 7\nb = 5\nprint(a + b)',
  },

  /* ------------------------------------------------ Lesson 3: Data types */
  {
    id: `${L3}-e1`,
    lessonId: L3,
    type: 'choose',
    prompt: {
      uz: 'Qo‘shtirnoq ichidagi Salom qaysi turga tegishli?',
      ru: 'К какому типу относится Salom в кавычках?',
      en: 'Which type does “Salom” in quotes belong to?',
    },
    hint: {
      uz: 'str — string, ya’ni matn degani.',
      ru: 'str — от string, то есть строка.',
      en: 'str stands for string, that is text.',
    },
    options: [
      { id: 'a', text: c('int'), code: true },
      { id: 'b', text: c('str'), code: true },
      { id: 'c', text: c('float'), code: true },
      { id: 'd', text: c('bool'), code: true },
    ],
    correctOptionId: 'b',
  },
  {
    id: `${L3}-e2`,
    lessonId: L3,
    type: 'choose',
    prompt: {
      uz: 'Qaysi qiymat butun son, ya’ni int?',
      ru: 'Какое значение — целое число, то есть int?',
      en: 'Which value is a whole number, an int?',
    },
    hint: {
      uz: 'Butun sonda nuqta va qo‘shtirnoq bo‘lmaydi.',
      ru: 'У целого числа нет точки и кавычек.',
      en: 'A whole number has no decimal point and no quotes.',
    },
    options: [
      { id: 'a', text: c('42'), code: true },
      { id: 'b', text: c('3.14'), code: true },
      { id: 'c', text: c('"42"'), code: true },
      { id: 'd', text: c('True'), code: true },
    ],
    correctOptionId: 'a',
  },
  {
    id: `${L3}-e3`,
    lessonId: L3,
    type: 'matchPairs',
    prompt: {
      uz: 'Qiymatlarni ularning turi bilan moslashtiring.',
      ru: 'Сопоставь значения с их типами.',
      en: 'Match each value with its type.',
    },
    hint: {
      uz: 'True — mantiqiy qiymat: to‘g‘ri yoki xato.',
      ru: 'True — логическое значение: истина или ложь.',
      en: 'True is a truth value: true or false.',
    },
    pairs: [
      {
        id: 'p1',
        left: { uz: '"Salom"', ru: '"Salom"', en: '"Salom"' },
        right: { uz: 'matn (str)', ru: 'строка (str)', en: 'text (str)' },
        code: true,
      },
      {
        id: 'p2',
        left: { uz: '25', ru: '25', en: '25' },
        right: { uz: 'butun son (int)', ru: 'целое число (int)', en: 'whole number (int)' },
        code: true,
      },
      {
        id: 'p3',
        left: { uz: '2.5', ru: '2.5', en: '2.5' },
        right: { uz: 'kasr son (float)', ru: 'дробное число (float)', en: 'decimal number (float)' },
        code: true,
      },
      {
        id: 'p4',
        left: { uz: 'True', ru: 'True', en: 'True' },
        right: { uz: 'mantiqiy qiymat (bool)', ru: 'логическое значение (bool)', en: 'truth value (bool)' },
        code: true,
      },
    ],
  },
  {
    id: `${L3}-e4`,
    lessonId: L3,
    type: 'predictOutput',
    prompt: {
      uz: 'Ikki matn qo‘shilsa, dastur nima chiqaradi?',
      ru: 'Что выведет программа, если сложить две строки?',
      en: 'What does the program print when two texts are added?',
    },
    hint: {
      uz: 'Qo‘shtirnoqli 5 — son emas, matn. Matnlar birlashtiriladi.',
      ru: '5 в кавычках — не число, а строка. Строки склеиваются.',
      en: '“5” in quotes is text, not a number. Texts are joined together.',
    },
    code: 'print("5" + "5")',
    acceptedOutputs: ['55'],
  },
  {
    id: `${L3}-e5`,
    lessonId: L3,
    type: 'fillBlank',
    prompt: {
      uz: 'Sonni matnga aylantiring: ekranga «10 yil» chiqsin.',
      ru: 'Преобразуй число в текст, чтобы вывелось «10 yil».',
      en: 'Convert the number to text so the program prints “10 yil”.',
    },
    hint: {
      uz: 'str() sonni matnga aylantiradi.',
      ru: 'str() превращает число в строку.',
      en: 'str() turns a number into text.',
    },
    parts: ['print(', ' + " yil")'],
    answers: ['str(10)'],
    bank: ['str(10)', '10', 'int(10)', '"10"'],
  },
  {
    id: `${L3}-e6`,
    lessonId: L3,
    type: 'fixCode',
    prompt: {
      uz: 'yosh matn sifatida yozilgan, shuning uchun qo‘shish xato beryapti. Tuzating.',
      ru: 'yosh записан как строка, поэтому сложение даёт ошибку. Исправь.',
      en: 'yosh is stored as text, so adding a number fails. Fix it.',
    },
    hint: {
      uz: 'Qo‘shtirnoqni olib tashlang yoki int(yosh) dan foydalaning.',
      ru: 'Убери кавычки или используй int(yosh).',
      en: 'Remove the quotes, or use int(yosh).',
    },
    brokenCode: 'yosh = "12"\nprint(yosh + 5)',
    solution: 'yosh = 12\nprint(yosh + 5)',
  },
  {
    id: `${L3}-e7`,
    lessonId: L3,
    type: 'orderLines',
    prompt: {
      uz: 'Qatorlarni shunday tartiblangki, dastur narx va dona ko‘paytmasini chiqarsin.',
      ru: 'Расставь строки так, чтобы программа вывела произведение narx и dona.',
      en: 'Order the lines so the program prints the product of narx and dona.',
    },
    hint: {
      uz: 'Avval ikkala qiymat ham ma’lum bo‘lishi kerak, keyin ularni ko‘paytirish mumkin.',
      ru: 'Сначала должны быть известны оба значения, потом их можно умножить.',
      en: 'Both values must be known before they can be multiplied.',
    },
    lines: ['print(narx * dona)', 'dona = 2', 'narx = 12.5'],
    correctOrder: [2, 1, 0],
  },
  {
    id: `${L3}-e8`,
    lessonId: L3,
    type: 'writeCode',
    prompt: {
      uz: 'son = 25 qilib saqlang. str() yordamida «Yosh: 25» matnini ekranga chiqaring.',
      ru: 'Сохрани son = 25. С помощью str() выведи текст «Yosh: 25».',
      en: 'Store son = 25. Use str() to print the text “Yosh: 25”.',
    },
    hint: {
      uz: '«Yosh: » matni bilan str(son) ni + orqali birlashtiring.',
      ru: 'Соедини текст «Yosh: » и str(son) через +.',
      en: 'Join the text “Yosh: ” and str(son) with +.',
    },
    starterCode: 'son = 25\n# «Yosh: » va sonni birlashtirib chiqaring\n',
    tests: ['son == 25', 'output == "Yosh: 25"'],
    modelSolution: 'son = 25\nprint("Yosh: " + str(son))',
  },

  /* ------------------------------------------------ Lesson 4: Input */
  {
    id: `${L4}-e1`,
    lessonId: L4,
    type: 'choose',
    prompt: {
      uz: 'Foydalanuvchidan ma’lumot olish uchun qaysi funksiya ishlatiladi?',
      ru: 'Какая функция получает данные от пользователя?',
      en: 'Which function gets data from the user?',
    },
    hint: {
      uz: 'input inglizcha «kiritish» degani.',
      ru: 'input по-английски значит «ввод».',
      en: 'input means what the user types in.',
    },
    options: [
      { id: 'a', text: c('get()'), code: true },
      { id: 'b', text: c('read()'), code: true },
      { id: 'c', text: c('print()'), code: true },
      { id: 'd', text: c('input()'), code: true },
    ],
    correctOptionId: 'd',
  },
  {
    id: `${L4}-e2`,
    lessonId: L4,
    type: 'choose',
    prompt: {
      uz: 'input() har doim qanday turdagi qiymat qaytaradi?',
      ru: 'Значение какого типа всегда возвращает input()?',
      en: 'Which type of value does input() always return?',
    },
    hint: {
      uz: 'Foydalanuvchi nima yozsa ham, u matn bo‘lib qaytadi.',
      ru: 'Что бы ни ввёл пользователь, возвращается строка.',
      en: 'Whatever the user types comes back as text.',
    },
    options: [
      { id: 'a', text: c('int'), code: true },
      { id: 'b', text: c('float'), code: true },
      { id: 'c', text: c('str'), code: true },
      { id: 'd', text: c('bool'), code: true },
    ],
    correctOptionId: 'c',
  },
  {
    id: `${L4}-e3`,
    lessonId: L4,
    type: 'fillBlank',
    prompt: {
      uz: 'Foydalanuvchidan ismini «Ismingiz: » so‘rovi bilan so‘rang.',
      ru: 'Спроси у пользователя имя с подсказкой «Ismingiz: ».',
      en: 'Ask the user for their name with the prompt “Ismingiz: ”.',
    },
    hint: {
      uz: 'So‘rov matni qo‘shtirnoq ichida, ikki nuqtadan keyin bo‘sh joy qoldiriladi.',
      ru: 'Текст подсказки — в кавычках, после двоеточия нужен пробел.',
      en: 'The prompt text goes in quotes, with a space after the colon.',
    },
    parts: ['ism = input(', ')'],
    answers: ['"Ismingiz: "'],
    bank: ['"Ismingiz: "', 'Ismingiz', 'print', '"ism"'],
  },
  {
    id: `${L4}-e4`,
    lessonId: L4,
    type: 'predictOutput',
    prompt: {
      uz: 'Foydalanuvchi Ali deb yozdi. Dastur nima chiqaradi?',
      ru: 'Пользователь ввёл Ali. Что выведет программа?',
      en: 'The user typed Ali. What does the program print?',
    },
    hint: {
      uz: 'input() qiymatni ism o‘zgaruvchisiga saqlaydi.',
      ru: 'input() сохраняет введённое значение в переменной ism.',
      en: 'input() stores the typed value in the variable ism.',
    },
    code: 'ism = input()\nprint("Salom, " + ism)',
    stdin: 'Ali',
    acceptedOutputs: ['Salom, Ali'],
  },
  {
    id: `${L4}-e5`,
    lessonId: L4,
    type: 'orderLines',
    prompt: {
      uz: 'Tartiblang: avval ism so‘ralsin, keyin salomlashilsin va oxirida «Xush kelibsiz!» chiqsin.',
      ru: 'Расставь порядок: сначала спросить имя, потом поздороваться и в конце вывести «Xush kelibsiz!».',
      en: 'Order the lines: ask for the name first, then greet, and print “Xush kelibsiz!” last.',
    },
    hint: {
      uz: 'Salomlashish uchun ism allaqachon ma’lum bo‘lishi kerak.',
      ru: 'Для приветствия имя уже должно быть известно.',
      en: 'The name must be known before the greeting.',
    },
    lines: ['print("Xush kelibsiz!")', 'ism = input("Ismingiz: ")', 'print("Salom, " + ism)'],
    correctOrder: [1, 2, 0],
  },
  {
    id: `${L4}-e6`,
    lessonId: L4,
    type: 'predictOutput',
    prompt: {
      uz: 'Foydalanuvchi 12 deb yozdi. Dastur nima chiqaradi?',
      ru: 'Пользователь ввёл 12. Что выведет программа?',
      en: 'The user typed 12. What does the program print?',
    },
    hint: {
      uz: 'int() matnni butun songa aylantiradi, shundan keyin qo‘shish mumkin.',
      ru: 'int() превращает строку в целое число, после этого можно складывать.',
      en: 'int() turns the text into a whole number; after that you can add.',
    },
    code: 'yosh = int(input())\nprint(yosh + 1)',
    stdin: '12',
    acceptedOutputs: ['13'],
  },
  {
    id: `${L4}-e7`,
    lessonId: L4,
    type: 'fixCode',
    prompt: {
      uz: 'input() matn qaytaradi, shuning uchun yosh + 5 xato beryapti. Tuzating.',
      ru: 'input() возвращает строку, поэтому yosh + 5 даёт ошибку. Исправь.',
      en: 'input() returns text, so yosh + 5 fails. Fix it.',
    },
    hint: {
      uz: 'input() natijasini int() ichiga oling.',
      ru: 'Оберни результат input() в int().',
      en: 'Wrap the result of input() in int().',
    },
    brokenCode: 'yosh = input()\nprint(yosh + 5)',
    solution: 'yosh = int(input())\nprint(yosh + 5)',
    stdin: '12',
  },
  {
    id: `${L4}-e8`,
    lessonId: L4,
    type: 'writeCode',
    prompt: {
      uz: 'Foydalanuvchidan yoshini so‘rang va ekranga «Sizga {yosh} yosh» matnini chiqaring.',
      ru: 'Спроси у пользователя возраст и выведи текст «Sizga {yosh} yosh».',
      en: 'Ask the user for their age and print “Sizga {yosh} yosh”.',
    },
    hint: {
      uz: 'Sonni str() bilan matnga aylantirib, bo‘laklarni + orqali birlashtiring.',
      ru: 'Преобразуй число в строку через str() и соедини части через +.',
      en: 'Turn the number into text with str() and join the parts with +.',
    },
    starterCode: 'yosh = int(input())\n# Natijani chiqaring\n',
    stdin: '12',
    tests: ['output == "Sizga 12 yosh"'],
    modelSolution: 'yosh = int(input())\nprint("Sizga " + str(yosh) + " yosh")',
  },

  /* ------------------------------------------------ Lesson 5: Conditions */
  {
    id: `${L5}-e1`,
    lessonId: L5,
    type: 'choose',
    prompt: {
      uz: 'Qaysi operator «teng emas» ma’nosini bildiradi?',
      ru: 'Какой оператор означает «не равно»?',
      en: 'Which operator means “not equal”?',
    },
    hint: {
      uz: '== — teng, != — teng emas.',
      ru: '== — равно, != — не равно.',
      en: '== means equal, != means not equal.',
    },
    options: [
      { id: 'a', text: c('='), code: true },
      { id: 'b', text: c('=='), code: true },
      { id: 'c', text: c('!='), code: true },
      { id: 'd', text: c('><'), code: true },
    ],
    correctOptionId: 'c',
  },
  {
    id: `${L5}-e2`,
    lessonId: L5,
    type: 'choose',
    prompt: {
      uz: 'if blokidagi kod qachon bajariladi?',
      ru: 'Когда выполняется код внутри блока if?',
      en: 'When does the code inside an if block run?',
    },
    hint: {
      uz: 'if — «agar» degani. Kod faqat shart bajarilganda ishlaydi.',
      ru: 'if значит «если». Код работает, только когда условие выполнено.',
      en: 'if means “if only”. The code runs only when the condition holds.',
    },
    options: [
      { id: 'a', text: { uz: 'Shart to‘g‘ri bo‘lganda', ru: 'Когда условие верно', en: 'When the condition is true' } },
      { id: 'b', text: { uz: 'Shart xato bo‘lganda', ru: 'Когда условие неверно', en: 'When the condition is false' } },
      { id: 'c', text: { uz: 'Har doim', ru: 'Всегда', en: 'Always' } },
      { id: 'd', text: { uz: 'Hech qachon', ru: 'Никогда', en: 'Never' } },
    ],
    correctOptionId: 'a',
  },
  {
    id: `${L5}-e3`,
    lessonId: L5,
    type: 'fillBlank',
    prompt: {
      uz: 'yosh 18 yoki undan katta bo‘lsa «Katta» chiqsin.',
      ru: 'Если yosh больше или равно 18, должно вывестись «Katta».',
      en: 'If yosh is 18 or more, the program should print “Katta”.',
    },
    hint: {
      uz: '«katta yoki teng» — >= belgisi.',
      ru: '«больше или равно» — это знак >=.',
      en: '“Greater than or equal” is the >= sign.',
    },
    parts: ['if yosh ', ' 18:\n    print("Katta")\nelse:\n    print("Kichik")'],
    answers: ['>='],
    bank: ['>=', '<=', '==', '='],
  },
  {
    id: `${L5}-e4`,
    lessonId: L5,
    type: 'predictOutput',
    prompt: {
      uz: 'Bu dastur ekranga nima chiqaradi?',
      ru: 'Что выведет эта программа?',
      en: 'What does this program print?',
    },
    hint: {
      uz: '5 soni 3 dan katta, shuning uchun if bloki bajariladi.',
      ru: '5 больше 3, поэтому выполняется блок if.',
      en: '5 is greater than 3, so the if block runs.',
    },
    code: 'x = 5\nif x > 3:\n    print("Katta")\nelse:\n    print("Kichik")',
    acceptedOutputs: ['Katta'],
  },
  {
    id: `${L5}-e5`,
    lessonId: L5,
    type: 'orderLines',
    prompt: {
      uz: 'Tartiblang: yosh 18 dan kichik bo‘lsa «Bolalar», aks holda «Kattalar» chiqsin.',
      ru: 'Расставь строки: если yosh меньше 18, вывести «Bolalar», иначе «Kattalar».',
      en: 'Order the lines: if yosh is under 18 print “Bolalar”, otherwise print “Kattalar”.',
    },
    hint: {
      uz: 'if qatori va uning ichidagi print birga turadi, else esa pastda.',
      ru: 'Строка if и её print идут вместе, а else — ниже.',
      en: 'The if line and its print go together; else comes after them.',
    },
    lines: ['else:', '    print("Kattalar")', 'if yosh >= 18:', '    print("Bolalar")'],
    correctOrder: [2, 1, 0, 3],
  },
  {
    id: `${L5}-e6`,
    lessonId: L5,
    type: 'matchPairs',
    prompt: {
      uz: 'Operatorlarni ma’nolari bilan moslashtiring.',
      ru: 'Сопоставь операторы с их значением.',
      en: 'Match each operator with its meaning.',
    },
    hint: {
      uz: 'Belgining uchi katta tomonni ko‘rsatadi: > katta, < kichik.',
      ru: 'Открытая сторона знака смотрит на большее: > больше, < меньше.',
      en: 'The open side of the sign faces the larger value: > greater, < less.',
    },
    pairs: [
      {
        id: 'm1',
        left: { uz: '==', ru: '==', en: '==' },
        right: { uz: 'teng', ru: 'равно', en: 'equal to' },
        code: true,
      },
      {
        id: 'm2',
        left: { uz: '!=', ru: '!=', en: '!=' },
        right: { uz: 'teng emas', ru: 'не равно', en: 'not equal to' },
        code: true,
      },
      {
        id: 'm3',
        left: { uz: '>=', ru: '>=', en: '>=' },
        right: { uz: 'katta yoki teng', ru: 'больше или равно', en: 'greater than or equal to' },
        code: true,
      },
      {
        id: 'm4',
        left: { uz: '<=', ru: '<=', en: '<=' },
        right: { uz: 'kichik yoki teng', ru: 'меньше или равно', en: 'less than or equal to' },
        code: true,
      },
    ],
  },
  {
    id: `${L5}-e7`,
    lessonId: L5,
    type: 'fixCode',
    prompt: {
      uz: 'if qatorida ikki nuqta unutilgan. Xatoni tuzating.',
      ru: 'В строке if забыли двоеточие. Исправь ошибку.',
      en: 'The if line is missing its colon. Fix the error.',
    },
    hint: {
      uz: 'Shartdan keyin : qo‘yiladi.',
      ru: 'После условия ставится :.',
      en: 'A colon : goes after the condition.',
    },
    brokenCode: 'yosh = 20\nif yosh > 18\n    print("Katta")',
    solution: 'yosh = 20\nif yosh > 18:\n    print("Katta")',
  },
  {
    id: `${L5}-e8`,
    lessonId: L5,
    type: 'writeCode',
    prompt: {
      uz: 'son = 10 qilib saqlang. Agar son 5 dan katta bo‘lsa, ekranga «Katta» chiqaring.',
      ru: 'Сохрани son = 10. Если son больше 5, выведи «Katta».',
      en: 'Store son = 10. If son is greater than 5, print “Katta”.',
    },
    hint: {
      uz: 'if son > 5: qatoridan keyin print qatori 4 bo‘sh joy bilan yoziladi.',
      ru: 'После строки if son > 5: строку print пишут с отступом в 4 пробела.',
      en: 'After the line if son > 5:, write the print line indented by four spaces.',
    },
    starterCode: 'son = 10\n# if bilan tekshiring\n',
    tests: ['son == 10', 'output == "Katta"'],
    modelSolution: 'son = 10\nif son > 5:\n    print("Katta")',
  },

  /* ------------------------------------------------ Lesson 6: Mini project */
  {
    id: `${L6}-e1`,
    lessonId: L6,
    type: 'writeCode',
    prompt: {
      uz: 'Mini loyiha: foydalanuvchidan ismini va yoshini so‘rang, so‘ng «Salom, {ism}! Sizga {yosh} yosh» chiqaring.',
      ru: 'Мини-проект: спроси имя и возраст, затем выведи «Salom, {ism}! Sizga {yosh} yosh».',
      en: 'Mini project: ask for the name and age, then print “Salom, {ism}! Sizga {yosh} yosh”.',
    },
    hint: {
      uz: 'input() dan ikki marta foydalaning va natijani + bilan birlashtiring.',
      ru: 'Используй input() дважды и соедини результат через +.',
      en: 'Use input() twice and join the result with +.',
    },
    starterCode: 'ism = input()\nyosh = int(input())\n# Natijani chiqaring\n',
    stdin: 'Ali\n12',
    tests: ['output == "Salom, Ali! Sizga 12 yosh"'],
    modelSolution: 'ism = input()\nyosh = int(input())\nprint("Salom, " + ism + "! Sizga " + str(yosh) + " yosh")',
  },
];
