// const person = {
//   fullName: "Spongebob Squarepants",
//   age: 30,
//   isStudent: true,
//   hobbies: ["jellyfishing", "blowing bubbles", "karate"],
//   address: {
//     street: "123 Ocean Ave",
//     city: "Bikini Bottom",
//     country: "Pacific Ocean",
//   },
// };

// console.log(person.fullName);
// console.log(person.age);
// console.log(person.isStudent);
// console.log(person.hobbies);
// console.log(person.hobbies[0]);
// console.log(person.address.street);

// for (const property in person.address) {
//   console.log(person.address[property]);
// }

//

class Person {
  constructor(name, age, ...address) {
    this.name = name;
    this.age = age;
    this.address = new Address(...address);
  }
}

class Address {
  constructor(street, city, country) {
    this.street = street;
    this.city = city;
    this.country = country;
  }
}

const person1 = new Person(
  "Spongebob Squarepants",
  30,
  "123 Ocean Ave",
  "Bikini Bottom",
  "Pacific Ocean"
);

const person2 = new Person(
  "Patrick Star",
  25,
  "456 Rock St",
  "Bikini Bottom",
  "Pacific Ocean"
);

console.log(person1.address);
console.log(person2.address);
