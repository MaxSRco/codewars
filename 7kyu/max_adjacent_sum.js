// Задача: Максимальная сумма пары соседних элементов
//
// Напиши функцию maxAdjacentSum(numbers), которая принимает массив чисел и возвращает наибольшую сумму двух соседних элементов.
// Если в массиве меньше двух элементов (пустой или всего одно число), функция должна вернуть null.
// Примеры работы:
// maxAdjacentSum([1, 5, 3, 9, 2])    // → 12 (пара 3 и 9)
// maxAdjacentSum([-10, -3, -5, -2])  // → -7 (пара -5 и -2)
// maxAdjacentSum([4, 4, 4])          // → 8
// maxAdjacentSum([7])                // → null
// maxAdjacentSum([])                 // → null
//
// Подсказка: Обрати внимание на пример с отрицательными числами — подумай, чем лучше инициализировать начальное значение максимума,
// чтобы код не сломался, если все суммы окажутся меньше нуля.

function maxAdjacentSum(numbers) {
    if (numbers.length < 2) return null
    let maxSum = -Infinity
    for (let i = 0; i < numbers.length - 1; i++) {
        const currentSum = numbers[i] + numbers[i + 1]
        maxSum = Math.max(maxSum, currentSum)
    }
    return maxSum
}

console.log(maxAdjacentSum([1, 5, 3, 9, 2]))
console.log(maxAdjacentSum([-10, -3, -5, -2]))
console.log(maxAdjacentSum([4, 4, 4]))
console.log(maxAdjacentSum([7]))
console.log(maxAdjacentSum([]))