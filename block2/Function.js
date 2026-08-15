// isEven(num)
function isEven(num){
    if(num % 2 == 0){
        return console.log(true)
    }
    else{
        return console.log(false)
    }
} 

isEven(7);

// findMax (a,b)
function findMax(a,b){
    if(a>b){
        console.log("a is greater than b")
    }
    else if(a===b){
        console.log(" a is equal to b")
    }
    else{
        console.log("b is greater")
    }

}

findMax(1,1)

//checkage(age)
function checkage(age){
    if(age>=18){
        console.log("Adult");
    }
    else{
        console.log("Minor")
    }
}
checkage(23)
checkage(10)

//calculateGrade(score)
function calculateGrade(score){
    if(score>= 90){
        console.log("A")
    }
    else if(score>= 80){
        console.log("B")
    }
    else if(score>=70){
        console.log("C")
    }
    else if (score>=60){
        console.log("D")
    }
    else{
        console.log("F")
    }
}

calculateGrade(91)
calculateGrade(45)
calculateGrade(76)

//canDrive(age,haslicense)
function canDrive(age,hasLiscence){
    if(age>=18 && hasLiscence){
        console.log("Can Drive")}
    else{
        console.log("Cannot drive")
    }
}

canDrive(20,true)
canDrive(12,true)
canDrive(21,false)

// calculateBMI(weight,height)
function calculateBMI(weight,height){
    let BMI = weight/ (height*height);
    return BMI;
}
console.log(calculateBMI(60,180));

// getDayName(day)
function getDayName(day){
    switch(day){
        case 1:
            console.log("Monday");
            break;
        case 2:
            console.log("Wednesday");
            break;
        case 3:
            console.log("Sunday");
            break;
    }
}

getDayName(1);
getDayName(3);

//calculate(operation, a,b)
function calculate(op,a,b){
    switch(op){
        case "+":
            console.log(a+b);
            break;
        case "-":
            console.log(a-b);
            break;
        case "*":
            console.log(a*b);
            break;
        case "/":
            console.log(a/b);
            break;
    }
}
calculate("*",3,4);
calculate("/",3,4);
calculate("+",3,4);
calculate("-",3,4);

//arrow function isPositive(num)
const isPositive = (num) => {
  if (num > 0) {
    console.log("Positive");
  } else {
    console.log("Negative");
  }
};

isPositive(5);   
isPositive(-3);  

// calculateDiscount(price,isMember)

const calculateDiscount = (price, isMember) => {
    if (isMember) {
        return price - (price * 20 / 100);
    } else {
        return price - (price * 5 / 100);
    }
};

console.log(calculateDiscount(1000, true));  
console.log(calculateDiscount(1000, false)); 