const fruits = [
  { name: "apple", color: "red", calories: 95 },
  { name: "banana", color: "yellow", calories: 105 },
  { name: "orange", color: "orange", calories: 62 },
  { name: "grape", color: "purple", calories: 3 },
  { name: "watermelon", color: "green", calories: 85 },
  { name: "lemon", color: "yellow", calories: 17 },
];

console.log(fruits[0].name);

fruits.push({ name: "kiwi", color: "brown", calories: 42 });

console.log(fruits);

fruits.pop();

console.log(fruits);

fruits.forEach((fruit) => console.log(fruit.name));
const fruitNames = fruits.map((fruit) => fruit.name);
const fruitColors = fruits.map((fruit) => fruit.color);

console.log(fruitNames);
console.log(fruitColors);

const yellowFruits = fruits.filter((fruit) => fruit.color === "yellow");
const lowCalFruits = fruits.filter((fruit) => fruit.calories < 50);

console.log(yellowFruits);
console.log(lowCalFruits);

const totalCalories = fruits.reduce((acc, fruit) => acc + fruit.calories, 0);
const maxFruit = fruits.reduce((max, fruit) =>
  fruit.calories > max.calories ? fruit : max
);

console.log(totalCalories);
console.log(maxFruit);
