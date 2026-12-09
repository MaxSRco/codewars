// Напиши функцию findAvailableSlot(slots, minDuration), которая принимает массив временных слотов и минимально нужную
// длительность встречи в минутах, и возвращает первый подходящий свободный слот (сам объект), у которого:
// 1. Слот свободен (isBooked === false).
// 2. Его длительность не меньше нужной (duration >= minDuration).
//    Если подходящего слота нет — функция должна вернуть null (обрати внимание:
//    сам метод .find() по умолчанию возвращает undefined, поэтому понадобится небольшой штрих, чтобы превратить его в null).
// Примеры работы:
// const slots = [
//     { time: "10:00", duration: 30, isBooked: true },
//     { time: "11:00", duration: 20, isBooked: false },
//     { time: "12:00", duration: 45, isBooked: false },
//     { time: "14:00", duration: 60, isBooked: false }
// ];
//
// findAvailableSlot(slots, 30); // → { time: "12:00", duration: 45, isBooked: false }
// findAvailableSlot(slots, 90); // → null
// findAvailableSlot([], 30);    // → null

function findAvailableSlot(slots, minDuration) {
    return slots.find(slot => !slot.isBooked && slot.duration >= minDuration) ?? null
}

const slots = [
    {time: "10:00", duration: 30, isBooked: true},
    {time: "11:00", duration: 20, isBooked: false},
    {time: "12:00", duration: 45, isBooked: false},
    {time: "14:00", duration: 60, isBooked: false}
]

console.log(findAvailableSlot(slots, 30))
console.log(findAvailableSlot(slots, 90))
console.log(findAvailableSlot([], 30))