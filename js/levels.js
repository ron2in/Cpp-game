/**
 * levels.js
 * Изолированная база данных 7 этажей подземелья (Этаж 0 — Врата Академии + Этажи 1–6),
 * уроков от Архимага (зачем нужно, синтаксис на пальцах, мини-шпаргалка),
 * стартовых заготовок (starterCode с TODO), поэтапных подсказок (hints[3]),
 * эталонных решений (solutionCode) и валидаторов победы.
 * Не содержит никаких обращений к DOM.
 */

export const FLOORS = [
  {
    id: 0,
    title: 'Этаж 0. Врата Академии',
    topic: 'Первые шаги в C++: структура программы, cout, int, double и bool',
    unlockedCardId: 'scroll_int',
    lesson: {
      why: 'В C++ каждое заклинание — это программа внутри функции main(). Здесь мы научимся выводить текст и наносить первые удары.',
      syntax: `#include &lt;iostream&gt;   // Подключаем консоль вывода (cout)
#include &lt;dungeon&gt;    // Подключаем магию подземелья (attack)
using namespace std;  // Чтобы писать cout вместо std::cout

int main() {          // Точка входа: отсюда начинается программа
    cout &lt;&lt; "Hi!";    // Вывод текста в консоль
    attack(10);       // Удар по врагу силой 10
    return 0;         // Программа завершена успешно
}`,
      api: ['attack(int dmg) — нанести урон врагу', 'cout << ... << endl; — вывести текст или число в консоль']
    },
    theory: `
      <h4>🎓 Врата Академии: твоя первая программа</h4>
      <p>Любая программа на C++ начинается с функции <code>int main() { ... }</code> и заканчивается <code>return 0;</code>.</p>
      <p>Чтобы написать что-то в консоль, используй <code>cout &lt;&lt; "Текст" &lt;&lt; endl;</code>, а для атаки — <code>attack(число);</code>.</p>
    `,
    rooms: [
      {
        id: 'f0_r1',
        type: 'battle',
        title: 'Первое заклинание: Учебный манекен',
        enemy: { name: 'Учебный манекен', sprite: 'dummy', hp: 10, maxHp: 10, armor: 0, atk: 0 },
        goal: 'Напиши внутри main() вывод боевого клича через cout и нанеси манекену 10 урона с помощью attack(10);.',
        hints: [
          'Алгоритм: внутри фигурных скобок { ... } функции main() сначала выведи любое слово в консоль (cout), а затем вызови функцию атаки с числом 10.',
          'Синтаксис: cout << "Za C++!" << endl; и на следующей строке attack(10); — не забудь точку с запятой (;) в конце каждой строки.',
          'Код с пропуском:\ncout << "___" << endl;\nattack(___);'
        ],
        starterCode: `#include <iostream> // Консоль вывода (cout)
#include <dungeon>  // Игровые функции (attack)
using namespace std;

int main() {
    // TODO: выведи боевой клич через cout << "..." << endl;

    // TODO: вызови attack(10); чтобы ударить манекен

    return 0; // Конец программы
}`,
        solutionCode: `#include <iostream>
#include <dungeon>
using namespace std;

int main() {
    cout << "Za C++!" << endl;
    attack(10);
    return 0;
}`,
        validate(result) {
          if (!result.ok) return { passed: false, message: 'Исправь ошибки компиляции!' };
          if (!result.stdout || result.stdout.trim().length === 0) {
            return { passed: false, message: 'Сначала выведи боевой клич через cout << "Текст" << endl;!' };
          }
          if (result.stats.totalDamage < 10) {
            return { passed: false, message: `Нанесено ${result.stats.totalDamage} урона. Допиши attack(10); внутри main()!` };
          }
          return { passed: true, message: 'Отлично! Твоя первая программа на C++ сработала!' };
        }
      },
      {
        id: 'f0_r2',
        type: 'battle',
        title: 'Магические сосуды: Переменные int',
        enemy: { name: 'Глиняный голем', sprite: 'golem', hp: 25, maxHp: 25, armor: 0, atk: 5 },
        goal: 'Создай две целые переменные (int power = 15; и int magic = 10;), сложи их в totalDamage и передай в attack(totalDamage);.',
        hints: [
          'Алгоритм: объяви переменную magic со значением 10 (или больше), создай переменную totalDamage, равную power + magic, и передай её в attack().',
          'Синтаксис: int magic = 10; затем int totalDamage = power + magic; и вызов attack(totalDamage);.',
          'Код с пропуском:\nint power = 15;\nint magic = ___;\nint totalDamage = power + ___;\nattack(totalDamage);'
        ],
        starterCode: `#include <iostream>
#include <dungeon>
using namespace std;

int main() {
    int power = 15; // Сосуд для физической силы
    // TODO: создай переменную int magic = 10;

    // TODO: создай int totalDamage = power + magic;

    // TODO: передай totalDamage в attack(...)
    return 0;
}`,
        solutionCode: `#include <iostream>
#include <dungeon>
using namespace std;

int main() {
    int power = 15;
    int magic = 10;
    int totalDamage = power + magic;
    attack(totalDamage);
    return 0;
}`,
        validate(result) {
          if (!result.ok) return { passed: false, message: 'Исправь ошибки компиляции!' };
          if (result.stats.totalDamage < 25) {
            return { passed: false, message: `Нанесено ${result.stats.totalDamage} урона из 25! Создай переменные и вызови attack(totalDamage).` };
          }
          return { passed: true, message: 'Великолепно! Ты научился хранить и складывать числа в переменных!' };
        }
      },
      {
        id: 'f0_r3',
        type: 'chest',
        title: 'Кристалл Крита: double, bool и char',
        enemy: { name: 'Кристалл Крита', sprite: 'chest', hp: 20, maxHp: 20, armor: 0, atk: 0 },
        goal: 'Включи логический флаг bool critReady = true;, рассчитай урон (base * mult >= 20) с типом double и нанеси удар через attack().',
        hints: [
          'Алгоритм: измени critReady с false на true, чтобы блок if сработал. Внутри if умножь base на mult и передай в attack().',
          'Синтаксис: bool хранит true или false, а double — дробное число (например, 1.5). Запись: int dmg = base * mult;',
          'Код с пропуском:\nbool critReady = true;\nif (critReady) {\n    int dmg = base * mult;\n    attack(___);\n}'
        ],
        starterCode: `#include <iostream>
#include <dungeon>
using namespace std;

int main() {
    int base = 14;
    double mult = 1.5;      // Дробный множитель крита
    char rank = 'S';        // Символ ранга (одинарные кавычки)
    bool critReady = false; // TODO: измени на true, чтобы активировать крит

    if (critReady) {
        // TODO: посчитай int dmg = base * mult; и вызови attack(dmg);
        cout << "Rank: " << rank << endl;
    }
    return 0;
}`,
        solutionCode: `#include <iostream>
#include <dungeon>
using namespace std;

int main() {
    int base = 14;
    double mult = 1.5;
    char rank = 'S';
    bool critReady = true;

    if (critReady) {
        int dmg = base * mult;
        attack(dmg);
        cout << "Rank: " << rank << endl;
    }
    return 0;
}`,
        validate(result) {
          if (!result.ok) return { passed: false, message: 'Исправь ошибки компиляции!' };
          if (result.stats.totalDamage < 20) {
            return { passed: false, message: 'Крит не сработал! Поставь critReady = true и вызови attack(dmg) внутри if.' };
          }
          return { passed: true, message: 'Базовый курс пройден! Врата Академии открыты — впереди 1-й этаж!' };
        }
      }
    ]
  },

  {
    id: 1,
    title: 'Этаж 1. Склеп Переменных',
    topic: 'Типы данных (int, double, bool, char) и std::cout',
    unlockedCardId: 'scroll_int',
    lesson: {
      why: 'Настоящие монстры сильнее манекенов — здесь нужно точно рассчитывать урон и лечение с помощью разных типов данных.',
      syntax: `int sword = 30;       // Целое число
double ratio = 1.5;   // Дробное число
bool ready = true;    // Логический флаг (да/нет)
int total = sword * ratio; // Преобразование в целое
attack(total);        // Применяем расчёт в бою`,
      api: ['attack(int dmg) — нанести урон', 'heal(int hp) — восстановить HP героя', 'cout << ... << endl; — вывод в консоль']
    },
    theory: `
      <h4>📜 Типы данных и вывод</h4>
      <p>В C++ каждая переменная имеет строгий тип:</p>
      <ul>
        <li><code>int</code> — целые числа (например, <code>int dmg = 25;</code>)</li>
        <li><code>double</code> — дробные числа (например, <code>double mult = 1.5;</code>)</li>
        <li><code>bool</code> — логика (<code>true</code> или <code>false</code>)</li>
        <li><code>char</code> — одиночный символ (<code>'A'</code>)</li>
      </ul>
      <p>Для вывода в консоль используй <code>cout &lt;&lt; "Текст" &lt;&lt; dmg &lt;&lt; endl;</code>, а для удара в игре — <code>attack(dmg);</code>.</p>
    `,
    rooms: [
      {
        id: 'f1_r1',
        type: 'battle',
        title: 'Страж Склепа: Зелёный Слайм',
        enemy: { name: 'Зелёный Слайм', sprite: 'slime', hp: 25, maxHp: 25, armor: 0, atk: 8 },
        goal: 'Объяви переменные и нанеси Слайму не менее 25 урона с помощью attack(dmg), а также выведи урон через cout.',
        hints: [
          'Алгоритм: создай переменную bonus со значением не меньше 15, прибавь её к base и передай итог в attack().',
          'Синтаксис: int bonus = 15; int dmg = base + bonus; attack(dmg);',
          'Код с пропуском:\nint bonus = ___;\nint dmg = base + bonus;\nattack(___);'
        ],
        starterCode: `#include <iostream>
#include <dungeon>
using namespace std;

int main() {
    int base = 10;
    // TODO: объяви переменную bonus и посчитай int dmg = base + bonus; (нужно >= 25)
    int dmg = 0;

    // TODO: вызови attack(dmg) и выведи урон в cout
    cout << "Uron: " << dmg << endl;
    return 0;
}`,
        solutionCode: `#include <iostream>
#include <dungeon>
using namespace std;

int main() {
    int base = 15;
    int bonus = 12;
    int dmg = base + bonus;

    attack(dmg);
    cout << "Uron: " << dmg << endl;
    return 0;
}`,
        validate(result) {
          if (!result.ok) return { passed: false, message: 'Исправь ошибки компиляции!' };
          if (result.stats.totalDamage < 25) {
            return { passed: false, message: `Нанесено ${result.stats.totalDamage} урона, а нужно минимум 25! Допиши расчёт dmg и вызов attack(dmg).` };
          }
          return { passed: true, message: 'Слайм повержен! Ты освоил int и арифметику.' };
        }
      },
      {
        id: 'f1_r2',
        type: 'chest',
        title: 'Сундук Алхимика',
        enemy: { name: 'Сундук Алхимика', sprite: 'chest', hp: 1, maxHp: 1, armor: 0, atk: 0 },
        goal: 'Используй double и bool: рассчитай зелье (base * ratio >= 20) и восстанови здоровье через heal(potion), выведя результат в cout.',
        hints: [
          'Алгоритм: переключи ready на true, умножь base на ratio и передай полученное число в heal().',
          'Синтаксис: bool ready = true; и внутри if: int potion = base * ratio; heal(potion);',
          'Код с пропуском:\nbool ready = true;\nif (ready) {\n    int potion = base * ___;\n    heal(___);\n}'
        ],
        starterCode: `#include <iostream>
#include <dungeon>
using namespace std;

int main() {
    double ratio = 1.5;
    int base = 20;
    bool ready = false; // TODO: активируй зелье (true)

    if (ready) {
        // TODO: вычисли int potion = base * ratio; и вызови heal(potion);
    }
    cout << "Chest locked" << endl;
    return 0;
}`,
        solutionCode: `#include <iostream>
#include <dungeon>
using namespace std;

int main() {
    double ratio = 1.5;
    int base = 20;
    bool ready = true;

    if (ready) {
        int potion = base * ratio;
        heal(potion);
        cout << "OK: " << potion << endl;
    }
    return 0;
}`,
        validate(result) {
          if (!result.ok) return { passed: false, message: 'Исправь ошибки компиляции!' };
          if (result.stats.totalHeal < 20) {
            return { passed: false, message: 'Нужно восстановить хотя бы 20 HP с помощью heal(). Проверь условие ready и расчёт potion.' };
          }
          return { passed: true, message: 'Сундук открыт! Мана и здоровье пополнены.' };
        }
      },
      {
        id: 'f1_r3',
        type: 'boss',
        title: 'Босс Этажа: Король Слаймов',
        enemy: { name: 'Король Слаймов', sprite: 'slime_boss', hp: 60, maxHp: 60, armor: 0, atk: 14 },
        goal: 'Победи Короля Слаймов (60 HP), рассчитав итоговый урон с помощью переменных и вызвав attack(total).',
        hints: [
          'Алгоритм: увеличь значения sword и rune или умножь их сумму так, чтобы total стало >= 60.',
          'Синтаксис: int total = (sword + rune) * 2; и передай total в attack(total);.',
          'Код с пропуском:\nint total = (sword + rune) * ___;\nattack(___);'
        ],
        starterCode: `#include <iostream>
#include <dungeon>
using namespace std;

int main() {
    int sword = 20;
    int rune = 15;
    // TODO: усиль формулу расчёта, чтобы total >= 60
    int total = 0;

    attack(total);
    cout << "Boss hit: " << total << endl;
    return 0;
}`,
        solutionCode: `#include <iostream>
#include <dungeon>
using namespace std;

int main() {
    int sword = 30;
    int rune = 35;
    int total = sword + rune;

    attack(total);
    cout << "Boss hit: " << total << endl;
    return 0;
}`,
        validate(result) {
          if (!result.ok) return { passed: false, message: 'Исправь ошибки компиляции!' };
          if (result.stats.totalDamage < 60) {
            return { passed: false, message: `Боссу нанесено ${result.stats.totalDamage} урона из 60! Усиль total.` };
          }
          return { passed: true, message: 'Король Слаймов повержен! Лестница на 2-й этаж открыта!' };
        }
      }
    ]
  },

  {
    id: 2,
    title: 'Этаж 2. Лабиринт Развилок',
    topic: 'Условия (if / else, switch, &&, ||)',
    unlockedCardId: 'rune_if',
    lesson: {
      why: 'У врагов появляется броня, а у дверей — рунические коды. Условия if/else и switch позволяют программе принимать решения прямо в бою.',
      syntax: `int armor = getEnemyArmor(); // Узнаём броню врага
if (armor > 10) {            // Если броня больше 10:
    pierceAttack(35);        // бьём пробивающей атакой
} else {                     // Иначе:
    attack(35);              // бьём обычной атакой
}`,
      api: ['getEnemyArmor() — броня врага', 'pierceAttack(int dmg) — удар сквозь броню', 'castShield() — щит', 'getRuneCode() / unlockDoor(key)']
    },
    theory: `
      <h4>⚖️ Ветвления if/else и switch</h4>
      <p>Некоторые враги носят тяжелую броню! Обычная <code>attack(dmg)</code> теряет урон об броню, а <code>pierceAttack(dmg)</code> игнорирует её.</p>
      <pre>if (getEnemyArmor() > 10) {
    pierceAttack(35);
} else {
    attack(35);
}</pre>
      <p>Для выбора из нескольких точных вариантов удобно использовать <code>switch (getRuneCode()) { case 1: ... break; }</code>.</p>
    `,
    rooms: [
      {
        id: 'f2_r1',
        type: 'battle',
        title: 'Бронированный Скелет',
        enemy: { name: 'Бронированный Скелет', sprite: 'skeleton', hp: 35, maxHp: 35, armor: 20, atk: 12 },
        goal: 'У Скелета броня 20! Используй if (getEnemyArmor() > 10), чтобы применить pierceAttack(35) вместо обычной атаки.',
        hints: [
          'Алгоритм: проверь, больше ли броня 10. Если да — бей через pierceAttack(35), иначе — через attack(35).',
          'Синтаксис: if (armor > 10) { ... } else { ... }',
          'Код с пропуском:\nif (armor > 10) {\n    pierceAttack(___);\n} else {\n    attack(35);\n}'
        ],
        starterCode: `#include <iostream>
#include <dungeon>
using namespace std;

int main() {
    int armor = getEnemyArmor();
    // TODO: если armor > 10, используй pierceAttack(35), иначе attack(35)
    attack(10);
    return 0;
}`,
        solutionCode: `#include <iostream>
#include <dungeon>
using namespace std;

int main() {
    int armor = getEnemyArmor();
    if (armor > 10) {
        pierceAttack(35);
    } else {
        attack(35);
    }
    return 0;
}`,
        validate(result) {
          if (!result.ok) return { passed: false, message: 'Исправь ошибки компиляции!' };
          if (result.stats.pierceCount === 0 || result.stats.totalDamage < 35) {
            return { passed: false, message: 'Обычная атака не пробила броню! Используй pierceAttack(35) внутри условия if.' };
          }
          return { passed: true, message: 'Броня Скелета пробита!' };
        }
      },
      {
        id: 'f2_r2',
        type: 'chest',
        title: 'Рунический Переключатель',
        enemy: { name: 'Рунический Алтарь', sprite: 'chest', hp: 1, maxHp: 1, armor: 0, atk: 0 },
        runeCode: 2,
        doorPassword: 'SOLVE',
        goal: 'Используй switch(getRuneCode()): если код равен 2, вызови unlockDoor("SOLVE") и heal(15).',
        hints: [
          'Алгоритм: внутри блока switch добавь обработку числа 2 (case 2:), открой дверь паролем "SOLVE" и вылечись.',
          'Синтаксис: case 2: unlockDoor("SOLVE"); heal(15); break;',
          'Код с пропуском:\ncase 2:\n    unlockDoor("___");\n    heal(15);\n    break;'
        ],
        starterCode: `#include <iostream>
#include <dungeon>
using namespace std;

int main() {
    int code = getRuneCode();
    switch (code) {
        case 1:
            cout << "Wrong rune" << endl;
            break;
        // TODO: добавь case 2 с unlockDoor("SOLVE") и heal(15)
        default:
            cout << "Unknown rune" << endl;
    }
    return 0;
}`,
        solutionCode: `#include <iostream>
#include <dungeon>
using namespace std;

int main() {
    int code = getRuneCode();
    switch (code) {
        case 1:
            cout << "Wrong rune" << endl;
            break;
        case 2:
            unlockDoor("SOLVE");
            heal(15);
            break;
        default:
            cout << "Unknown" << endl;
    }
    return 0;
}`,
        validate(result) {
          if (!result.ok) return { passed: false, message: 'Исправь ошибки компиляции!' };
          if (!result.stats.doorUnlocked) {
            return { passed: false, message: 'Замок не открыт! Вызови unlockDoor("SOLVE") в ветке case 2.' };
          }
          return { passed: true, message: 'Рунический замок щёлкнул и открылся!' };
        }
      },
      {
        id: 'f2_r3',
        type: 'boss',
        title: 'Босс Этажа: Рыцарь Склепа',
        enemy: { name: 'Рыцарь Склепа', sprite: 'skeleton_boss', hp: 70, maxHp: 70, armor: 25, atk: 18 },
        goal: 'У Рыцаря 70 HP и 25 брони. Проверь броню и здоровье: поставь щит castShield() и нанеси 70+ пробивающего урона.',
        hints: [
          'Алгоритм: напиши условие с логическим И (&&), внутри которого активируй щит и нанеси 75 пробивающего урона.',
          'Синтаксис: if (getHeroHp() > 0 && getEnemyArmor() > 15) { castShield(); pierceAttack(75); }',
          'Код с пропуском:\nif (getHeroHp() > 0 && getEnemyArmor() > 15) {\n    castShield();\n    pierceAttack(___);\n}'
        ],
        starterCode: `#include <iostream>
#include <dungeon>
using namespace std;

int main() {
    // TODO: проверь условие через && и примени castShield() + pierceAttack(75)
    return 0;
}`,
        solutionCode: `#include <iostream>
#include <dungeon>
using namespace std;

int main() {
    if (getHeroHp() <= 100 && getEnemyArmor() > 15) {
        castShield();
        pierceAttack(75);
    }
    return 0;
}`,
        validate(result) {
          if (!result.ok) return { passed: false, message: 'Исправь ошибки компиляции!' };
          if (!result.stats.shieldActive) {
            return { passed: false, message: 'Не забудь активировать защиту castShield()!' };
          }
          if (result.stats.totalDamage < 70) {
            return { passed: false, message: `Нанесено ${result.stats.totalDamage} урона из 70! Примени pierceAttack.` };
          }
          return { passed: true, message: 'Рыцарь Склепа пал! Путь на 3-й этаж свободен.' };
        }
      }
    ]
  },

  {
    id: 3,
    title: 'Этаж 3. Катакомбы Бесконечности',
    topic: 'Циклы (for, while, break, continue)',
    unlockedCardId: 'loop_for',
    lesson: {
      why: 'Чтобы не писать attack(20) пять раз подряд вручную, программисты используют циклы for и while.',
      syntax: `for (int i = 0; i < 5; i++) { // Повторить 5 раз (i от 0 до 4)
    attack(20);               // Каждый шаг наносит 20 урона
}
while (hp > 0) { ... }        // Повторять, пока условие истинно`,
      api: ['attack(int dmg) / pierceAttack(int dmg) внутри цикла', 'break — выйти из цикла', 'continue — пропустить шаг']
    },
    theory: `
      <h4>🔄 Циклы for и while</h4>
      <p>Когда врагов много или у босса огромный запас HP, используй циклы:</p>
      <pre>for (int i = 0; i &lt; 5; i++) {
    attack(20); // 5 ударов по 20 = 100!
}</pre>
      <p><code>continue</code> пропускает шаг цикла, а <code>break</code> досрочно выходит из него.</p>
    `,
    rooms: [
      {
        id: 'f3_r1',
        type: 'battle',
        title: 'Орда Слаймов',
        enemy: { name: 'Орда Слаймов', sprite: 'slime', hp: 100, maxHp: 100, armor: 0, atk: 14 },
        goal: 'Используй цикл for, чтобы нанести серию ударов общей силой не менее 100 урона (например, 5 ударов по 20).',
        hints: [
          'Алгоритм: сделай так, чтобы цикл for выполнился 5 раз, нанося по 20 урона за каждую итерацию.',
          'Синтаксис: for (int i = 0; i < 5; i++) { attack(20); }',
          'Код с пропуском:\nfor (int i = 0; i < ___; i++) {\n    attack(20);\n}'
        ],
        starterCode: `#include <iostream>
#include <dungeon>
using namespace std;

int main() {
    // TODO: измени количество повторений цикла так, чтобы суммарный урон был >= 100
    for (int i = 0; i < 1; i++) {
        attack(20);
        cout << "Hit #" << i + 1 << endl;
    }
    return 0;
}`,
        solutionCode: `#include <iostream>
#include <dungeon>
using namespace std;

int main() {
    for (int i = 0; i < 5; i++) {
        attack(20);
        cout << "Hit #" << i + 1 << endl;
    }
    return 0;
}`,
        validate(result) {
          if (!result.ok) return { passed: false, message: 'Исправь ошибки компиляции!' };
          if (result.stats.attackCount < 2) {
            return { passed: false, message: 'Сделай серию атак в цикле (минимум 2 вызова attack).' };
          }
          if (result.stats.totalDamage < 100) {
            return { passed: false, message: `Нанесено ${result.stats.totalDamage} из 100 урона! Увеличь число повторений цикла.` };
          }
          return { passed: true, message: 'Орда слаймов рассеяна!' };
        }
      },
      {
        id: 'f3_r2',
        type: 'chest',
        title: 'Кристалл Энергии',
        enemy: { name: 'Кристалл Энергии', sprite: 'chest', hp: 1, maxHp: 1, armor: 0, atk: 0 },
        goal: 'Используй цикл while с break/continue: заряди лечение так, чтобы итоговый heal() был >= 30.',
        hints: [
          'Алгоритм: в цикле while пропускай чётные шаги (continue), на нечётных прибавляй 10 к charge, и выходи (break), когда charge >= 30.',
          'Синтаксис: if (step % 2 == 0) continue; charge += 10; if (charge >= 30) break;',
          'Код с пропуском:\nif (step % 2 == 0) continue;\ncharge += ___;\nif (charge >= 30) break;'
        ],
        starterCode: `#include <iostream>
#include <dungeon>
using namespace std;

int main() {
    int charge = 0;
    int step = 0;
    while (step < 10) {
        step++;
        // TODO: пропускай чётные step через continue и увеличивай charge += 10;
        // TODO: если charge >= 30, выйди из цикла через break;
    }
    heal(charge);
    cout << "Charged: " << charge << endl;
    return 0;
}`,
        solutionCode: `#include <iostream>
#include <dungeon>
using namespace std;

int main() {
    int charge = 0;
    int step = 0;
    while (step < 10) {
        step++;
        if (step % 2 == 0) continue;
        charge += 10;
        if (charge >= 30) break;
    }
    heal(charge);
    cout << "Charged: " << charge << endl;
    return 0;
}`,
        validate(result) {
          if (!result.ok) return { passed: false, message: 'Исправь ошибки компиляции!' };
          if (result.stats.totalHeal < 30) {
            return { passed: false, message: 'Заряди кристалл минимум на 30 единиц лечения внутри цикла while.' };
          }
          return { passed: true, message: 'Кристалл заряжен! Энергия переполняет тебя.' };
        }
      },
      {
        id: 'f3_r3',
        type: 'boss',
        title: 'Босс Этажа: Некро-Скелет',
        enemy: { name: 'Некро-Скелет', sprite: 'skeleton_boss', hp: 130, maxHp: 130, armor: 10, atk: 20 },
        goal: 'У босса 130 HP и 10 брони. Используй цикл и pierceAttack(), чтобы нанести >= 130 урона.',
        hints: [
          'Алгоритм: оберни вызов pierceAttack(28) в цикл for на 5 повторений (5 * 28 = 140 урона).',
          'Синтаксис: for (int i = 0; i < 5; i++) { pierceAttack(28); }',
          'Код с пропуском:\nfor (int i = 0; i < ___; i++) {\n    pierceAttack(28);\n}'
        ],
        starterCode: `#include <iostream>
#include <dungeon>
using namespace std;

int main() {
    // TODO: напиши цикл for, чтобы нанести >= 130 пробивающего урона
    castShield();
    return 0;
}`,
        solutionCode: `#include <iostream>
#include <dungeon>
using namespace std;

int main() {
    for (int i = 1; i <= 5; i++) {
        pierceAttack(28);
    }
    castShield();
    return 0;
}`,
        validate(result) {
          if (!result.ok) return { passed: false, message: 'Исправь ошибки компиляции!' };
          if (result.stats.totalDamage < 130) {
            return { passed: false, message: `Нанесено ${result.stats.totalDamage} урона из 130! Оберни pierceAttack в цикл.` };
          }
          return { passed: true, message: 'Некро-Скелет рассыпался в прах!' };
        }
      }
    ]
  },

  {
    id: 4,
    title: 'Этаж 4. Залы Массивов и Строк',
    topic: 'Массивы, строки (char[] / string) и поиск минимума',
    unlockedCardId: 'scroll_array',
    lesson: {
      why: 'Массивы хранят сразу много значений под одним именем (например, HP всех врагов в комнате или набор рун).',
      syntax: `int runes[3] = {40, 50, 65}; // Массив из 3 чисел (индексы 0, 1, 2)
int sum = 0;
for (int i = 0; i < 3; i++) {
    sum += runes[i];         // Доступ к i-му элементу
}`,
      api: ['getEnemyCount() — сколько врагов', 'getEnemyHpAt(i) — HP врага с индексом i', 'targetEnemy(idx) — выбрать цель', 'unlockDoor(key)']
    },
    theory: `
      <h4>📦 Массивы и строки</h4>
      <p>В этой комнате несколько врагов! Используй <code>getEnemyCount()</code> и <code>getEnemyHpAt(i)</code>, чтобы найти самого слабого врага (поиск минимума).</p>
      <p>Для строк можно использовать <code>char key[] = "OPEN";</code> или <code>string key = "OPEN";</code> и передавать в <code>unlockDoor(key)</code>.</p>
    `,
    rooms: [
      {
        id: 'f4_r1',
        type: 'battle',
        title: 'Отряд Големов (Поиск минимума)',
        enemies: [
          { name: 'Голем #0', sprite: 'golem', hp: 45, maxHp: 45, armor: 0, atk: 12 },
          { name: 'Слабый Голем #1', sprite: 'golem', hp: 18, maxHp: 18, armor: 0, atk: 10 },
          { name: 'Голем #2', sprite: 'golem', hp: 60, maxHp: 60, armor: 0, atk: 15 }
        ],
        enemy: { name: 'Отряд Големов', sprite: 'golem', hp: 18, maxHp: 60, armor: 0, atk: 15 },
        goal: 'Найди индекс самого слабого врага (с минимальным HP), выбери его через targetEnemy(minIdx) и атакуй (>= 18 урона).',
        hints: [
          'Алгоритм: перебери врагов от 1 до n-1. Если HP текущего врага меньше HP врага под номером minIdx, запиши i в minIdx.',
          'Синтаксис: if (getEnemyHpAt(i) < getEnemyHpAt(minIdx)) { minIdx = i; }',
          'Код с пропуском:\nif (getEnemyHpAt(i) < getEnemyHpAt(___)) {\n    minIdx = ___;\n}'
        ],
        starterCode: `#include <iostream>
#include <dungeon>
using namespace std;

int main() {
    int n = getEnemyCount();
    int minIdx = 0;
    for (int i = 1; i < n; i++) {
        // TODO: если getEnemyHpAt(i) меньше getEnemyHpAt(minIdx), обнови minIdx
    }
    targetEnemy(minIdx);
    attack(getEnemyHpAt(minIdx));
    cout << "Target #" << minIdx << endl;
    return 0;
}`,
        solutionCode: `#include <iostream>
#include <dungeon>
using namespace std;

int main() {
    int n = getEnemyCount();
    int minIdx = 0;
    for (int i = 1; i < n; i++) {
        if (getEnemyHpAt(i) < getEnemyHpAt(minIdx)) {
            minIdx = i;
        }
    }
    targetEnemy(minIdx);
    attack(getEnemyHpAt(minIdx));
    cout << "Target weakest #" << minIdx << endl;
    return 0;
}`,
        validate(result) {
          if (!result.ok) return { passed: false, message: 'Исправь ошибки компиляции!' };
          if (result.stats.targetIndex !== 1) {
            return { passed: false, message: 'Выбран не тот враг! Найди индекс с минимальным HP (индекс 1) в цикле.' };
          }
          if (result.stats.totalDamage < 18) {
            return { passed: false, message: 'Нанеси минимум 18 урона выбранному врагу.' };
          }
          return { passed: true, message: 'Точный удар в слабое звено! Отряд дрогнул.' };
        }
      },
      {
        id: 'f4_r2',
        type: 'chest',
        title: 'Рунический Замок',
        enemy: { name: 'Рунический Замок', sprite: 'chest', hp: 1, maxHp: 1, armor: 0, atk: 0 },
        doorPassword: 'CPP',
        goal: 'Сформируй строку "CPP" (через char[] или string) и передай её в unlockDoor(key).',
        hints: [
          'Алгоритм: замени неправильный пароль "LOCK" в массиве символов key на "CPP".',
          'Синтаксис: char key[] = "CPP"; и затем unlockDoor(key);.',
          'Код с пропуском:\nchar key[] = "___";\nunlockDoor(key);'
        ],
        starterCode: `#include <iostream>
#include <cstring>
#include <dungeon>
using namespace std;

int main() {
    char key[] = "LOCK"; // TODO: замени пароль на "CPP"
    unlockDoor(key);
    cout << "Key len: " << strlen(key) << endl;
    return 0;
}`,
        solutionCode: `#include <iostream>
#include <cstring>
#include <dungeon>
using namespace std;

int main() {
    char key[] = "CPP";
    unlockDoor(key);
    cout << "Key len: " << strlen(key) << endl;
    return 0;
}`,
        validate(result) {
          if (!result.ok) return { passed: false, message: 'Исправь ошибки компиляции!' };
          if (!result.stats.doorUnlocked) {
            return { passed: false, message: 'Пароль неверный! Передай строку "CPP" в unlockDoor().' };
          }
          return { passed: true, message: 'Древний замок взломан!' };
        }
      },
      {
        id: 'f4_r3',
        type: 'boss',
        title: 'Босс Этажа: Каменный Голем',
        enemy: { name: 'Каменный Голем', sprite: 'golem', hp: 150, maxHp: 150, armor: 15, atk: 22 },
        goal: 'Сложи все элементы массива рун {40, 50, 65} в цикле и нанеси суммарный пробивающий урон Голему (150 HP).',
        hints: [
          'Алгоритм: в цикле от 0 до 2 прибавляй каждый элемент массива runes[i] к переменной sum.',
          'Синтаксис: sum += runes[i]; (или sum = sum + runes[i];).',
          'Код с пропуском:\nfor (int i = 0; i < 3; i++) {\n    sum += runes[___];\n}'
        ],
        starterCode: `#include <iostream>
#include <dungeon>
using namespace std;

int main() {
    int runes[3] = {40, 50, 65};
    int sum = 0;
    for (int i = 0; i < 3; i++) {
        // TODO: прибавь runes[i] к переменной sum
    }
    pierceAttack(sum);
    cout << "Total rune dmg: " << sum << endl;
    return 0;
}`,
        solutionCode: `#include <iostream>
#include <dungeon>
using namespace std;

int main() {
    int runes[3] = {40, 50, 65};
    int sum = 0;
    for (int i = 0; i < 3; i++) {
        sum += runes[i];
    }
    pierceAttack(sum);
    cout << "Total rune dmg: " << sum << endl;
    return 0;
}`,
        validate(result) {
          if (!result.ok) return { passed: false, message: 'Исправь ошибки компиляции!' };
          if (result.stats.totalDamage < 150) {
            return { passed: false, message: `Нанесено ${result.stats.totalDamage} из 150 урона! Посчитай сумму массива runes.` };
          }
          return { passed: true, message: 'Каменный Голем разрушен! Впереди Башня Указателей.' };
        }
      }
    ]
  },

  {
    id: 5,
    title: 'Этаж 5. Башня Ссылок и Указателей',
    topic: 'Указатели (*ptr, &x) и передача по ссылке (int&)',
    unlockedCardId: 'rune_ptr',
    lesson: {
      why: 'Указатели и ссылки позволяют менять переменные напрямую в памяти или внутри других функций без копирования.',
      syntax: `int dmg = 10;
int* ptr = &dmg;   // ptr хранит адрес переменной dmg
*ptr = 85;         // *ptr меняет саму переменную dmg!
void buff(int& x) { x += 10; } // int& — ссылка на переменную`,
      api: ['&x — взять адрес переменной', '*ptr — обратиться к значению по адресу', 'int& — параметр по ссылке']
    },
    theory: `
      <h4>🎯 Указатели и Ссылки</h4>
      <p>Указатель хранит адрес переменной в памяти:</p>
      <pre>int dmg = 20;
int* ptr = &amp;dmg;
*ptr = 80; // меняем dmg напрямую!</pre>
      <p>А передача по ссылке <code>void buff(int&amp; x)</code> позволяет функции изменять внешнюю переменную без копирования.</p>
    `,
    rooms: [
      {
        id: 'f5_r1',
        type: 'battle',
        title: 'Страж Адресов',
        enemy: { name: 'Баг-Страж', sprite: 'demon', hp: 80, maxHp: 80, armor: 10, atk: 18 },
        goal: 'Создай указатель int* ptr = &dmg, измени значение по указателю на >= 80 и нанеси пробивающий удар.',
        hints: [
          'Алгоритм: запиши новое число (>= 80) в память, на которую указывает ptr, используя звёздочку *.',
          'Синтаксис: *ptr = 85; — после этого переменная dmg тоже станет равна 85.',
          'Код с пропуском:\nint* ptr = &dmg;\n*ptr = ___;'
        ],
        starterCode: `#include <iostream>
#include <dungeon>
using namespace std;

int main() {
    int dmg = 10;
    int* ptr = &dmg;
    // TODO: измени значение dmg через указатель *ptr (минимум до 80)
    pierceAttack(dmg);
    cout << "Ptr dmg: " << *ptr << endl;
    return 0;
}`,
        solutionCode: `#include <iostream>
#include <dungeon>
using namespace std;

int main() {
    int dmg = 10;
    int* ptr = &dmg;
    *ptr = 85;
    pierceAttack(dmg);
    cout << "Ptr dmg: " << *ptr << endl;
    return 0;
}`,
        validate(result) {
          if (!result.ok) return { passed: false, message: 'Исправь ошибки компиляции!' };
          if (result.stats.totalDamage < 80) {
            return { passed: false, message: `Нанесено ${result.stats.totalDamage} из 80 урона! Измени значение через *ptr.` };
          }
          return { passed: true, message: 'Указатель сработал безупречно!' };
        }
      },
      {
        id: 'f5_r2',
        type: 'chest',
        title: 'Алтарь Ссылок',
        enemy: { name: 'Алтарь Ссылок', sprite: 'chest', hp: 1, maxHp: 1, armor: 0, atk: 0 },
        goal: 'Допиши функцию void empower(int& hp), чтобы она увеличивала hp по ссылке минимум до 40, и вызови heal(myHeal).',
        hints: [
          'Алгоритм: внутри функции empower прибавь к параметру hp не меньше 25 (так как myHeal изначально 15).',
          'Синтаксис: hp += 30; (благодаря & изменится сама переменная myHeal).',
          'Код с пропуском:\nvoid empower(int& hp) {\n    hp += ___;\n}'
        ],
        starterCode: `#include <iostream>
#include <dungeon>
using namespace std;

void empower(int& hp) {
    // TODO: увеличь hp по ссылке (например, hp += 30;)
}

int main() {
    int myHeal = 15;
    empower(myHeal);
    heal(myHeal);
    cout << "Heal: " << myHeal << endl;
    return 0;
}`,
        solutionCode: `#include <iostream>
#include <dungeon>
using namespace std;

void empower(int& hp) {
    hp += 30;
}

int main() {
    int myHeal = 15;
    empower(myHeal);
    heal(myHeal);
    cout << "Heal: " << myHeal << endl;
    return 0;
}`,
        validate(result) {
          if (!result.ok) return { passed: false, message: 'Исправь ошибки компиляции!' };
          if (result.stats.totalHeal < 40) {
            return { passed: false, message: 'Итоговое лечение должно быть >= 40 HP. Увеличь hp внутри empower().' };
          }
          return { passed: true, message: 'Сила ссылок течёт в твоих венах!' };
        }
      },
      {
        id: 'f5_r3',
        type: 'boss',
        title: 'Босс Этажа: Баг-Демон Памяти',
        enemy: { name: 'Баг-Демон Памяти', sprite: 'demon', hp: 160, maxHp: 160, armor: 20, atk: 24 },
        goal: 'Реализуй обмен значений через указатели swapPtr(&weak, &strong) и нанеси Баг-Демону >= 160 урона.',
        hints: [
          'Алгоритм: сохрани значение *a во временную переменную tmp, запиши *b в *a, а затем tmp в *b.',
          'Синтаксис: int tmp = *a; *a = *b; *b = tmp;',
          'Код с пропуском:\nint tmp = *a;\n*a = *___;\n*b = ___;'
        ],
        starterCode: `#include <iostream>
#include <dungeon>
using namespace std;

void swapPtr(int* a, int* b) {
    // TODO: поменяй местами значения по адресам a и b
}

int main() {
    int weak = 20;
    int strong = 170;
    swapPtr(&weak, &strong);
    pierceAttack(weak);
    castShield();
    cout << "Swapped attack: " << weak << endl;
    return 0;
}`,
        solutionCode: `#include <iostream>
#include <dungeon>
using namespace std;

void swapPtr(int* a, int* b) {
    int tmp = *a;
    *a = *b;
    *b = tmp;
}

int main() {
    int weak = 20;
    int strong = 170;
    swapPtr(&weak, &strong);
    pierceAttack(weak);
    castShield();
    cout << "Swapped attack: " << weak << endl;
    return 0;
}`,
        validate(result) {
          if (!result.ok) return { passed: false, message: 'Исправь ошибки компиляции!' };
          if (result.stats.totalDamage < 160) {
            return { passed: false, message: `Нанесено ${result.stats.totalDamage} из 160 урона! Реализуй обмен в swapPtr.` };
          }
          return { passed: true, message: 'Утечка памяти устранена! Демон повержен!' };
        }
      }
    ]
  },

  {
    id: 6,
    title: 'Этаж 6. Цитадель Архитектора',
    topic: 'ООП: struct, class, конструкторы и методы',
    unlockedCardId: 'blueprint_class',
    lesson: {
      why: 'Структуры и классы позволяют описывать свои сущности (оружие, зелья, заклинания) с собственными данными и методами.',
      syntax: `class Weapon {
public:
    int dmg;                        // Поле класса
    Weapon(int d) { dmg = d; }      // Конструктор
    int combo(int n) { return dmg * n; } // Метод
};`,
      api: ['struct Name { ... }; — структура данных', 'class Name { public: ... }; — класс с методами']
    },
    theory: `
      <h4>🏛️ Структуры и Классы</h4>
      <p>Объединяй данные и поведение в собственные типы:</p>
      <pre>class Weapon {
public:
    int dmg;
    Weapon(int d) { dmg = d; }
    int strike() { return dmg * 2; }
};</pre>
      <p>Создай объект <code>Weapon w(50);</code> и вызывай его методы <code>w.strike()</code>!</p>
    `,
    rooms: [
      {
        id: 'f6_r1',
        type: 'battle',
        title: 'Страж Чертежей',
        enemy: { name: 'Конструкт', sprite: 'golem', hp: 100, maxHp: 100, armor: 10, atk: 20 },
        goal: 'Создай struct Spell с полями power и mult, вычисли power * mult и нанеси >= 100 урона.',
        hints: [
          'Алгоритм: задай полям s.power и s.mult такие значения, чтобы их произведение было >= 100.',
          'Синтаксис: s.power = 25; s.mult = 4;',
          'Код с пропуском:\ns.power = ___;\ns.mult = ___;'
        ],
        starterCode: `#include <iostream>
#include <dungeon>
using namespace std;

struct Spell {
    int power;
    int mult;
};

int main() {
    Spell s;
    s.power = 15;
    s.mult = 2; // TODO: увеличь поля структуры так, чтобы power * mult >= 100
    pierceAttack(s.power * s.mult);
    return 0;
}`,
        solutionCode: `#include <iostream>
#include <dungeon>
using namespace std;

struct Spell {
    int power;
    int mult;
};

int main() {
    Spell s;
    s.power = 25;
    s.mult = 4;
    pierceAttack(s.power * s.mult);
    return 0;
}`,
        validate(result) {
          if (!result.ok) return { passed: false, message: 'Исправь ошибки компиляции!' };
          if (result.stats.totalDamage < 100) {
            return { passed: false, message: `Нанесено ${result.stats.totalDamage} из 100 урона! Усиль поля структуры Spell.` };
          }
          return { passed: true, message: 'Чертёж структуры воплощён в реальность!' };
        }
      },
      {
        id: 'f6_r2',
        type: 'chest',
        title: 'Кузница Классов',
        enemy: { name: 'Наковальня Архитектора', sprite: 'chest', hp: 1, maxHp: 1, armor: 0, atk: 0 },
        goal: 'Допиши метод getPower() в class Potion, чтобы он возвращал >= 45, и вызови heal(p.getPower()).',
        hints: [
          'Алгоритм: измени возвращаемое значение в методе getPower(), например прибавь 20 к base.',
          'Синтаксис: return base + 20;',
          'Код с пропуском:\nint getPower() {\n    return base + ___;\n}'
        ],
        starterCode: `#include <iostream>
#include <dungeon>
using namespace std;

class Potion {
public:
    int base;
    Potion(int b) { base = b; }
    int getPower() {
        // TODO: верни усиленную силу зелья (>= 45)
        return base;
    }
};

int main() {
    Potion p(30);
    heal(p.getPower());
    cout << "Potion power: " << p.getPower() << endl;
    return 0;
}`,
        solutionCode: `#include <iostream>
#include <dungeon>
using namespace std;

class Potion {
public:
    int base;
    Potion(int b) { base = b; }
    int getPower() { return base + 20; }
};

int main() {
    Potion p(30);
    heal(p.getPower());
    cout << "Potion power: " << p.getPower() << endl;
    return 0;
}`,
        validate(result) {
          if (!result.ok) return { passed: false, message: 'Исправь ошибки компиляции!' };
          if (result.stats.totalHeal < 45) {
            return { passed: false, message: 'Зелье должно лечить минимум на 45 HP! Допиши метод getPower().' };
          }
          return { passed: true, message: 'Класс Potion выкован идеально!' };
        }
      },
      {
        id: 'f6_r3',
        type: 'boss',
        title: 'Финальный Босс: Архитектор Бездны',
        enemy: { name: 'Архитектор Бездны', sprite: 'architect', hp: 250, maxHp: 250, armor: 30, atk: 28 },
        goal: 'Допиши класс TitanWeapon (конструктор и метод combo(int hits)), чтобы нанести Архитектору >= 250 урона и поставить щит!',
        hints: [
          'Алгоритм: в методе combo(int hits) умножь поле dmg на количество ударов hits.',
          'Синтаксис: return dmg * hits;',
          'Код с пропуском:\nint combo(int hits) {\n    return dmg * ___;\n}'
        ],
        starterCode: `#include <iostream>
#include <dungeon>
using namespace std;

class TitanWeapon {
public:
    int dmg;
    TitanWeapon(int d) { dmg = d; }
    int combo(int hits) {
        // TODO: верни урон за серию из hits ударов (dmg * hits)
        return dmg;
    }
};

int main() {
    TitanWeapon blade(65);
    castShield();
    pierceAttack(blade.combo(4));
    cout << "Final strike: " << blade.combo(4) << endl;
    return 0;
}`,
        solutionCode: `#include <iostream>
#include <dungeon>
using namespace std;

class TitanWeapon {
public:
    int dmg;
    TitanWeapon(int d) { dmg = d; }
    int combo(int hits) { return dmg * hits; }
};

int main() {
    TitanWeapon blade(65);
    castShield();
    pierceAttack(blade.combo(4));
    cout << "Final strike: " << blade.combo(4) << endl;
    return 0;
}`,
        validate(result) {
          if (!result.ok) return { passed: false, message: 'Исправь ошибки компиляции!' };
          if (result.stats.totalDamage < 250) {
            return { passed: false, message: `Нанесено ${result.stats.totalDamage} из 250 урона! Допиши метод combo() в TitanWeapon.` };
          }
          return { passed: true, message: 'ПОБЕДА! Архитектор Бездны повержен! Ты прошёл C++ Dungeon!' };
        }
      }
    ]
  }
];

export const SANDBOX_TEMPLATE = `#include <iostream>
#include <dungeon>
using namespace std;

// Режим Песочницы: тренируйся на манекене без ограничений!
int main() {
    int hp = getEnemyHp();
    cout << "HP manekena: " << hp << endl;

    for (int i = 0; i < 3; i++) {
        attack(25);
    }
    castShield();
    heal(10);
    return 0;
}`;
