// const element = document.getElementById("fruits");
// const firstChild = element.firstElementChild;
// firstChild.style.backgroundColor = "yellow";

//

// const ulElements = document.querySelectorAll("ul");

// ulElements.forEach((ulElement) => {
//     const firstChild = ulElement.firstElementChild;
//     firstChild.style.backgroundColor = "yellow";
// });

//

// const element = document.getElementById("fruits");
// const lastChild = element.lastElementChild;
// lastChild.style.backgroundColor = "yellow";

//

// const ulElements = document.querySelectorAll("ul");
// ulElements.forEach((ulElement) => {
//     const lastChild = ulElement.lastElementChild;
//     lastChild.style.backgroundColor = "yellow";
// });

//

// const element = document.getElementById("apple");
// const nextSibling = element.nextElementSibling;
// nextSibling.style.backgroundColor = "yellow";

//

// const element = document.getElementById("banana");
// const previousSibling = element.previousElementSibling;
// previousSibling.style.backgroundColor = "yellow";

//

// const element = document.getElementById("apple");
// const parent = element.parentElement;
// parent.style.backgroundColor = "yellow";

//

const element = document.getElementById("fruits");
const children = element.children;

Array.from(children).forEach((child) => {
    child.style.backgroundColor = "yellow";
});
