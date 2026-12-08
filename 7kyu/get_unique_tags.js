// Напиши функцию, которая принимает массив статей (у каждой статьи есть массив tags)
// и возвращает один плоский массив всех уникальных тегов в нижнем регистре, отсортированный по алфавиту.
// Постарайся решить задачу через цепочку методов массива (без циклов for), используя .flatMap() (или .map().flat()),
// new Set(...) для удаления дубликатов и .sort().
// Примеры работы:
// const articles = [
//     { title: "Intro to JS", tags: ["JavaScript", "Frontend", "Basics"] },
//     { title: "CSS Grid", tags: ["CSS", "frontend", "Layout"] },
//     { title: "Node Streams", tags: ["javascript", "Backend"] }
// ];
//
// getUniqueTags(articles);
// // → ["backend", "basics", "css", "frontend", "javascript", "layout"]
//
// getUniqueTags([]);
// // → []

function getUniqueTags(articles) {
    return [...new Set(articles.flatMap(article => article.tags).map(tag => tag.toLowerCase()))]
        .sort((a, b) => a.localeCompare(b))
}

const articles = [
    {title: "Intro to JS", tags: ["JavaScript", "Frontend", "Basics"]},
    {title: "CSS Grid", tags: ["CSS", "frontend", "Layout"]},
    {title: "Node Streams", tags: ["javascript", "Backend"]}
]

console.log(getUniqueTags(articles))