// Напиши функцию getTopCustomers(orders), которая принимает массив заказов и возвращает массив имён топ-3 покупателей (строки), отсортированный по убыванию их общей суммы покупок (только среди оплаченных заказов isPaid === true).
// Что нужно сделать по шагам (всё решается цепочкой методов без циклов for):
// 1. Оставить только оплаченные заказы (isPaid === true).
// 2. Сгруппировать заказы по имени покупателя (customer) и посчитать общую сумму для каждого (amount), собрав объект вида { "Анна": 1500, "Борис": 800, ... }.
// 3. Превратить этот объект в массив пар [имя, сумма] с помощью Object.entries(...).
// 4. Отсортировать пары по сумме по убыванию.
// 5. Взять только первые 3 записи (.slice(0, 3)) и вытащить из них только имена покупателей.
//     Пример работы:
// const orders = [
//     { customer: "Анна", amount: 1200, isPaid: true },
//     { customer: "Борис", amount: 500, isPaid: true },
//     { customer: "Анна", amount: 300, isPaid: true },
//     { customer: "Виктор", amount: 2000, isPaid: false },
//     { customer: "Дарья", amount: 900, isPaid: true },
//     { customer: "Елена", amount: 1800, isPaid: true },
//     { customer: "Борис", amount: 400, isPaid: true }
// ];
//
// getTopCustomers(orders);
// // Суммы оплаченных: Елена (1800), Анна (1500), Борис (900), Дарья (900)
// // → ["Елена", "Анна", "Борис"]

function getTopCustomers(orders) {
    return Object.entries(
        orders
            .filter(order => order.isPaid)
            .reduce((sum, order) => {
                sum[order.customer] = (sum[order.customer] || 0) + order.amount
                return sum
            }, {}))
        .sort((a, b) => b[1] - a[1])
        .slice(0, 3)
        .map(buyer => buyer[0])
}

const orders = [
    {customer: "Анна", amount: 1200, isPaid: true},
    {customer: "Борис", amount: 500, isPaid: true},
    {customer: "Анна", amount: 300, isPaid: true},
    {customer: "Виктор", amount: 2000, isPaid: false},
    {customer: "Дарья", amount: 900, isPaid: true},
    {customer: "Елена", amount: 1800, isPaid: true},
    {customer: "Борис", amount: 400, isPaid: true}
]

console.log(getTopCustomers(orders))