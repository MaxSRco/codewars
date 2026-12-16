// Напиши функцию duplicateCount(text), которая принимает строку text и возвращает количество уникальных символов (букв и цифр),
// которые встречаются во входной строке два или более раз (то есть являются дубликатами).
// • Регистр букв не имеет значения: 'a' и 'A' считаются одним и тем же символом.
// • Входная строка содержит только английские буквы (строчные и заглавные) и цифры.
// • Если повторяющихся символов нет или строка пустая, вернуть 0.
// Примеры с Codewars:
//     javascript
// duplicateCount("");                 // → 0
// duplicateCount("abcde");            // → 0 (все символы по 1 разу)
// duplicateCount("aabbcde");          // → 2 ('a' и 'b' встречаются по 2 раза)
// duplicateCount("aabBcde");          // → 2 ('a' — 2 раза, 'b'/'B' — 2 раза)
// duplicateCount("indivisibility");   // → 1 (только 'i' встречается 6 раз)
// duplicateCount("Indivisibilities"); // → 2 ('i' — 7 раз, 's' — 2 раза)
// duplicateCount("aA11");             // → 2 ('a' и '1' по 2 раза)

function duplicateCount(text) {
    const charCount = text
        .toLowerCase()
        .split('')
        .reduce((count, char) => {
            count[char] = (count[char] || 0) + 1
            return count
        }, {})
    return Object.values(charCount).filter(value => (value >= 2)).length
}

console.log(duplicateCount("Indivisibilities"))
console.log(duplicateCount("aA11"))
console.log(duplicateCount("indivisibility"))