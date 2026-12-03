// Задача: Самая длинная чередующаяся серия (чёт / нечёт)
//
// Напиши функцию longestAlternatingParity(numbers), которая принимает массив целых чисел и возвращает длину самой длинной непрерывной последовательности, в которой чётные и нечётные числа строго чередуются (чётное → нечётное → чётное и т.д.).
// Если массив пустой, функция должна вернуть 0.
// Примеры работы:
//     javascript
// longestAlternatingParity([1, 2, 3, 4, 5])       // → 5 (весь массив чередуется)
// longestAlternatingParity([1, 3, 2, 4, 5, 6, 8]) // → 4 (серия [3, 2, 4, 5])
// longestAlternatingParity([2, 4, 6, 8])          // → 1 (нет чередования)
// longestAlternatingParity([-3, -2, -1, 0, -5])   // → 5 (отрицательные тоже считаются!)
// longestAlternatingParity([7])                   // → 1
// longestAlternatingParity([])                    // → 0
// Используйте код с осторожностью.
// Подсказка (важный подвох JS!): В JavaScript остаток от деления отрицательного нечётного числа на 2 даёт -1, а не 1 (-3 % 2 === -1). Учти это при сравнении чётности двух соседних чисел, чтобы условие не сломалось на отрицательных элементах.

function longestAlternatingParity(numbers) {
    if (numbers.length === 0) return 0
    let currentLength = 1
    let maxLength = 1
    for (let i = 0; i < numbers.length - 1; i++) {
        if (( numbers[i] % 2 === 0 ) && ( numbers[i + 1] % 2 !== 0 )
            || ( numbers[i] % 2 !== 0 ) && ( numbers[i + 1] % 2 === 0 )) ++currentLength
        else currentLength = 1
        maxLength = Math.max(maxLength, currentLength)
    }
    return maxLength
}

console.log(longestAlternatingParity([1, 2, 3, 4, 5]))
console.log(longestAlternatingParity([1, 3, 2, 4, 5, 6, 8]))
console.log(longestAlternatingParity([2, 4, 6, 8]))
console.log(longestAlternatingParity([-3, -2, -1, 0, -5]))
console.log(longestAlternatingParity([7]))
console.log(longestAlternatingParity([]))