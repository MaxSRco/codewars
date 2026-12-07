// Напиши функцию makeAcronym(sentence), которая принимает строку-предложение (слова разделены одним пробелом)
// и возвращает акроним в верхнем регистре, составленный из первых букв только тех слов, длина которых строго больше 3 символов.
// Если подходящих слов нет или строка пустая, функция должна вернуть пустую строку "".

function makeAcronym(sentence) {
    const words = sentence.split(' ')
    let acronym = ''
    for (let i = 0; i < words.length; i++) {
        if (words[i].length > 3) acronym += words[i].at(0).toUpperCase()
    }
    return acronym
}

console.log(makeAcronym("For your information"))
console.log(makeAcronym(""))