// 1 - Double only positive number

let numbers = [-5, 2, -1, 4, 7, -3, 10];
let posNum = numbers.filter((nums)=>{
    return nums > 0;
 });
let doublePos = posNum.map((positiveNumber)=>{
    return positiveNumber * 2;
});
console.log(doublePos);

// 2 - Find the first adult
let users = [
    { name: "Ram", age: 16 },
    { name: "Aman", age: 17 },
    { name: "Pranshu", age: 20 },
    { name: "Alex", age: 25 }
];

let firstAdult = users.find(users => users.age>=18);
console.log(firstAdult);

// 3- Calculate total cart price
let cart = [
    { item: "Shirt", price: 100 },
    { item: "Shoes", price: 500 },
    { item: "Cap", price: 150 }
];

let prices = cart.map((product)=>{
    return product.price;
});

let totalCartPrice = prices.reduce((total,price)=>{
    return total+price;
},0);
console.log(totalCartPrice);

// 4 - Get names of adults
let users1 = [
    { name: "Ram", age: 16 },
    { name: "Pranshu", age: 20 },
    { name: "Aman", age: 22 },
    { name: "Alex", age: 15 }
];

let adultlist = users1.filter((user)=>{
    return user.age > 18;
});

let adultName = adultlist.forEach((user)=>{
    console.log(user.name);
});

//5 - Count Even Numbers
let numbers2 = [1, 4, 7, 8, 10, 13, 16, 21];
let evenNums = numbers2.filter((nums)=>{
    return nums % 2=== 0;
});
let countEven = evenNums.reduce((count)=>{
    return count+1;
},0);
console.log(countEven);

//6 - find product by id 
let products = [
    { id: 101, name: "Keyboard", price: 2000 },
    { id: 102, name: "Mouse", price: 1000 },
    { id: 103, name: "Monitor", price: 15000 },
    { id: 104, name: "Headphones", price: 3000 }
];

let productID = products.filter((product)=>{
    return product.id === 103;
});
console.log(productID);

// 7 - calculate total inventory value 
let products1 = [
    { name: "Keyboard", price: 2000, quantity: 3 },
    { name: "Mouse", price: 1000, quantity: 5 },
    { name: "Monitor", price: 15000, quantity: 2 }
];

let totalValue = products1.reduce((total,product)=>{
    return total + (product.price,product.quantity);
},0);
console.log(totalValue);

// 8 - get expensive products
let products2 = [
    { name: "Mouse", price: 1000 },
    { name: "Keyboard", price: 2500 },
    { name: "Monitor", price: 15000 },
    { name: "Headphones", price: 4000 }
];

let expensiveProducts = products2.filter((product)=>{
    return product.price > 3000;
});
console.log(expensiveProducts);

//9 - find the highest number...
let numbers5 = [12, 45, 7, 89, 34, 56];
highestNum = numbers5.reduce((count, number)=>{
    if(count > number){
        return count;
    } else{
        return number;
    }
},0);
console.log(highestNum);