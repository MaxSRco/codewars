// Напиши функцию getDiscountedEmails(users), которая принимает массив пользователей и возвращает массив email-адресов
// в нижнем регистре только для тех пользователей, которые:
// 1. Активны (isActive === true).
// 2. Имеют возраст 18 лет и старше (age >= 18).
// Пример работы:
// const users = [
//     { email: "Alice@Example.com", age: 25, isActive: true },
//     { email: "bob@example.com", age: 17, isActive: true },
//     { email: "Charlie@Example.com", age: 30, isActive: false },
//     { email: "DAVE@EXAMPLE.COM", age: 18, isActive: true }
// ];
//
// getDiscountedEmails(users);
// // → ["alice@example.com", "dave@example.com"]

function getDiscountedEmails(users) {
    return users.filter(user => user.isActive && user.age >= 18).map(user => user.email.toLowerCase())
}

const users = [
    {email: "Alice@Example.com", age: 25, isActive: true},
    {email: "bob@example.com", age: 17, isActive: true},
    {email: "Charlie@Example.com", age: 30, isActive: false},
    {email: "DAVE@EXAMPLE.COM", age: 18, isActive: true}
]

console.log(getDiscountedEmails(users))