//this is a special keyword whose value is determined by how a function is called. 

// Exercise 1 
let user = {
    name:"Bruce",
    age: 20,

    introduce(){
        return "My name is " + this.name + " and I am " + this.age + " years old.";
    }
    };
console.log(user.introduce());

//2 
let account = {
    owner: "Bruce",
    balance: 1000,

    deposit(amount){
        this.balance = this.balance + amount;
        return this.balance;
    }
};
console.log(account.deposit(500));

//3 two objects one idea 
let person1 = {
    name: "Bruce",
    age: 20,

    introduce(){
        return "My name is "+ this.name +" and I am "+this.age;
    }
};

let person2 = {
    name: "Clark",
    age: 25,

    introduce(){
        return "My name is "+ this.name +" and I am "+this.age;
    }
};
console.log(person1.introduce());
console.log(person2.introduce());

//Increase a value
let player = {
    name:"Bruce",
    score: 0,

    addScore(points){
        this.score += points;
    }
};
player.addScore(10);
player.addScore(5);

console.log(player.score);

//Invertory product
let product= {
    name: "Laptop",
    price: 100000,
    stock: 5,

    sell(quantity){
        this.stock -= quantity;
    }
};

product.sell(2);
console.log(product.stock);
product.sell(1);
console.log(product.stock);

//Conditional this

bankAccount ={
    owner: "Bruce",
    balance: 5000,

    withdraw(amount){
        if (this.balance > amount){
            this.balance-=amount;
            return this.balance;
        }else{
            console.log("Insufficient balance")
        }
    }
};

bankAccount.withdraw(2000);
console.log(bankAccount.balance)
bankAccount.withdraw(5000);

// Method using multiple properties 
let car= {
    brand: "BMW",
    model: "M5",
    speed: 0,

    accelerate(amount){
        this.speed += amount;
    },

    showInfo(){
        console.log(this.brand  + "is going at " + this.speed + "km/h");
    }

};

car.accelerate(50);
car.accelerate(50);

car.showInfo();

//method calling another method
person = {
    name: "Bruce",
    age: 20,

    getName(){
        return this.name;
    },

    introduce(){
        return "My name is "+ this.getName()
    }
};
console.log(person.introduce());

// Understanding what this refers to 
let user1 = {
    name: "Bruce",

    greet: function() {
        console.log(this.name);
    }
};

user1.greet();

let something = user1.greet;
something();

// It printed bruce then returned undefined. , 1st call prints bruce and second give undefined, 
// here the value of this changes as we are refering our object method to another variable and then calling it.