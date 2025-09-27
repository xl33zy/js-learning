// class MathUtil {
//     static PI = 3.14159;
//     static getDiameter(radius) {
//         return radius * 2;
//     }
//     static getCircumferrence(radius) {
//         return 2 * this.PI * radius;
//     }
//     static getArea(radius) {
//         return this.PI * radius * radius;
//     }
// }

// console.log(MathUtil.PI);
// console.log(MathUtil.getDiameter(10));
// console.log(MathUtil.getCircumferrence(10));
// console.log(MathUtil.getArea(10));


class User {
    static userCount = 0;

    constructor(username) {
        this.username = username;
        User.userCount++;
    }

    static getUserCount() {
        console.log(`There are ${this.userCount} users`);
    }

    sayHello() {
        console.log(`Hi, I am ${this.username}`);
    }

}

const user1 = new User("Spongebob");
const user2 = new User("Patrick");

console.log(user1.username);
console.log(User.userCount);

user1.sayHello();
user2.sayHello();

User.getUserCount();

