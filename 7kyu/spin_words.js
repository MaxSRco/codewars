// Напиши функцию spinWords(sentence), которая принимает строку из одного или нескольких слов (разделённых одним пробелом)
// и возвращает новую строку, в которой все слова из 5 и более букв перевёрнуты задом наперёд, а остальные слова остаются
// без изменений.
//
// Примеры работы:
// spinWords("Hey fellow warriors")      // → "Hey wollef sroirraw"
// spinWords("This is a test")           // → "This is a test"
// spinWords("This is another test")     // → "This is rehtona test"
// spinWords("JavaScript")               // → "tpircSavaJ"
// spinWords("")                         // → ""

function spin_Words(sentence) {
    let reversedSentence = []
    const arrOfWords = sentence.split(' ')
    for (let i = 0; i < arrOfWords.length; i++) {
        arrOfWords[i].length >= 5 ? reversedSentence
            .push(arrOfWords[i]
                .split('')
                .reverse()
                .join('')) : reversedSentence.push(arrOfWords[i])
    }
    return reversedSentence.join(' ')
}

function spinWords(string) {
    return string
        .split(' ')
        .map(word => word.length >= 5 ? word.split('').reverse().join('') : word)
        .join(' ')
}

console.log(spinWords("Hey fellow warriors"))
console.log(spinWords("This is a test"))
console.log(spinWords("This is another test"))