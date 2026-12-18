// Ты живёшь в городе с идеальной квадратной сеткой улиц. У тебя есть ровно 10 минут до встречи, и ты решил прогуляться.
// Приложение на телефоне генерирует маршрут в виде массива однобуквенных направлений: 'n' (север), 's' (юг), 'w' (запад), 'e' (восток).
// Напиши функцию isValidWalk(walk), которая возвращает true, если маршрут займёт ровно 10 минут (каждый шаг занимает 1 минуту)
// и вернёт тебя ровно в ту же точку, откуда ты вышел; в противном случае функция должна вернуть false.
// • Входной массив всегда непустой и содержит только буквы 'n', 's', 'w', 'e'.
//     Примеры с Codewars:
// isValidWalk(['n','s','n','s','n','s','n','s','n','s']); // → true (ровно 10 шагов и вернулись в ноль)
// isValidWalk(['w','e','w','e','w','e','w','e','w','e','w','e']); // → false (12 шагов — опоздаешь!)
// isValidWalk(['w']); // → false (всего 1 шаг)
// isValidWalk(['n','n','n','s','n','s','n','s','n','s']); // → false (10 шагов, но ушли на север и не вернулись)

// function isValidWalk(walk) {
//     const totalWalk = {n: 0, s: 0, w: 0, e: 0}
//     if (walk.length !== 10) return false
//     walk.reduce((total, dir) => {
//         total[dir]++
//         return total
//     }, totalWalk)
//     return totalWalk.n === totalWalk.s && totalWalk.e === totalWalk.w
// }

function isValidWalk(walk) {
    if (walk.length !== 10) return false
    const totalWalk = {n: 0, s: 0, w: 0, e: 0}
    walk.forEach(dir => totalWalk[dir]++)
    return totalWalk.n === totalWalk.s && totalWalk.e === totalWalk.w
}

console.log(isValidWalk(['n', 's', 'n', 's', 'n', 's', 'n', 's', 'n', 's']))
console.log(isValidWalk(['w', 'e', 'w', 'e', 'w', 'e', 'w', 'e', 'w', 'e', 'w', 'e']))
console.log(isValidWalk(['w']))
console.log(isValidWalk(['n', 'n', 'n', 's', 'n', 's', 'n', 's', 'n', 's']))