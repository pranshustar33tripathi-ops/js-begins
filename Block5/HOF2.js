// Mini  Refactoring challenges
// 1 ---> Challenge Orders

let orders = [
    { id: 101, amount: 5000, status: "completed" },
    { id: 102, amount: 12000, status: "cancelled" },
    { id: 103, amount: 8000, status: "completed" },
    { id: 104, amount: 20000, status: "cancelled" }
];

// let cancelledOrders = [];

// for (let order of orders) {
//     if (order.status === "cancelled") {
//         cancelledOrders.push(order);
//     }
// }
let cancelledOrders = orders.filter(function(order){
    return order.status === "cancelled";
});
console.log(cancelledOrders);
// Used filter to return those orders that were cancelled. matching those conditions....

// 2--> Api data
let users = [
    { id: 1, name: "Bruce", age: 20 },
    { id: 2, name: "Peter", age: 22 },
    { id: 3, name: "Clark", age: 25 }
];

// let usernames = [];

// for (let user of users) {
//     usernames.push(user.name.toUpperCase());
// }

let usernames = users.map(function(user){
    return user.name.toUpperCase();
});
console.log(usernames);

// used map() to transform every name to uppercase and return a new array of uppercased names.

// 3 ---> inventory 
let products = [
    { name: "Laptop", price: 80000, quantity: 2 },
    { name: "Mouse", price: 2000, quantity: 5 },
    { name: "Keyboard", price: 5000, quantity: 3 }
];

// let inventoryValue1 = 0;

// for (let product of products) {
//     inventoryValue1 += product.price * product.quantity;
// }
// console.log(inventoryValue1);

let inventoryValue = products.reduce(function(total,product){
    return total += product.price * product.quantity;
},0);
console.log(inventoryValue);


// 4 ---> user search 
let users1 = [
    { id: 1, name: "Bruce", email: "bruce@gmail.com" },
    { id: 2, name: "Peter", email: "peter@gmail.com" },
    { id: 3, name: "Clark", email: "clark@gmail.com" }
];

// let userIndex = -1;

// for (let i = 0; i < users1.length; i++) {
//     if (users1[i].email === "clark@gmail.com") {
//         userIndex = i;
//         break;
//     }
// }
// console.log(userIndex);

let userIndex = users1.findIndex(function(user){
    return user.email ==="clark@gmail.com";
});
console.log(userIndex);

// so basically loop was counting the index where the email was clark@gamil.com... i user hof findindex comparing user.email to clark@gmail.com

// challenge 5 ---> product ranking
let players = [
    { name: "Bruce", score: 750 },
    { name: "Clark", score: 950 },
    { name: "Barry", score: 820 },
    { name: "Diana", score: 990 }
];

// for (let i = 0; i < players.length - 1; i++) {
//     for (let j = i + 1; j < players.length; j++) {

//         if (players[i].score < players[j].score) {
//             let temp = players[i];
//             players[i] = players[j];
//             players[j] = temp;
//         }
//     }
// };
let sortedPlayers = players.sort(function(a,b){
    return b.score -a.score;
});
console.log(sortedPlayers);

// used sort() to sort the array in ascending order according to their score ... a.score - b.score returns score in ascedning .. if required in descending we can use b - a 