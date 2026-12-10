// Напиши функцию getPassedStats(students), которая принимает массив студентов (у каждого есть массив оценок grades по разным предметам) и возвращает объект со средним баллом по каждому предмету, учитывая только зачётные оценки (score >= 60).
// • Если по какому-то предмету вообще нет зачётных оценок (все ниже 60), этот предмет в итоговый объект попасть не должен.
// • Средний балл округли до целого числа с помощью Math.round(...).
// • Если массив студентов пустой, верни {}.
// Пример работы:
// const students = [
//     { name: "Иван", grades: [{ subject: "Math", score: 85 }, { subject: "History", score: 45 }] },
//     { name: "Ольга", grades: [{ subject: "Math", score: 95 }, { subject: "History", score: 70 }] },
//     { name: "Пётр", grades: [{ subject: "Math", score: 50 }, { subject: "History", score: 80 }] }
// ];
//
// getPassedStats(students);
// // Math: зачётные 85 и 95 → среднее 90
// // History: зачётные 70 и 80 → среднее 75
// // → { Math: 90, History: 75 }
//
// getPassedStats([]);
// // → {}

function getPassedStats(students) {
    const averageScore = students
        .flatMap(student => student.grades)
        .filter(item => item.score >= 60)
        .reduce((acc, grade) => {
            if (!acc[grade.subject]) {
                acc[grade.subject] = {sum: 0, count: 0}
            }
            acc[grade.subject].sum += grade.score
            acc[grade.subject].count++
            return acc
        }, {})
    return Object.fromEntries(
        Object.entries(averageScore)
            .map(([subject, stats]) =>
                [subject,
                    Math.round(stats.sum / stats.count)
                ]))
}

const students = [{
    name: "Иван",
    grades: [{subject: "Math", score: 85}, {subject: "History", score: 45}]
}, {name: "Ольга", grades: [{subject: "Math", score: 95}, {subject: "History", score: 70}]}, {
    name: "Пётр",
    grades: [{subject: "Math", score: 50}, {subject: "History", score: 80}]
}]

console.log(getPassedStats(students))