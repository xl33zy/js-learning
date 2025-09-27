// try {
//   console.log(x);
// } catch (error) {
//   console.error("x is not defined");
// } finally {
//   console.log("This will always run");
// }
// console.log("Program continues...");

//

try {
  const dividend = Number(window.prompt("Enter dividend:"));
  const divisor = Number(window.prompt("Enter divisor:"));

  if (divisor == 0) {
    throw new Error("Division by zero is not allowed");
  }
  if (isNaN(dividend) || isNaN(divisor)) {
    throw new Error("Invalid input: Please enter numeric values");
  }

  const result = dividend / divisor;
  console.log(result);
} catch (error) {
  console.error(error);
}

console.log("Program continues...");
