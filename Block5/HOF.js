// Refactor 5 loop based solution ----> HOFs

// 1 ---> E-commerce

let products = [
    { name: "Laptop", price: 80000 },
    { name: "Mouse", price: 2000 },
    { name: "Keyboard", price: 5000 },
    { name: "Monitor", price: 25000 }
];

// let expensiveProducts = [];

// for (let product of products) {
//     if (product.price > 10000) {
//         expensiveProducts.push(product);
//     }
// }

// console.log(expensiveProducts);

let expensiveProduct = products.filter(function(product){
    return product.price > 10000;
});
console.log(expensiveProduct);

// Used filter because to get those products that satisfied a condition i.e price > 10000.

// Problem 2 --->Student system
let students = [
    { name: "Ram", marks: 85 },
    { name: "Sita", marks: 72 },
    { name: "Hari", marks: 91 },
    { name: "John", marks: 64 }
];
// let studentNames = [];
// for (let student of students) {
//     studentNames.push(student.name);
// }
// console.log(studentNames);

let studentName = students.map(function(student){
    return student.name;
});
console.log(studentName);
// Here i used map() beacuse it returns a new array consisting of al the names of students.

//Problem 3 ---> Banking
let transactions = [5000, -2000, 10000, -1500, 3000];

// let total = 0;

// for (let transaction of transactions) {
//     total += transaction;
// }

// console.log(total);

let totalTransaction = transactions.reduce(function(total,amount){
    return total + amount;
});
console.log(totalTransaction);
// here i used reduce() as it returns one final value. also had no break requirement.. 

// Problem 4 ---> Users 
let users = [
    { id: 1, name: "Bruce", active: false },
    { id: 2, name: "Peter", active: true },
    { id: 3, name: "Clark", active: false },
    { id: 4, name: "Barry", active: true }
];

// let activeUser = null;

// for (let user of users) {
//     if (user.active === true) {
//         activeUser = user;
//         break;
//     }
// }

// console.log(activeUser);

let activeUser = users.find(function(user){
    return user.active === true;
});
console.log(activeUser);
// used find because loop had break meaning after finding 1st user with active === True it would stop, in hof we have find that returns us the first matching element and stops.

//5 Problem ---> Game system 
let players = [
    { name: "Bruce", score: 850 },
    { name: "Clark", score: 920 },
    { name: "Barry", score: 780 },
    { name: "Diana", score: 990 }
];

// let hasHighScore = false;

// for (let player of players) {
//     if (player.score >= 900) {
//         hasHighScore = true;
//         break;
//     }
// }

// console.log(hasHighScore);

let hasHighScore = players.some(function(player){
    return player.score>=900;
});
console.log(hasHighScore);

// used some() because it was asking if players has least one item that matches the given condition.
