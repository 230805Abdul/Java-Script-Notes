/*
This is a summary of the data types in JavaScript:

There are two types of data types in JavaScript:

1. Primitive Data
    - String
    - Number
    - Boolean
    - Null
    - Undefined
    - Symbol (introduced in ES6)
    - BigInt (introduced in ES2020)

2. Non-Primitive Datatypes (Reference Types) => Used to store collection and use reference to be
accessed from memory.
    - Object
    - Array
    - Function
*/

const score = 100;
// console.log(typeof (score));

const score2 = 100.3;
// console.log(typeof (score2));

const id = Symbol("id");
// console.log(typeof (id));

const id2 = Symbol("id");
// console.log(id === id2); // false => Each Symbol is unique.

// Arrays, Objects and functions

let arr = [1,2,3,4,5]
// console.log(typeof (arr)); // object

let myObj ={
    name: "Abdul Basit",
    age: 22,
    city: "Islamabad"
}
// console.log(typeof (myObj)); // object

function myFunction(){
    return "Hello World";
}

// console.log(myFunction()); // function

// *************************Memory Allocation************************

/*
There are two types of memory allocation in JavaScript:

1. Stack Memory => all the primitive data types are stored in stack memory. It is simple and faster 
than heap as it changes the copy of the variable when we assign it to another variable.

2. Heap memory => All the non-primitive data types are stored in heap memory. It is lil bit complex
than stack memory as it changes the reference of the original variable when we assign it to another
variable.

Now we will see it with the example : 
*/

// Stack Memory Example
let nameOne = "Abdul Basit";
let name2 = nameOne;


// console.log(nameOne);

name2 = "Syed";
// console.log(name2);

// Heap Memory Example

let myArr = ["Abdul Basit", "Syed", "Ali"];
let myArr2 = myArr;

myArr2[2] = "Ahmed";

// console.log(myArr);
// console.log(myArr2);