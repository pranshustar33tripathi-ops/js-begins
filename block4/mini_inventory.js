// Mini inventory system... 

function Product(id,name,price,stock){
    this.id = id;
    this.name=name;
    this.price=price;
    this.stock = stock;
}

Product.prototype.sell = function(item){
    this.stock -= item;
    console.log(`Updated stock: ${this.stock}`);
}

Product.prototype.restock = function(item){
    this.stock += item;
    console.log(`Updated stock: ${this.stock}`);
}

Product.prototype.getValue = function(){
    return this.price*this.stock;
}


function Inventory(){
    this.products= []
};

Inventory.prototype.addProduct = function(product){
    this.products.push(product);
    console.log(`A new product added to the inventory`)   
};

Inventory.prototype.removeProduct = function(id){
    this.products = this.products.filter(function(product){
        return product.id !== id;
    });
    console.log(`Product with id ${id} was removed successfully`)
};

Inventory.prototype.searchProduct = function(id){
    return this.products.find(function(product){
        return product.id === id;

    });
};

Inventory.prototype.checkInventoryValue = function() {
    let total = this.products.reduce(function(sum, product) {
        return sum + product.getValue();
    }, 0);

    console.log(`Available inventory value: ${total}`);
};

// ============================
// TESTING THE INVENTORY SYSTEM
// ============================

// Create products
let laptop = new Product(1, "Laptop", 100000, 5);
let mouse = new Product(2, "Mouse", 2000, 10);
let keyboard = new Product(3, "Keyboard", 5000, 4);

// Create inventory
let inventory = new Inventory();


// 1. ADD PRODUCTS
inventory.addProduct(laptop);
inventory.addProduct(mouse);
inventory.addProduct(keyboard);

console.log(inventory.products);


// 2. SEARCH PRODUCT
let foundProduct = inventory.searchProduct(2);

console.log("Found product:", foundProduct);


// 3. SELL PRODUCT
laptop.sell(2);

console.log("Laptop stock:", laptop.stock);


// 4. RESTOCK PRODUCT
mouse.restock(5);

console.log("Mouse stock:", mouse.stock);


// 5. CHECK INDIVIDUAL PRODUCT VALUE
console.log("Laptop value:", laptop.getValue());
console.log("Mouse value:", mouse.getValue());


// 6. CHECK TOTAL INVENTORY VALUE
inventory.checkInventoryValue();


// 7. REMOVE PRODUCT
inventory.removeProduct(3);

console.log("Products after removing keyboard:");
console.log(inventory.products);


// 8. CHECK TOTAL VALUE AGAIN
inventory.checkInventoryValue();