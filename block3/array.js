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