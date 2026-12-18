// Напиши функцию toCamelCase(str), которая преобразует слова, разделённые дефисами - или нижними подчёркиваниями _, в camelCase.
// Первое слово должно сохранить свой исходный регистр первой буквы (стать заглавным только если оно
// изначально начиналось с заглавной буквы — то есть в стиле UpperCamelCase / PascalCase).
// Все последующие слова всегда начинаются с заглавной буквы.
// Если на вход подана пустая строка "", вернуть пустую строку "".
//
// Примеры с Codewars:
// toCamelCase("the-stealth-warrior"); // → "theStealthWarrior"
// toCamelCase("The_Stealth_Warrior"); // → "TheStealthWarrior"
// toCamelCase("The_Stealth-Warrior"); // → "TheStealthWarrior" (разделители могут быть смешанными!)
// toCamelCase("");                    // → ""

function toCamelCase(str) {
    if (!str) return ''
    return str
        .split(/[-_]/)
        .map((word, index) => index !== 0 ? word[0].toUpperCase() + word.slice(1) : word)
        .join('')
}

console.log(toCamelCase("the-stealth-warrior"))
console.log(toCamelCase("The_Stealth-Warrior"))
console.log(toCamelCase(""))