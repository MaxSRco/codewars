// Напиши функцию formatCriticalAlerts(alerts), которая принимает массив системных уведомлений и возвращает одну строку со списком актуальных инцидентов, отсортированных по важности.
//     Что нужно сделать:
//     1. Оставить только нерешённые инциденты (isResolved === false) с уровнем важности level >= 3 (из 5).
// 2. Отсортировать их:
//     • Сначала по убыванию level (от самых критичных 5 к менее критичным 3).
// • Если level у двух инцидентов одинаковый — отсортировать их по алфавиту по названию сервиса service (через .localeCompare()).
// 3. Превратить каждый инцидент в строку формата: "[Уровень X] Сервис: Сообщение" (например, "[Уровень 5] Auth: Token expired").
// 4. Склеить все получившиеся строки через перенос строки "\n" с помощью .join("\n"). Если подходящих инцидентов нет, вернуть пустую строку "".
//     Пример работы:
//     javascript
// const alerts = [
//     { service: "Payment", level: 4, message: "Gateway timeout", isResolved: false },
//     { service: "Auth", level: 5, message: "Token expired", isResolved: false },
//     { service: "Billing", level: 5, message: "Invoice failed", isResolved: true },
//     { service: "Cache", level: 2, message: "High memory", isResolved: false },
//     { service: "Analytics", level: 4, message: "Queue lag", isResolved: false }
// ];
//
// formatCriticalAlerts(alerts);
// // →
// // "[Уровень 5] Auth: Token expired
// // [Уровень 4] Analytics: Queue lag
// // [Уровень 4] Payment: Gateway timeout"
//
// formatCriticalAlerts([]);
// // → ""

function formatCriticalAlerts(alerts) {
    return alerts
        .filter(alert => !alert.isResolved && alert.level >= 3)
        .sort((a, b) => b.level - a.level || a.service.localeCompare(b.service))
        .map(alert => `[Уровень ${alert.level}] ${alert.service}: ${alert.message}`).join('\n');
}

const alerts = [
    {service: "Payment", level: 4, message: "Gateway timeout", isResolved: false},
    {service: "Auth", level: 5, message: "Token expired", isResolved: false},
    {service: "Billing", level: 5, message: "Invoice failed", isResolved: true},
    {service: "Cache", level: 2, message: "High memory", isResolved: false},
    {service: "Analytics", level: 4, message: "Queue lag", isResolved: false}
]

console.log(formatCriticalAlerts(alerts))