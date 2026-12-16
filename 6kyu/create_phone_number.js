// Напиши функцию createPhoneNumber(numbers), которая принимает массив из 10 целых чисел (от 0 до 9)
// и возвращает строку в формате американского телефонного номера: "(123) 456-7890".
// • Обрати внимание на пробел после закрывающей скобки ) и дефис после шестой цифры.
// • Исходный массив numbers изменять не нужно.
//     Примеры с Codewars:
// createPhoneNumber([1, 2, 3, 4, 5, 6, 7, 8, 9, 0]); // → "(123) 456-7890"
// createPhoneNumber([1, 1, 1, 1, 1, 1, 1, 1, 1, 1]); // → "(111) 111-1111"

// function createPhoneNumber(numbers) {
//     return `(${numbers[0]}${numbers[1]}${numbers[2]}) ${numbers[3]}${numbers[4]}${numbers[5]}-${numbers[6]}${numbers[7]}${numbers[8]}${numbers[9]}`
// }

console.log(createPhoneNumber([1, 2, 3, 4, 5, 6, 7, 8, 9, 0]))

function createPhoneNumber(numbers) {
    return numbers.reduce((mask, num) => mask.replace('x', num), '(xxx) xxx-xxxx')
}