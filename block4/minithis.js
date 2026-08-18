let batman = {
    name: "Batman",
    health: 100,
    power: 20,

    attack(opponent) {
        opponent.health -= this.power;
    },

    takeDamage(amount) {
        this.health -= amount;
    },

    showStatus() {
        console.log(this.name + " has " + this.health + " health.");
    }
};

let joker = {
    name: "Joker",
    health: 100,
    power: 15,

    attack(opponent) {
        opponent.health -= this.power;
    },

    takeDamage(amount) {
        this.health -= amount;
    },

    showStatus() {
        console.log(this.name + " has " + this.health + " health.");
    }
};


// Batman attacks Joker
batman.attack(joker);

// Joker attacks Batman
joker.attack(batman);

// Show their health
batman.showStatus();
joker.showStatus();