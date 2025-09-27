// const myHeading = document.getElementById("my-heading");
// myHeading.style.backgroundColor = "yellow";
// myHeading.style.textAlign = "center";

// console.log(myHeading);

//

// const fruits = document.getElementsByClassName("fruits");
// // fruits[0].style.backgroundColor = "yellow";

// console.log(fruits);

// // for (let fruit of fruits) {
// //     fruit.style.backgroundColor = "yellow";
// // }

// Array.from(fruits).forEach((fruit) => {
//     fruit.style.backgroundColor = "yellow";
// });

//

// const h4Elements = document.getElementsByTagName("h4");
// const liElements = document.getElementsByTagName("li");

// // console.log(liElements);
// // console.group(h4Elements);

// h4Elements[0].style.backgroundColor = "yellow";
// h4Elements[1].style.backgroundColor = "lightblue";

// for (let h4 of h4Elements) {
//     h4.style.textAlign = "center";
// }

// for (let liElement of liElements) {
//     liElement.style.backgroundColor = "lightgreen";
// }

// Array.from(h4Elements).forEach((h4) => {
//     h4.style.fontFamily = "Arial, sans-serif";
// });

// Array.from(liElements).forEach((li) => {
//     li.style.listStyleType = "square";
// });

//

// const fruitElement = document.querySelector(".fruits");
// const liElement = document.querySelector("li");

// fruitElement.style.backgroundColor = "yellow";
// liElement.style.backgroundColor = "lightblue";

//

const fruits = document.querySelectorAll(".fruits");
const liElements = document.querySelectorAll("li");

fruits[0].style.backgroundColor = "yellow";
liElements[0].style.backgroundColor = "lightblue";

console.log(fruits);
console.log(liElements);

fruits.forEach((fruit) => {
    fruit.style.textAlign = "center";
});
