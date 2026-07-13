/*BODMAS(Operations)
these help us perform functions on the primitive data types*/
//total cost of aligning wheel
//operators
//Arithemetic operators
/*Addition (+)*/
//subtraction (-)
//multiplication (*)
//division (/)
//modulus (%)
//exponentiation (**)


let laboorCost = 20000;
let wheelAlignmentCost = 30000;
let totalCost=laboorCost + wheelAlignmentCost;
console.log("Total cost: " + totalCost);

let Numb1 = 60;
let Numb2 = 50;

let sum = Numb1 + Numb2;
let difference = Numb1 - Numb2;
let product = Numb1 * Numb2;
let quotient = Numb1 / Numb2;
let modulus = Numb1 % Numb2;
let exponentiation = Numb1 ** 2;

const PI = 3.14;
let radius = 100;
let areaOfCircle = PI * radius * radius;
console.log(areaOfCircle);

/*assignment operators
= */
let x = y; // is assigning to x but not comparing them.
let x = x +y;
x += y;
let x = x - y;

let x = x * y;

let x = x / y;
let x = x % y;


let x = x ** y;



let totalCost = 0;
let totalcost = totalcost + 30000;
totalCost += 30000;

let firstName = "Adut";
let secondName = "Mary";
let fullName = firstName + "" + secondName;

/*comparison operators
2 equal signs means-loosly equal
while 3 equal signs means-strictly equal
>// greater than
< less than
>= greater than or equal to
<= less than or equal to
!= not equal to
*/
let x = 2;
let y = 5;
let z = 10;
console.log(z > y);
console.log( x === y);  
//x==y; == is used to compare values of x and y

let password1 = 5000;
let password2 = "345";
console.log(password === password2);
console.log(password != password2);
console.log(z>= x);
console.log(x <= y);

/*Logical operators
and (&&), or (||),not (!) */
let check = 5 < 10 && 10 > 5;

let amountPaid = 50000;
let totalAmount = 50000;
if (amountPaid >= totalAmount) {
    console.log("Payment is complete.");
} else {
    console.log("Payment is incomplete.");
}

let username = "admin";
let password = "1234";
if(username === "admin" && password === "1234") {
    console.log("welcome administrator.");
}

let count = 0;
console.log(++count);
console.log(count++);
console.log(count);

let carservce= 5;
carservice++;
carserviced = carserviced +1;
carserviced += 1;
console.log(carserviced);
