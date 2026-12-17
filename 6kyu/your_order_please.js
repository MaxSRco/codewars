// Напиши функцию order(words), которая принимает строку words, где каждое слово содержит внутри себя одну цифру (от 1 до 9),
// указывающую на порядковый номер этого слова в итоговой фразе.
// • Нужно расставить слова в правильном порядке по возрастанию спрятанной в них цифры и вернуть собранную строку.
// • Если на вход подана пустая строка "", вернуть пустую строку "".
// • Входная строка содержит только валидные слова с уникальными цифрами от 1 до 9.
// Примеры с Codewars:
// order("is2 Thi1s T4est 3a");               // → "Thi1s is2 3a T4est"
// order("4of Fo1r pe6ople g3ood th5e the2"); // → "Fo1r the2 g3ood 4of th5e pe6ople"
// order("");                                 // → ""

function order(words) {
    return words
        .split(' ')
        .sort((a, b) => a.match(/\d/) - b.match(/\d/))
        .join(' ')
}

console.log(order("is2 Thi1s T4est 3a"))
console.log(order("4of Fo1r pe6ople g3ood th5e the2"))