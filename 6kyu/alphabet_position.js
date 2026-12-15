// Напиши функцию alphabetPosition(text), которая принимает строку text и заменяет каждую английскую букву
// на её порядковый номер в алфавите ("a" = 1, "b" = 2, ..., "z" = 26),
// возвращая числа в виде одной строки, разделённой пробелами.
// • Регистр букв не имеет значения: и 'a', и 'A' дают 1.
// • Всё, что не является английской буквой (пробелы, цифры, апострофы, точки и другие знаки препинания), нужно полностью проигнорировать и не включать в результат.
// • Если в строке вообще нет английских букв, вернуть пустую строку "".
//     Пример с Codewars:
//     javascript
// alphabetPosition("The sunset sets at twelve o' clock.");
// // → "20 8 5 19 21 14 19 5 20 19 5 20 19 1 20 20 23 5 12 22 5 15 3 12 15 3 11"
//
// alphabetPosition("123 !@#");
// // → ""

function alphabetPosition(text) {
    return text
        .toLowerCase()
        .split('')
        .filter(el => 'a' <= el && el <= 'z')
        .map(el => el.charCodeAt(0) - 96)
        .join(' ')
}

console.log(alphabetPosition("The sunset sets at twelve o' clock."))