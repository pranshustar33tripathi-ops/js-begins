 // user system --- Constructor + Prototype

function User(name,age){
    this.name = name;
    this.age = age;

    User.prototype.introduce = function(){
        console.log(`I am  ${this.name} and I am ${this.age} years old.`)
    }    
};

let bruce = new User("bruce",20);
let clark = new User("Clark", 25)

bruce.introduce();
clark.introduce();

// Bank account --- Shared Behavior
function BankAccount(owner,balance){
    this.owner= owner;
    this.balance = balance;

    BankAccount.prototype.deposit = function(amount){
        this.balance += amount;
        console.log(`Your account has been credited by ${amount}
            And new balance is ${this.balance}`);
    },

    BankAccount.prototype.withdraw = function(amount){
        if(this.balance> amount){
            this.balance -= amount;
            return this.balance;
        }else{
            console.log("Insuffiencient balance")
        }
    }
};

let bruce1 = new BankAccount("Bruce",5000);
let clark1 = new BankAccount("Clark",10000);
bruce1.deposit(2000);
bruce1.withdraw(3000);

clark1.withdraw(12000);

// Game character System
function Batman(name,health,power){
    this.name = name;
    this.health = health;
    this.power = power;

    Batman.prototype.attack = function(opponent){
        opponent.health -= this.power;
    },

    Batman.prototype.takeDamage = function(amount){
        this.health -= amount;
    },

    Batman.prototype.showStatus = function(){
        console.log(`${this.name} has ${this.health} health.`)
    }
};

function Joker(name,health,power){
    this.name = name;
    this.health = health;
    this.power = power;

    Joker.prototype.attack = function(opponent){
        opponent.health -= this.power;
    },

    Joker.prototype.takeDamage = function(amount){
        this.health -= amount;
    },

    Joker.prototype.showStatus = function(){
        console.log(`${this.name} has ${this.health} health.`)
    }
};

let batman = new Batman('Batman',100,20);
let joker = new Joker('Joker',100,20);

joker.attack(batman);
batman.attack(joker);
batman.attack(joker);
joker.showStatus();
batman.showStatus();

//Product System
function Product(name, price, stock) {
    this.name = name;
    this.price= price;
    this.stock = stock;
    };

    Product.prototype.sell = function(quantity){
        this.stock -= quantity;
        console.log(`Available quantity is ${this.stock}`);
    },

    Product.prototype.restock = function(quantity){
        this.stock += quantity;
        console.log(`New available stock is ${this.stock}`);
    },

    Product.prototype.getValue = function(){
        return this.price * this.stock;
    }


let laptop = new Product("Laptop", 100000, 5);

console.log(laptop.getValue());
laptop.sell(2);
console.log(laptop.getValue());

let mouse = new Product("Mouse",2000,10);
console.log(mouse.getValue());
mouse.sell(3);
console.log(mouse.getValue());

//5 mini challange --- employee  system

function Employee(name,salary,department){
    this.name = name;
    this.salary= salary;
    this.department = department;
}
Employee.prototype.giveRaise = function(amount){
    this.salary += amount;
    console.log(`New salary is ${this.salary}`);
}

Employee.prototype.showInfo = function(){
    console.log(`${this.name} works in ${this.department} and earns ${this.salary}`);
}

Employee.prototype.changeDepartment = function(newDepartment){
    this.department = newDepartment;
}

let bruce2 = new Employee("Bruce",50000,"Engineering");
bruce2.giveRaise(5000);
bruce2.showInfo();
bruce2.changeDepartment("AI");
bruce2.showInfo();


