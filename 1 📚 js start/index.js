// console.log(`Hello`);
// console.log(`I like pizza`)



// window.alert(`This is an alert`)
// window.alert(`I like pizza`)

// document.getElementById(`myH1`).textContent = `Hello`;
// document.getElementById(`myP`).textContent = `I like pizza`;



// let username;
// username = window.prompt("What's your username?");
// console.log(username);



// let username;
// document.getElementById("mySubmit").onclick = function() {
//     username = document.getElementById("myText").value;
//     document.getElementById("myH1").textContent = `Hello ${username}`;
// }



// Type conversion

// let age = window.prompt("How old are you?");
// age = Number(age);
// age += 1;

// console.log(age);


// let x = "pizza";
// let y = "pizza";
// let z = "pizza";

// x = Number(x);
// y = String(y);
// z = Boolean(z);

// console.log(x, typeof x);
// console.log(y, typeof y);
// console.log(z, typeof z);



// const = a variable that can't be changed

const PI = 3.14159;
let radius;
let circumference;

// PI = 430.293;   // Error

document.getElementById("mySubmit").onclick = function() {
    radius = document.getElementById("myText").value;
    radius = Number(radius);
    circumference = 2 * PI * radius;
    document.getElementById("myH3").textContent = circumference + "cm";
}


