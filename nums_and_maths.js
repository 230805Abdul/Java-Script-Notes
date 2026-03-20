const score = 300;

// console.log(score);

const numOne = new Number(100.546); // It is a constructor function that creates a Number object.
// console.log(numOne.toFixed(2)); // 100.00
// console.log(numOne.valueOf()); // In my opinion, it is also used for type conversion, but it is not. 
// It is used to get the primitive value of a Number object.

// console.log(numOne);

const numTwo = 1000000;
// console.log(numTwo.toLocaleString('en-PK')); // 1,000,000
// console.log(numTwo.toLocaleString('de-DE')); // 1.000.000

let numString = numOne.toString();
// console.log(numString); // "100.546"
// console.log(typeof numString); // "string"
// console.log(numOne.toPrecision(3)); // 101 -- rounds the number to 3 significant digits

// console.log(numOne.toPrecision(2)); // 1.0e+2 -- rounds the number to 2 significant digits 
// and returns it in exponential notation

// ++++++++++++++++++++++++++++++++ Math Library ++++++++++++++++++++++++++++++++

// There are some of static properties in Math Libraries some of which are given below:

// console.log(Math.PI); // 3.141592653589793
// console.log(Math.E); // 2.718281828459045
// console.log(Math.SQRT2); // 1.4142135623730951
// console.log(Math.SQRT1_2); // 0.7071067811865476
// console.log(Math.LN2); // 0.6931471805599453
// console.log(Math.LN10); // 2.302585092994046
// console.log(Math.LOG2E); // 1.4426950408889634
// console.log(Math.LOG10E); // 0.4342944819032518

// There are some of methods in Math libraries through which we can perform some 
// mathematical operations on variables and constants. Some of ehich are given below:

let firstNum = 45.657;
// console.log(Math.abs(firstNum)); // 45.657
// console.log(Math.ceil(firstNum)); // 46
// console.log(Math.floor(firstNum)); // 45
// console.log(Math.round(firstNum)); // 46
// console.log(Math.trunc(firstNum)); // 45 => It is used to remove the decimal part of a number and return the integer part of a number.

// console.log(Math.random()); // It will return the values between 0 and 1.
// console.log(Math.random()*10); // It will return value between 1 and 10.

// console.log(Math.floor(Math.random()*10) + 1); // It will return the value between 1 and 10 and just
// add 1 in it to make it between 1 and 10 instead of 0 and 9. This is the case of generating
// random nubers in a specific range for any scenario like dice game or lottery game etc.

let min = 1;
let max = 6;

console.log(Math.floor(Math.random() * (max - min + 1)) + min); // It will return the value between
// 1 and 6. Both min and max values are included in the range.