// Напиши функцию groupByDepartment(employees), которая принимает массив сотрудников и возвращает объект,
// где ключами являются названия отделов (department), а значениями — массивы имён (name) сотрудников этого отдела
// в том порядке, в котором они шли в исходном списке.
// Используй метод .reduce() без циклов for. Если массив пустой, верни пустой объект {}.
// Пример работы:
// const employees = [
//     { name: "Анна", department: "IT" },
//     { name: "Борис", department: "HR" },
//     { name: "Виктор", department: "IT" },
//     { name: "Дарья", department: "Marketing" },
//     { name: "Елена", department: "HR" }
// ];
//
// groupByDepartment(employees);
// // → {
// //     IT: ["Анна", "Виктор"],
// //     HR: ["Борис", "Елена"],
// //     Marketing: ["Дарья"]
// //   }
//
// groupByDepartment([]);
// // → {}

function groupByDepartment(employees) {
    return employees.reduce((total, employee) => {
        total[employee.department] = [...(total[employee.department] || []), employee.name]
        return total
    }, {})
}

const employees = [
    {name: "Анна", department: "IT"},
    {name: "Борис", department: "HR"},
    {name: "Виктор", department: "IT"},
    {name: "Дарья", department: "Marketing"},
    {name: "Елена", department: "HR"}
]

console.log(groupByDepartment(employees))