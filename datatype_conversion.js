let fibonacci_series = "55abd" 

let fibo = Number(fibonacci_series)
// console.log(fibo)
// console.log(typeof fibo)

// integer => number/integer
// "33abd" => console.log will output => NaN, but after conversion it will be number.

let isBoolean = null

let isBooleanNumber = Boolean(isBoolean)
// console.log(isBooleanNumber)
// console.log(typeof isBooleanNumber)

// In this scenario, if we convert an undefined variable to a boolean, it will return false.
// But the typeof will remain Boolean as it is converted to a boolean value.

// But if we assign a value, say, 1,2,3 or something then it will return true as it is non-empty 
// and typeof will be Boolean.

/*
If we assign 0 to isBoolean, it will return false because 0 is considered a falsy value in JavaScript.
If we assign an empty string "" to isBoolean, it will also return false because an empty string is
also considered a falsy value in JavaScript.
If we assign null to isBoolean, it will return false because null is also considered a falsy value
in JS.
*/

let naam = "Abdul Basit"

let naamNumber = Number(naam)
// console.log(naamNumber)
// console.log(typeof naamNumber)

/*
In this scenario, we are trying to convert a string to a number, but since the string "Abdul Basit"
cannot be converted to a valid number, the result will be NaN (Not a Number). The typeof operator 
will return "number" because NaN is considered a special numeric value in JavaScript.
*/

// **************************Operations************************

let a = 10;
let neg_a = -a
// console.log(neg_a) 

// console.log(2+2)
// console.log(2-2)
// console.log(2*2)
// console.log(2/2)
// console.log(2%2) // modulus operator => It is very important as it is used in cryptography and other algorithms. 

let str1 = "Hello"
let str2 = " World"
let str3 = str1 + str2
// console.log(str3) // Output : Hello World (Concatenation of two strings)

// console.log(1 + "2"); // Output : "12"
// console.log(typeof (1 + "2")); // String
// console.log("1" + 2); // Output : "12" (Concatenation of string and number)
// console.log(typeof ("1" + 2)); // String
// console.log(1 + 1 + "2"); // Output "22"
// console.log(typeof (1 + 1 + "2")); // String
// console.log(1 + "2" + 1); // "121"
// console.log(typeof (1 + "2" + 1)); // String

// console.log(true + true); // 2 => true is converted to 1 and 1 + 1 = 2
// console.log(+true); // 1 => true is converted to 1
// console.log(+false); //0 => false is converted to 0
// console.log(+""); //0 => empty string is converted to 0

//********************************* Comparison of Datatypes ************************

// console.log(1 == 1); // true
// console.log(2 > 1); // true
// console.log(2 < 1); // false
// console.log(2 >= 2); // true
// console.log(2 <= 2); // true
// console.log(1 != 2); // true

// In the above scenario, these are the simplest type of comaprisons in JS. But the problem arises
// when we compare different datatypes. 

// console.log("02" == 2); //true
// console.log("1" < 2); // true
// console.log("44" < "34"); // false
// console.log("44" > "34"); // true
// console.log("44" == "34"); // false

/*
In the above scenario, when we compare a string with a number, JavaScript will try to convert the string
to a number before making the comparison. So "02" will be converted to 2 and then compared with 2, 
resulting in true. Similarly, "1" will be converted to 1 and compared with 2, resulting in true.*/

// console.log(null > 0); // false
// console.log(null == 0); // false
// console.log(null >= 0); // true

/*
In the above scenario, the null value is considered 0 in case the comparison operators are in the 
comparison. But if the equality check comes in, then null is not considered 0 and it will return 
false. Equality checks and comparison operators treat null differently in JavaScript.
*/

// console.log(undefined > 0); // false
// console.log(undefined == 0); // false

/*
In the above scenario, undefined is not considered a number and it cannot be compared to 0 or any
number using any comparison or equality operator. If it is checked with any number, it will give 
false. We will not be using these comparisons in real life as they are noy used and it is not a good 
practice to use them.
*/

// ===

console.log("2" === 2); // False => It is a strict check operator, it checks both value and type.