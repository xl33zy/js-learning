const person1 = {
    name: "Spongebob",
    favFood: "hamburgers",
    sayHello: function() { console.log(`Hi, I am ${this.name}`) },
    eat: function(){console.log(`${this.name} is eating ${this.favFood}`)}
}

const person2 = {
    name: "Patrick",
    favFood: "pizza",
    sayHello: () => {console.log(`Hi, I am ${this.name}`)},         // this - windows. name не видит
    eat: () => {console.log(`${this.name} is eating ${this.favFood}`)}  // здесь тоже
}

console.log(this);

person1.sayHello();
person1.eat();

person2.sayHello();
person2.eat();

