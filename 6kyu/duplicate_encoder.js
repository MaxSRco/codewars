// Напиши функцию duplicateEncode(word), которая принимает строку word и возвращает новую строку,
// где каждый символ заменён на круглую скобку по простому правилу:
//     • Если символ встречается в исходной строке только один раз — замени его на "(".
// • Если символ встречается два или более раз — замени его на ")".
// • Регистр букв не учитывается: 'a' и 'A' считаются одним и тем же символом.
// • Пробелы, цифры и любые знаки препинания (включая сами скобки '(' и ')') считаются обычными символами по тому же правилу!
//     Примеры с Codewars:
// duplicateEncode("din");     // → "((("
// duplicateEncode("recede");  // → "()()()"
// duplicateEncode("Success"); // → ")())())" (буква 's' встречается 3 раза, 'c' — 2 раза)
// duplicateEncode("(( @");    // → "))(("   (скобка '(' встречается 2 раза)

function duplicateEncode(word) {
    const wordToLowerCase = word.toLowerCase().split('')
    const charCounts = wordToLowerCase
        .reduce((count, char) => {
            count[char] = (count[char] || 0) + 1
            return count
        }, {})
    return wordToLowerCase
        .map(char => charCounts[char] === 1 ? '(' : ')')
        .join('')
}

console.log(duplicateEncode("Success"))