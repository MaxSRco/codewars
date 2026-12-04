// Задача: Таблица лидеров турнира
//
// Напиши функцию sortLeaderboard(players), которая принимает массив объектов-игроков (у каждого есть имя name и очки score)
// и возвращает новый отсортированный массив:
// 1. Сначала по убыванию очков (score от большего к меньшему).
// 2. Если у игроков одинаковое количество очков, отсортируй их по алфавиту по имени (name от A до Z).
// 3. Исходный массив players не должен изменяться.
// Примеры работы:
// const players = [
//     { name: "Alice", score: 120 },
//     { name: "Bob", score: 150 },
//     { name: "Charlie", score: 120 },
//     { name: "Dave", score: 90 }
// ];
//
// sortLeaderboard(players);
// // → [
// //     { name: "Bob", score: 150 },
// //     { name: "Alice", score: 120 },
// //     { name: "Charlie", score: 120 },
// //     { name: "Dave", score: 90 }
// //   ]
//
// sortLeaderboard([]); // → []
// Используйте код с осторожностью.
// Подсказка: Вспомни, что в функции сравнения (a, b) => ... при равенстве очков b.score - a.score возвращает 0
// а 0 в JavaScript — это ложное значение falsy, так что можно удобно использовать логическое «ИЛИ» || и строковый метод localeCompare()).

function sortLeaderboard(players) {
    if (players.length === 0) return []
    return [...players].sort((a, b) => ( b.score - a.score ) || a.name.localeCompare(b.name))
}

console.log(sortLeaderboard([
    {name: "Alice", score: 120},
    {name: "Bob", score: 150},
    {name: "Charlie", score: 120},
    {name: "Dave", score: 90}
]))