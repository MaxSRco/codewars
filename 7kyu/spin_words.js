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

function spinWords(sentence) {
    let reversedSentence = []
    const arrOfWords = sentence.split(' ')
    for (let i = 0; i < arrOfWords.length; i++) {
        if (arrOfWords[i].length >= 5) reversedSentence.push(arrOfWords[i].split('').reverse().join(''))
        else reversedSentence.push(arrOfWords[i])
    }
    return reversedSentence.join(' ')
}

console.log(spinWords("Hey fellow warriors"))
console.log(spinWords("This is a test"))
console.log(spinWords("This is another test"))