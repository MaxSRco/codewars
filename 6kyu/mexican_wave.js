// Напиши функцию wave(str), которая принимает строку в нижнем регистре и возвращает массив строк,
// имитирующий «мексиканскую волну» на стадионе — где каждая буква по очереди становится заглавной, а остальные остаются строчными.
// • Важное правило: если текущий символ — пробел ' ', он не может «встать» на стадионе, поэтому пропускаем его
// (в итоговом массиве должно быть столько строк, сколько в исходной строке букв, а не пробелов!).
// • Если на вход подана пустая строка "", вернуть пустой массив [].
// Примеры с Codewars:
// wave("hello");
// // → ["Hello", "hEllo", "heLlo", "helLo", "hellO"]
//
// wave("two words");
// // → ["Two words", "tWo words", "twO words", "two Words", "two wOrds", "two woRds", "two worDs", "two wordS"]
//
// wave(" gap ");
// // → [" Gap ", " gAp ", " gaP "]
//
// wave("");
// // → []

function wave(str) {
    return [...str]
        .map((letter, index) => (str.slice(0, index) + letter.toUpperCase() + str.slice(index + 1)))
        .filter(el => el !== str)
}

console.log(wave("two words"))