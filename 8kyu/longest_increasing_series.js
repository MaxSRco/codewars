// Самая длинная возрастающая серия
// Верни длину самой длинной строго возрастающей последовательности соседних элементов массива.
// Каждый следующий элемент должен быть больше предыдущего. Если массив пустой, верни 0.
//
// longestIncreasingRun([1, 2, 2, 4, 3, 5, 7]) → 3
// longestIncreasingRun([-3, -2, -1, 4]) → 4
// longestIncreasingRun([5, 4, 3, 2]) → 1
//
// Сравнивай каждый элемент с предыдущим и отслеживай длину текущей и максимальной серии.

function longestIncreasingRun(numbers) {
    // Твой код здесь
    if (numbers.length === 0) return 0
    let currentLength = 1
    let maxLength = 1
    for (let i = 0; i < numbers.length - 1; i++) {
        currentLength = numbers[i] < numbers[i + 1] ? ++currentLength : 1
        maxLength = Math.max(maxLength, currentLength)
    }
    return maxLength
}

console.log(longestIncreasingRun([1, 2, 2, 4, 3, 5, 7]))
console.log(longestIncreasingRun([-3, -2, -1, 4]))
console.log(longestIncreasingRun([5, 4, 3, 2]))