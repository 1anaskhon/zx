import type { LessonTeach } from '../types';
import type { Localized } from '../types';

const L = <T>(uz: T, ru: T, en: T): Localized<T> => ({ uz, ru, en });

export const PYTHON_UNIT_1_TEACH: Record<string, LessonTeach> = {
  'python-u1-l1': {
    goal: L(
      'print() buyrug‘i yordamida ekranga matn va son chiqarishni o‘rganasiz.',
      'Вы научитесь выводить текст и числа на экран с помощью команды print().',
      'You will learn to print text and numbers to the screen with print().',
    ),
    sections: [
      {
        title: L('print() nima qiladi?', 'Что делает print()?', 'What does print() do?'),
        body: L(
          'print() — dasturning natijasini ekranga chiqaradi. Qavs ichiga yozgan narsangiz ekranda ko‘rinadi.',
          'print() выводит результат программы на экран. Всё, что вы напишете в скобках, появится на экране.',
          'print() shows the result of your program on the screen. Whatever you put in the parentheses appears on the screen.',
        ),
        code: 'print("Salom, dunyo!")',
        output: 'Salom, dunyo!',
      },
      {
        title: L('Matn qo‘shtirnoq ichida', 'Текст в кавычках', 'Text inside quotes'),
        body: L(
          'Matn har doim qo‘shtirnoq ichida yoziladi. Qo‘shtirnoqsiz yozilgan so‘z Python uchun o‘zgaruvchi nomi bo‘ladi.',
          'Текст всегда пишется в кавычках. Слово без кавычек Python воспринимает как имя переменной.',
          'Text always goes inside quotes. A word without quotes is treated by Python as a variable name.',
        ),
        code: 'print("Salom")   # to‘g‘ri\nprint(Salom)     # xato: NameError',
        output: 'Salom',
      },
      {
        title: L('Son qo‘shtirnoqsiz', 'Число без кавычек', 'Numbers without quotes'),
        body: L(
          'Sonlar qo‘shtirnoqsiz yoziladi. Python ularni son sifatida hisoblaydi.',
          'Числа пишутся без кавычек. Python считает их числами.',
          'Numbers are written without quotes. Python treats them as numbers.',
        ),
        code: 'print(5)\nprint(2 + 3)',
        output: '5\n5',
      },
      {
        title: L('Bir nechta qiymat', 'Несколько значений', 'Several values'),
        body: L(
          'print() ga vergul bilan bir nechta qiymat bersangiz, ular bo‘sh joy bilan chiqadi.',
          'Если передать print() несколько значений через запятую, они выведутся через пробел.',
          'If you give print() several values separated by commas, they are printed with spaces between them.',
        ),
        code: 'print("Salom", "dunyo")',
        output: 'Salom dunyo',
      },
    ],
    pitfalls: [
      {
        title: L('Qo‘shtirnoq yopilmagan', 'Не закрыта кавычка', 'Unclosed quote'),
        body: L(
          'Har bir ochilgan qo‘shtirnoq yana bitta qo‘shtirnoq bilan yopilishi kerak. Aks holda SyntaxError chiqadi.',
          'Каждая открытая кавычка должна закрываться второй кавычкой. Иначе возникнет SyntaxError.',
          'Every opening quote needs a matching closing quote. Otherwise you get a SyntaxError.',
        ),
        badCode: 'print("Salom, dunyo!)',
        goodCode: 'print("Salom, dunyo!")',
      },
      {
        title: L('Katta va kichik harf', 'Большие и маленькие буквы', 'Upper and lower case'),
        body: L(
          'Python katta va kichik harfni farqlaydi. Buyruq faqat print deb yoziladi.',
          'Python различает регистр. Команда пишется только как print.',
          'Python is case-sensitive. The command is written only as print.',
        ),
        badCode: 'Print("Salom")',
        goodCode: 'print("Salom")',
      },
      {
        title: L('Matn qo‘shtirnoqsiz', 'Текст без кавычек', 'Text without quotes'),
        body: L(
          'Qo‘shtirnoqsiz so‘z o‘zgaruvchi nomi deb hisoblanadi. Bunday o‘zgaruvchi yo‘q bo‘lsa, NameError chiqadi.',
          'Слово без кавычек считается именем переменной. Если такой переменной нет, возникнет NameError.',
          'A word without quotes is treated as a variable name. If no such variable exists, you get a NameError.',
        ),
        badCode: 'print(Salom)',
        goodCode: 'print("Salom")',
      },
    ],
  },

  'python-u1-l2': {
    goal: L(
      'Qiymatlarni nom (o‘zgaruvchi) bilan saqlash va ishlatishni o‘rganasiz.',
      'Вы научитесь хранить значения под именами (переменными) и использовать их.',
      'You will learn to store values under names (variables) and use them.',
    ),
    sections: [
      {
        title: L('O‘zgaruvchi nima?', 'Что такое переменная?', 'What is a variable?'),
        body: L(
          'O‘zgaruvchi — qiymatga berilgan nom. Nom = qiymat shaklida yoziladi. Keyin nomni ishlatib, qiymatni olasiz.',
          'Переменная — это имя, данное значению. Записывается как имя = значение. Потом по имени получают значение.',
          'A variable is a name given to a value. It is written as name = value. Later you use the name to get the value.',
        ),
        code: 'yosh = 12\nprint(yosh)',
        output: '12',
      },
      {
        title: L('Nom qoidalari', 'Правила имён', 'Naming rules'),
        body: L(
          'Nom harf yoki pastki chiziq (_) bilan boshlanadi. Bo‘sh joy bo‘lmaydi. Raqam bilan boshlanmaydi. Katta-kichik harf farqlanadi.',
          'Имя начинается с буквы или подчёркивания (_). Пробелов нет. Нельзя начинать с цифры. Регистр важен.',
          'A name starts with a letter or underscore (_). No spaces. Cannot start with a digit. Case matters.',
        ),
        code: 'yosh = 12          # to‘g‘ri\n_yosh = 12         # to‘g‘ri\n1yosh = 12         # xato\nyosh soni = 12     # xato',
      },
      {
        title: L('Qiymatni yangilash', 'Обновление значения', 'Updating a value'),
        body: L(
          'O‘zgaruvchiga yangi qiymat bersangiz, eski qiymat yo‘qoladi.',
          'Если дать переменной новое значение, старое пропадёт.',
          'If you give a variable a new value, the old one is lost.',
        ),
        code: 'x = 5\nx = 10\nprint(x)',
        output: '10',
      },
      {
        title: L('Matn birlashtirish', 'Склеивание текста', 'Joining text'),
        body: L(
          'Matnli o‘zgaruvchilarni + bilan birlashtirish mumkin. Sonni matnga qo‘shish uchun str() ishlatiladi.',
          'Строковые переменные можно склеивать через +. Чтобы прибавить число к тексту, используйте str().',
          'Text variables can be joined with +. To add a number to text, use str().',
        ),
        code: 'ism = "Zilola"\nprint("Salom, " + ism)',
        output: 'Salom, Zilola',
      },
    ],
    pitfalls: [
      {
        title: L('= va == farqi', 'Разница между = и ==', 'Difference between = and =='),
        body: L(
          '= qiymat saqlaydi, == esa ikki qiymatni taqqoslaydi. if da taqqoslash uchun == ishlatiladi.',
          '= сохраняет значение, == сравнивает два значения. В if для сравнения используется ==.',
          '= stores a value, == compares two values. In if, use == for comparison.',
        ),
        badCode: 'x = 5\nif x = 5:\n    print("ha")',
        goodCode: 'x = 5\nif x == 5:\n    print("ha")',
      },
      {
        title: L('Matn + son xatosi', 'Ошибка текст + число', 'Text + number error'),
        body: L(
          'Matn va sonni to‘g‘ridan-to‘g‘ri qo‘shib bo‘lmaydi. Sonni str() bilan matnga aylantiring yoki print() ga vergul bilan bering.',
          'Текст и число нельзя складывать напрямую. Преобразуйте число через str() или передайте в print() через запятую.',
          'You cannot add text and a number directly. Convert the number with str(), or pass it to print() after a comma.',
        ),
        badCode: 'yosh = 12\nprint("Yoshim: " + yosh)',
        goodCode: 'yosh = 12\nprint("Yoshim:", yosh)',
      },
      {
        title: L('Bo‘sh joyli nom', 'Имя с пробелом', 'Name with a space'),
        body: L(
          'O‘zgaruvchi nomida bo‘sh joy bo‘lishi mumkin emas. Bo‘sh joyni pastki chiziq bilan almashtiring.',
          'В имени переменной не может быть пробела. Замените пробел подчёркиванием.',
          'A variable name cannot contain a space. Replace the space with an underscore.',
        ),
        badCode: 'yosh soni = 12',
        goodCode: 'yosh_soni = 12',
      },
    ],
  },

  'python-u1-l3': {
    goal: L(
      'str, int, float, bool turlarini ajratish va ularni bir-biriga aylantirishni o‘rganasiz.',
      'Вы научитесь различать типы str, int, float, bool и преобразовывать их друг в друга.',
      'You will learn to tell str, int, float and bool apart and convert between them.',
    ),
    sections: [
      {
        title: L('To‘rt asosiy tur', 'Четыре основных типа', 'Four basic types'),
        body: L(
          'str — matn, int — butun son, float — kasr son, bool — to‘g‘ri/xato (True/False).',
          'str — строка (текст), int — целое число, float — дробное число, bool — истина/ложь (True/False).',
          'str is text, int is a whole number, float is a decimal number, bool is true/false (True/False).',
        ),
        code: 'ism = "Ali"       # str\nyosh = 12          # int\nbaho = 4.5         # float\ntogri = True       # bool',
      },
      {
        title: L('Tur tekshirish', 'Проверка типа', 'Checking the type'),
        body: L(
          'type(x) funksiyasi o‘zgaruvchining turini ko‘rsatadi.',
          'Функция type(x) показывает тип переменной.',
          'The type(x) function shows the type of a variable.',
        ),
        code: 'print(type(5))      # <class \'int\'>\nprint(type("5"))     # <class \'str\'>',
        output: "<class 'int'>\n<class 'str'>",
      },
      {
        title: L('Tur aylantirish', 'Преобразование типа', 'Type conversion'),
        body: L(
          'str() — matnga, int() — butun songa, float() — kasr songa aylantiradi.',
          'str() превращает в строку, int() — в целое число, float() — в дробное.',
          'str() turns into text, int() into a whole number, float() into a decimal.',
        ),
        code: 'print(str(10) + " yil")   # 10 yil\nprint(int("5") + 1)       # 6\nprint(float("2.5"))       # 2.5',
        output: '10 yil\n6\n2.5',
      },
      {
        title: L('Matn + matn', 'Текст + текст', 'Text + text'),
        body: L(
          'Qo‘shtirnoqli 5 — son emas, matn. Ikki matn qo‘shilsa, ular birlashtiriladi: "5"+"5" = "55".',
          '5 в кавычках — не число, а строка. Две строки склеиваются: "5"+"5" = "55".',
          '“5” in quotes is text, not a number. Adding two texts joins them: "5"+"5" = "55".',
        ),
        code: 'print("5" + "5")',
        output: '55',
      },
    ],
    pitfalls: [
      {
        title: L('Matn va sonni qo‘shish', 'Сложение текста и числа', 'Adding text and number'),
        body: L(
          'Matn va sonni to‘g‘ridan-to‘g‘ri qo‘shib bo‘lmaydi. Sonni str() bilan matnga aylantiring yoki matnni int() bilan songa.',
          'Текст и число нельзя складывать напрямую. Преобразуйте число через str() или строку через int().',
          'You cannot add text and a number directly. Convert the number with str() or the text with int().',
        ),
        badCode: 'yosh = "12"\nprint(yosh + 5)',
        goodCode: 'yosh = 12\nprint(yosh + 5)',
      },
      {
        title: L('int() xatosi', 'Ошибка int()', 'int() error'),
        body: L(
          'int() faqat son shaklidagi matnni aylantira oladi. Matn son bo‘lmasa, ValueError chiqadi.',
          'int() умеет превращать в число только строки-числа. Если строка не число, будет ValueError.',
          'int() can convert only text that looks like a number. If the text is not a number, you get a ValueError.',
        ),
        badCode: 'int("salom")   # ValueError',
        goodCode: 'int("12")      # 12',
      },
      {
        title: L('bool yozuvi', 'Запись bool', 'Writing bool'),
        body: L(
          'Mantiqiy qiymatlar faqat True va False, katta harf bilan. true yoki false ishlamaydi.',
          'Логические значения пишутся только как True и False, с большой буквы. true и false не работают.',
          'Truth values are written only as True and False, with a capital letter. true and false do not work.',
        ),
        badCode: 'togri = true',
        goodCode: 'togri = True',
      },
    ],
  },

  'python-u1-l4': {
    goal: L(
      'input() yordamida foydalanuvchidan ma’lumot olish va uni kerakli turga aylantirishni o‘rganasiz.',
      'Вы научитесь получать данные от пользователя с помощью input() и приводить их к нужному типу.',
      'You will learn to get data from the user with input() and convert it to the needed type.',
    ),
    sections: [
      {
        title: L('input() nima qiladi?', 'Что делает input()?', 'What does input() do?'),
        body: L(
          'input() foydalanuvchidan ma’lumot so‘raydi va u yozgan narsani matn (str) sifatida qaytaradi.',
          'input() просит пользователя ввести данные и возвращает то, что он написал, в виде строки (str).',
          'input() asks the user for data and returns what they type as text (str).',
        ),
        code: 'ism = input()\nprint("Salom, " + ism)',
      },
      {
        title: L('So‘rov matni', 'Текст подсказки', 'Prompt text'),
        body: L(
          'input() ga so‘rov matnini bersangiz, u foydalanuvchiga ko‘rsatiladi. Matn qo‘shtirnoq ichida bo‘ladi.',
          'Если передать input() текст подсказки, он покажется пользователю. Текст в кавычках.',
          'If you give input() a prompt text, it is shown to the user. The text goes in quotes.',
        ),
        code: 'ism = input("Ismingiz: ")\nprint("Salom, " + ism)',
      },
      {
        title: L('Son olish', 'Получение числа', 'Getting a number'),
        body: L(
          'input() har doim matn qaytaradi. Son olish uchun natijani int() ichiga oling.',
          'input() всегда возвращает строку. Чтобы получить число, оберните результат в int().',
          'input() always returns text. To get a number, wrap the result in int().',
        ),
        code: 'yosh = int(input())\nprint(yosh + 1)',
      },
      {
        title: L('Natijani ishlatish', 'Использование результата', 'Using the result'),
        body: L(
          'Olingan qiymatni o‘zgaruvchiga saqlab, keyin hisob-kitob va chiqarishda ishlatasiz.',
          'Сохраните полученное значение в переменную, а затем используйте в вычислениях и выводе.',
          'Store the value in a variable, then use it in calculations and output.',
        ),
        code: 'yosh = int(input())\nprint("Sizga " + str(yosh) + " yosh")',
      },
    ],
    pitfalls: [
      {
        title: L('input() natijasi matn', 'Результат input() — строка', 'input() result is text'),
        body: L(
          'input() dan olingan qiymat matn. Uni songa qo‘shsangiz, xato chiqadi. int() ishlatib aylantiring.',
          'Значение из input() — строка. Если прибавить её к числу, будет ошибка. Преобразуйте через int().',
          'The value from input() is text. Adding it to a number fails. Convert it with int().',
        ),
        badCode: 'yosh = input()\nprint(yosh + 5)',
        goodCode: 'yosh = int(input())\nprint(yosh + 5)',
      },
      {
        title: L('Matn kiritilganda int() xatosi', 'Ошибка int() при вводе текста', 'int() error on text input'),
        body: L(
          'int() faqat son shaklidagi matnni aylantira oladi. Foydalanuvchi matn kiritsa, ValueError chiqadi.',
          'int() превращает в число только строки-числа. Если пользователь введёт текст, будет ValueError.',
          'int() converts only number-like text. If the user types text, you get a ValueError.',
        ),
        badCode: 'yosh = int(input())   # foydalanuvchi "salom" kiritsa',
        goodCode: 'yosh = int(input())   # foydalanuvchi "12" kiritsa',
      },
      {
        title: L('So‘rov matni qo‘shtirnoqda', 'Подсказка в кавычках', 'Prompt in quotes'),
        body: L(
          'So‘rov matni qo‘shtirnoq ichida bo‘lishi kerak. Qo‘shtirnoqsiz yozsangiz, Python uni o‘zgaruvchi deb hisoblaydi.',
          'Текст подсказки должен быть в кавычках. Без кавычек Python воспримет его как переменную.',
          'The prompt text must be in quotes. Without quotes, Python treats it as a variable.',
        ),
        badCode: 'ism = input(Ismingiz: )',
        goodCode: 'ism = input("Ismingiz: ")',
      },
    ],
  },

  'python-u1-l5': {
    goal: L(
      'if/elif/else bilan shartlarni tekshirish va qaror qabul qilishni o‘rganasiz.',
      'Вы научитесь проверять условия и принимать решения с помощью if/elif/else.',
      'You will learn to check conditions and make decisions with if/elif/else.',
    ),
    sections: [
      {
        title: L('if nima qiladi?', 'Что делает if?', 'What does if do?'),
        body: L(
          'if — "agar" degani. Shart to‘g‘ri bo‘lsa, uning ichidagi kod bajariladi. Shart xato bo‘lsa, o‘tkazib yuboriladi.',
          'if значит "если". Если условие верно, код внутри выполняется. Если неверно — пропускается.',
          'if means "if only". If the condition is true, the code inside runs. If false, it is skipped.',
        ),
        code: 'x = 5\nif x > 3:\n    print("Katta")',
        output: 'Katta',
      },
      {
        title: L('else — aks holda', 'else — иначе', 'else — otherwise'),
        body: L(
          'else bloki if sharti xato bo‘lganda bajariladi. if va else birga ishlatiladi.',
          'Блок else выполняется, когда условие if ложно. if и else используются вместе.',
          'The else block runs when the if condition is false. if and else are used together.',
        ),
        code: 'x = 2\nif x > 3:\n    print("Katta")\nelse:\n    print("Kichik")',
        output: 'Kichik',
      },
      {
        title: L('Taqqoslash operatorlari', 'Операторы сравнения', 'Comparison operators'),
        body: L(
          '== teng, != teng emas, > katta, < kichik, >= katta yoki teng, <= kichik yoki teng.',
          '== равно, != не равно, > больше, < меньше, >= больше или равно, <= меньше или равно.',
          '== equal, != not equal, > greater, < less, >= greater or equal, <= less or equal.',
        ),
        code: 'print(5 == 5)   # True\nprint(5 != 3)   # True\nprint(5 > 3)    # True',
        output: 'True\nTrue\nTrue',
      },
      {
        title: L('Indentation (bo‘sh joy)', 'Отступ (пробелы)', 'Indentation (spaces)'),
        body: L(
          'if blokidagi kod 4 bo‘sh joy bilan yoziladi. Bu Python uchun blok chegarasini bildiradi.',
          'Код внутри if пишется с отступом в 4 пробела. Это показывает Python границу блока.',
          'The code inside if is indented by 4 spaces. This tells Python where the block begins and ends.',
        ),
        code: 'if x > 5:\n    print("Katta")    # 4 bo‘sh joy\n    print("Tayyor")   # 4 bo‘sh joy',
      },
      {
        title: L('elif — bir nechta shart', 'elif — несколько условий', 'elif — several conditions'),
        body: L(
          'elif qo‘shimcha shartni tekshiradi. Shartlar yuqoridan pastga tekshiriladi; birinchi to‘g‘ri shartning bloki bajariladi.',
          'elif проверяет дополнительное условие. Условия проверяются сверху вниз; выполняется блок первого верного.',
          'elif checks an extra condition. Conditions are checked top to bottom; the block of the first true one runs.',
        ),
        code: 'baho = 4\nif baho == 5:\n    print("A\'lo")\nelif baho >= 4:\n    print("Yaxshi")\nelse:\n    print("Qayta urin")',
        output: 'Yaxshi',
      },
    ],
    pitfalls: [
      {
        title: L('= o‘rniga ==', '= вместо ==', '= instead of =='),
        body: L(
          'Shartni tekshirish uchun == ishlatiladi. = faqat qiymat saqlash uchun. if da = yozsangiz, SyntaxError chiqadi.',
          'Для проверки условия используется ==. = только для сохранения значения. Если написать = в if, будет SyntaxError.',
          'Use == to check a condition. = is only for storing a value. Writing = in if gives a SyntaxError.',
        ),
        badCode: 'if yosh = 18:\n    print("Katta")',
        goodCode: 'if yosh == 18:\n    print("Katta")',
      },
      {
        title: L('Ikki nuqta unutilgan', 'Забыто двоеточие', 'Missing colon'),
        body: L(
          'Shart qatoridan keyin : qo‘yilishi shart. Aks holda SyntaxError chiqadi.',
          'После условия обязательно ставится :. Иначе будет SyntaxError.',
          'A colon : must follow the condition. Otherwise you get a SyntaxError.',
        ),
        badCode: 'if yosh > 18\n    print("Katta")',
        goodCode: 'if yosh > 18:\n    print("Katta")',
      },
      {
        title: L('IndentationError', 'IndentationError', 'IndentationError'),
        body: L(
          'if blokidagi kod 4 bo‘sh joy bilan yozilishi kerak. Blok bo‘sh joy bilan yozilmagan bo‘lsa, IndentationError chiqadi.',
          'Код внутри if должен иметь отступ в 4 пробела. Без отступа возникнет IndentationError.',
          'The code inside if must be indented by 4 spaces. Without indentation you get an IndentationError.',
        ),
        badCode: 'if yosh > 18:\nprint("Katta")',
        goodCode: 'if yosh > 18:\n    print("Katta")',
      },
      {
        title: L('Bo‘sh blok', 'Пустой блок', 'Empty block'),
        body: L(
          'if bloki bo‘sh bo‘lishi mumkin emas. Hech narsa qilmaslik uchun pass yozing.',
          'Блок if не может быть пустым. Если ничего не делать, напишите pass.',
          'An if block cannot be empty. If you want to do nothing, write pass.',
        ),
        badCode: 'if yosh > 18:',
        goodCode: 'if yosh > 18:\n    pass',
      },
    ],
  },
};

export function getLessonTeach(lessonId: string): LessonTeach | null {
  return PYTHON_UNIT_1_TEACH[lessonId] ?? null;
}
