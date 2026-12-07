// Напиши функцию findTheKey(message, code), которая принимает:
// 1. message — исходную строку из строчных латинских букв (например, "scout").
// 2. code — массив зашифрованных чисел (например, ``).
//     Функция должна вернуть самое короткое целое число — ключ (например, 1939).
//     Примеры работы:
// findTheKey("scout", [20, 12, 18, 30, 21]);  =>  1939
// findTheKey("masterpiece", [14, 10, 22, 29, 6, 27, 19, 18, 6, 12, 8]);  =>  1939
// findTheKey("nomoretears", [15, 17, 14, 17, 19, 7, 21, 7, 2, 20, 20]);  =>  12

function findTheKey(message, code) {
    const alphabet = 'abcdefghijklmnopqrstuvwxyz'.split('')
    let res = []
    for (let i = 0; i < message.length; i++) {
        let key = code[i] - alphabet.indexOf(message[i]) - 1
        res.push(key)
    }
    for (let len = 1; len <= res.length; len++) {
        let isMatch = true
        for (let j = 0; j < res.length; j++) {
            if (res[j] !== res[j % len]) {
                isMatch = false
                break
            }
        }
        if (isMatch) return +res.slice(0, len).join('')
    }
}

console.log(findTheKey("scout", [20, 12, 18, 30, 21]))
console.log(findTheKey("nomoretears", [15, 17, 14, 17, 19, 7, 21, 7, 2, 20, 20]))