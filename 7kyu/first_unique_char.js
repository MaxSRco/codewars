// Напиши функцию firstUniqueChar(str), которая принимает строку из строчных букв без пробелов и возвращает первый символ,
// который встречается в строке ровно один раз (или null, если таких символов нет или строка пустая).
// Примеры:
// firstUniqueChar("swiss")      → "w"
// firstUniqueChar("aabbcc")     → null
// firstUniqueChar("javascript") → "j"
// firstUniqueChar("")           → null

function firstUniqueChar(str) {
    const counts = {}
    for (const letter of str) {
        counts[letter] = (counts[letter] || 0) + 1
    }
    for (const letter of str) {
        if (counts[letter] === 1) return letter
    }
    return null
}

console.log(firstUniqueChar("swiss"))
console.log(firstUniqueChar("aabbcc"))
console.log(firstUniqueChar("javascript"))
console.log(firstUniqueChar(""))