// imagine you're building part of an e-commerce website
let products = [
    { 
        name: "Laptop", 
        price: 80000, 
        stock: 5 
    },
    { 
        name: "Mouse", 
        price: 2000, 
        stock: 0 
    },
    { 
        name: "Keyboard", 
        price: 5000, 
        stock: 10 
    },
    { 
        name: "Monitor", 
        price: 25000, 
        stock: 3 
    }
];

// A) Get only products that are currently in stock
let stocks = products.filter((stocks)=>{
    return stocks.stock> 0;
});
console.log(stocks);

//B from those products get thier name only
let stocksName = stocks.map((names)=>{
         return  names.name;
});
console.log(stocksName);

//C calculate the total value of the available inventory
let stockPrice = stocks.reduce((total,product)=>{
    return total + (product.price * product.stock);
},0);
console.log(stockPrice);