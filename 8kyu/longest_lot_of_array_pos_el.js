// Самая длинная серия
// Верни длину самой длинной последовательности идущих подряд чисел больше нуля.
// Ноль и отрицательные числа прерывают последовательность. Если положительных чисел нет, верни 0.
//
// longestPositiveRun([2, 5, -1, 4, 3, 0, 7]) → 2
// longestPositiveRun([1, 2, 3, 4]) → 4
// longestPositiveRun([-1, 0, -2]) → 0
//
// Отслеживай длину текущей серии и максимальную длину. Если число не больше нуля, текущая серия начинается заново.

function longestPositiveRun(numbers) {
    // Твой код здесь
    let currentLength = 0
    let maxLength = 0
    for (const num of numbers) {
        num > 0 ? currentLength ++ : currentLength = 0
        if (maxLength < currentLength) maxLength = currentLength
    }
    return maxLength
}

console.log(longestPositiveRun([2, 5, - 1, 4, 3, 0, 7]))
console.log(longestPositiveRun([1, 2, 3, 4]))
console.log(longestPositiveRun([- 1, 0, - 2]))