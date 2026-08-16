//Create a function that takes [2,4,6,8] and returns [4,8,12,16]
nums = [2,4,6,8];
let doubled = nums.map((number) => {
                 return  number*2;
            });
console.log(doubled);

//Get even numbers

list = [1,2,3,4,5,6,7,8];
let evenNumbers = list.filter((num)=>{
                    return num % 2 ===0;
            });
console.log(evenNumbers);

//calculate total 
total = [100,200,50,150];
let totalAMT = total.reduce((sum,num1) => {
                return sum+num1;
                },0);
console.log(totalAMT);

// find the first large number
large_number_list = [5,12,8,20,3];
let largeNumber = large_number_list.find(num=>num>10);
console.log(largeNumber);

// print each name
names = ['Pranshu','Rahul','Aman','Alex'];
let eachNames = names.forEach((name)=>{
                    console.log( "Hello" + name);
});



// square only even numbers 
givenNums = [1,2,3,4,5,6];
let evenList= givenNums.filter((nums2)=>{
    return nums2 % 2 ===0;
});
let sqauredEven = evenList.map((sqnum) =>{
    return sqnum ** 2;
});

console.log(sqauredEven);

// find a user 
let users = [
    { name: "Ram", age: 17 },
    { name: "Pranshu", age: 20 },
    { name: "Aman", age: 22 }
];

let myname= users.find(name=> name.name === "Pranshu");
console.log(myname);

// total price of expensive items more than 100
let prices = [50, 120, 30, 200, 80, 150];
let highPrice = prices.filter((price)=>{
    return price > 100;
});
let sumHighPrice = highPrice.reduce((sum,amount)=>{
    return sum+amount;
},0);
console.log(sumHighPrice);