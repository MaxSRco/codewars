// Напиши функцию solution(str), которая разбивает строку str на массив пар из двух символов.
// • Если в строке нечётное количество символов, недостающий второй символ в последней паре нужно
// заменить символом нижнего подчёркивания '_'.
// • Если на вход подана пустая строка "", вернуть пустой массив [].
//     Примеры с Codewars:
// solution("abc");    // → ["ab", "c_"]
// solution("abcdef"); // → ["ab", "cd", "ef"]
// solution("a");      // → ["a_"]
// solution("");       // → []

function solution(str) {
    if (!str) return []
    const arr = []
    if (str.length % 2 !== 0) str += '_'
    for (let i = 0; i < str.length; i += 2) {
        arr.push(str.slice(i, i + 2))
    }
    return arr
}

console.log(solution("abc"))
console.log(solution(""))
console.log(solution("abcdef"))