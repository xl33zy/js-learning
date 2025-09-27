// const numbers = [1, 2, 3, 4, 5];

// const squared = numbers.map(square)
// console.log(squared);

// function square(element) {
//     return Math.pow(element, 2);
// }


// const students = ["Spongebob", "Patrick", "Sandy", "Squidward", "Mr. Krabs"];
// const studentsUppercase = students.map(upppercase);
// console.log(studentsUppercase);

// function upppercase(element) {
//     return element.toUpperCase();
// }

// function lowercase(element) {
//     return element.toLowerCase();
// }


const dates = ["2024-1-10", "2025-2-20", "2026-3-30"];
const formattedDates = dates.map(formatDates);
console.log(formattedDates);

function formatDates(element) {
    const parts = element.split("-");
    return `${parts[1]}/${parts[2]}/${parts[0]}`
}
