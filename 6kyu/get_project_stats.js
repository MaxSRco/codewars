// Напиши функцию getProjectStats(developers), которая принимает массив разработчиков (у каждого есть массив выполненных задач tasks)
// и возвращает объект со средним временем выполнения задачи (в часах) по каждому проекту (project),
// учитывая только завершённые задачи (isDone === true).
// • Если по какому-то проекту нет завершённых задач, он в итоговый объект попасть не должен.
// • Среднее время округли до целого числа с помощью Math.round(...).
// • Если массив разработчиков пустой, верни {}.
// Пример работы:
// const developers = [
//     {
//         name: "Алексей",
//         tasks: [
//             { project: "CRM", hours: 8, isDone: true },
//             { project: "Landing", hours: 3, isDone: false }
//         ]
//     },
//     {
//         name: "Мария",
//         tasks: [
//             { project: "CRM", hours: 4, isDone: true },
//             { project: "Landing", hours: 5, isDone: true }
//         ]
//     },
//     {
//         name: "Денис",
//         tasks: [
//             { project: "Landing", hours: 7, isDone: true }
//         ]
//     }
// ];
//
// getProjectStats(developers);
// // CRM: завершены 8 и 4 → среднее 6
// // Landing: завершены 5 и 7 → среднее 6
// // → { CRM: 6, Landing: 6 }
//
// getProjectStats([]);
// // → {}

const developers = [
    {
        name: "Алексей",
        tasks: [
            {project: "CRM", hours: 9, isDone: true},
            {project: "Landing", hours: 3, isDone: false}
        ]
    },
    {
        name: "Мария",
        tasks: [
            {project: "CRM", hours: 4, isDone: true},
            {project: "Landing", hours: 5, isDone: true}
        ]
    },
    {
        name: "Денис",
        tasks: [
            {project: "Landing", hours: 7, isDone: true}
        ]
    }
]

function getProjectStats(developers) {
    const doneProjects = developers
        .flatMap(developer => developer.tasks)
        .filter(task => task.isDone)
        .reduce((acc, task) => {
            if (!acc[task.project]) {
                acc[task.project] = {sum: 0, count: 0}
            }
            acc[task.project].sum += task.hours
            acc[task.project].count++
            return acc
        }, {})
    return Object.fromEntries(
        Object.entries(doneProjects)
            .map(([project, time]) =>
                [
                    project,
                    Math.round(time.sum / time.count)
                ]
            )
    )
}

console.log(getProjectStats(developers))