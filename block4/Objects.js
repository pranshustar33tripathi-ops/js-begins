// Objects
// Objects are real- world thing represented by related preperties and behaviours

// It also groups related data together.

//Exercise number 1 --- Student 
// Create a student object containing:

        // name
        // age
        // course
        // marks

        // Then:

        // Print the student's name.
        // Print the marks.
        // Change the marks.
        // Add a passed property.
        // Print the final object.

let studentObj = {
    name: "Bruce",
    age: 20,
    course : "BIT",
    marks : 90,
};
console.log(studentObj.name,studentObj.marks);
studentObj.marks = 96;
console.log(studentObj.marks);

studentObj.passed = "Distintion";
console.log(studentObj.passed);

// Exercise 2 ---Product
    // with:

    // id
    // name
    // price
    // stock
    // category

    // Then write code that:

    // Increases the price by 10%.
    // Decreases stock by 1.
    // Adds a discount property.
    // Prints the product name and final price.

let product = {
    id: 101,
    name: "Watch",
    price: 10000,
    stock: 6,
    category: "Luxury",
};

product.price = product.price + (10/100)*product.price;
console.log(product.price);

product.stock = product.stock-1;
console.log(product.stock);

product.discount = 200;
product.price = product.price - product.discount;
console.log(product.name);
console.log(product.price);

// Exercise 3 Dynamic accsess
let product1 = {
    name: "Laptop",
    price: 80000,
    stock: 5
};

let field = "stock";
console.log(product1[field]);

let field1 = "price";
console.log(product1[field1]);

let product2 = {
    name: "Laptop",
    price: 80000
};

let copy = product2;

copy.price = 70000;

console.log(product2.price);
console.log(copy.price);

let product3 = [
    { name: "Laptop", stock: 5 },
    { name: "Mouse", stock: 0 },
    { name: "Keyboard", stock: 3 }
];

let availableStock = product3.filter((stocks)=>{
    return stocks.stock > 0;
});
console.log(availableStock);

let product4 = {
    name: "Laptop",
    price: 80000,
    stock: 5
};

function updateProduct(product4, field, value) {
    product4[field] = value;
}

updateProduct(product4, "price", 70000);

console.log(product4.price);