// Напиши функцию summarizeSales(orders), которая принимает массив заказов и возвращает объект,
// где ключами являются названия категорий (category), а значениями — общая сумма выручки по каждой категории (price * quantity).
// Используй метод .reduce() без внешних циклов for. Если массив заказов пустой, функция должна вернуть пустой объект {}.
// Пример работы:
// const orders = [
//     { product: "Laptop", category: "Electronics", price: 1000, quantity: 1 },
//     { product: "Mouse", category: "Electronics", price: 50, quantity: 2 },
//     { product: "Coffee", category: "Food", price: 15, quantity: 3 },
//     { product: "Bread", category: "Food", price: 5, quantity: 4 }
// ];
//
// summarizeSales(orders);
// // → { Electronics: 1100, Food: 65 }
//
// summarizeSales([]);
// // → {}

// function summarizeSales(orders) {
//     const totalOfCategory = {}
//     for (const el of orders) {
//         totalOfCategory[el.category] = (totalOfCategory[el.category] || 0) + el.price * el.quantity
//     }
//     return totalOfCategory
// }

function summarizeSales(orders) {
    return orders.reduce((total, order) => {
        total[order.category] = (total[order.category] || 0) + order.price * order.quantity
        return total
    }, {})
}

const orders = [
    {product: "Laptop", category: "Electronics", price: 1000, quantity: 1},
    {product: "Mouse", category: "Electronics", price: 50, quantity: 2},
    {product: "Coffee", category: "Food", price: 15, quantity: 3},
    {product: "Bread", category: "Food", price: 5, quantity: 4}
]

console.log(summarizeSales(orders))
console.log(summarizeSales([]))