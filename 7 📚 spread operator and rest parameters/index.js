// Spread operator
// let numbers = [1, 2, 3, 4, 5];
// let maximum = Math.max(...numbers);
// let minimum = Math.min(...numbers);

// console.log(minimum);
// console.log(maximum);


// let username = "xl33zy";

// let letters = [...username];
// console.log(letters);

// let joined = letters.join("-");
// console.log(joined);


// let fruits = ["apple", "banana", "orange"];
// // let newFruits = [...fruits];
// let vegetables = ["carrot", "spinach", "lettuce"];
// let foods = [...fruits, ...vegetables, "eggs", "milk"];

// console.log(foods);
// // console.log(newFruits);



//Rest parameters
// function openFridge(...foods) {
//     console.log(...foods);
// } 
// function getFood(...foods) {
//     return foods;
// }

// let food1 = "pizza";
// let food2 = "pasta";
// let food3 = "salad";
// let food4 = "steak";

// openFridge(food1, food2, food3, food4);

// const foods = getFood(food1, food2, food3, food4);
// console.log(foods);


// function sum(...numbers) {
//     let result = 0;
//     for(let number of numbers) {
//         result += number;
//     }
//     return result;
// }

// function getAverage(...numbers) {
//     let result = 0;
//     for(let number of numbers) {
//         result += number;
//     }
//     return result / numbers.length;
// }

// const total = sum(1, 2, 3, 4, 5);
// console.log(total);

// const average = getAverage(1, 2, 3, 4, 5);
// console.log(average);


function combineStrings(...strings) {
    return strings.join(" ");
}
const fullName = combineStrings("Mr.", "Spongebob", "Squarepants", "III");
console.log(fullName);
