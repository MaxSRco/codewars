// Напиши функцию canAccessCourse(user, modules), которая принимает объект пользователя и массив модулей курса и возвращает true, если выполняются оба условия:
// 1. У пользователя есть хотя бы один активный купон на доступ (в массиве user.coupons есть объект с isValid === true).
// 2. Все обязательные модули курса (module.isRequired === true) доступны для его уровня подписки (module.minLevel <= user.level).
//   Если массив modules пустой, второе условие считается выполненным (true).
//   Используй методы массивов (some, every, при необходимости filter) без циклов for.
// Примеры работы:
// const modules = [
//     { title: "Basics", minLevel: 1, isRequired: true },
//     { title: "Advanced", minLevel: 3, isRequired: false },
//     { title: "Practice", minLevel: 2, isRequired: true }
// ];
//
// const user1 = {
//     level: 2,
//     coupons: [{ code: "WELCOME", isValid: false }, { code: "PRO2026", isValid: true }]
// };
//
// const user2 = {
//     level: 1,
//     coupons: [{ code: "PRO2026", isValid: true }]
// };
//
// canAccessCourse(user1, modules); // → true
// canAccessCourse(user2, modules); // → false (Practice требует уровень 2)

function canAccessCourse(user, modules) {
    const hasValidCoupon = user.coupons.some(coupon => coupon.isValid)
    const hasAccessToRequiredModules = modules.filter(module => module.isRequired).every(module => module.minLevel <= user.level)
    return hasValidCoupon && hasAccessToRequiredModules
}

const modules = [
    {title: "Basics", minLevel: 1, isRequired: true},
    {title: "Advanced", minLevel: 3, isRequired: false},
    {title: "Practice", minLevel: 2, isRequired: true}
]

const user1 = {
    level: 2,
    coupons: [{code: "WELCOME", isValid: false}, {code: "PRO2026", isValid: true}]
}

const user2 = {
    level: 1,
    coupons: [{code: "PRO2026", isValid: true}]
}

console.log(canAccessCourse(user1, modules));
console.log(canAccessCourse(user2, modules));