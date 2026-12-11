// Напиши функцию arrayDiff(a, b), которая принимает два массива чисел a и b, и удаляет из массива a все элементы,
// которые присутствуют в массиве b (включая все их повторения), сохраняя исходный порядок остальных элементов.
// Исходные массивы a и b не должны изменяться.
// Примеры работы:
// arrayDiff([1, 2], [1])             // → [2]
// arrayDiff([1, 2, 2, 2, 3], [2])    // → [1, 3]
// arrayDiff([1, 2, 3], [1, 2])       // → [3]
// arrayDiff([1, 2, 3], [])           // → [1, 2, 3]
// arrayDiff([], [1, 2])              // → []

function arrayDiff(a, b) {
    let resArr = [...a]
    for (let i = 0; i < b.length; i++) {
        resArr = resArr.filter(el => el !== b[i])
    }
    return resArr
}

console.log(arrayDiff([1, 2], [1]))
console.log(arrayDiff([1, 2, 2, 2, 3], [2]))
console.log(arrayDiff([1, 2, 3], []))
console.log(arrayDiff([], [1, 2]))