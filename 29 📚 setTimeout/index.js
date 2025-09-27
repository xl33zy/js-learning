// function sayHello() {
//   window.alert("Hello!");
// }

// setTimeout(sayHello, 2000);

//

// setTimeout(function () {
//   window.alert("Hello after 2 seconds!");
// }, 2000);

//

// const timeout = setTimeout(() => {
//   window.alert("Hello after 2 seconds!");
// }, 2000);

// clearTimeout(timeout);

//

let timeoutId;

function startTimer() {
  timeoutId = setTimeout(() => window.alert("Hello"), 2000);
  console.log("STARTED");
}

function stopTimer() {
  clearTimeout(timeoutId);
  console.log("STOPPED");
}
