let city = "New York";
city = "Los Angeles";
console.log(city);

/*
There are three ways to declare a variable in JavaScript: var, let, and const.
1. var : This is the oldest way to declare a variable, But now it is not recommended to use var
because of its functional scope and block scope. As in large projects, it can lead to unexpected
behaviors and bugs.

2. const : This is used to a declare a variable that is not changed to be later.  If we try to 
declare a variable with const and change its value later, it will throw an error. It is block scoped. 

3. let : Now  a days, this is most common used way to declare a variable. It is block scoped
and can be reassigned. It has different ways to be reassigned. Such as : 
- let a = 10; a = 20; // reassigning a new value to a
- let city = "New York";
console.log(city); // Output: New York
city = "Los Angeles";
console.log(city); // Output: Los Angeles

- let city = "new York";
let city = "Los Angeles"; // This will throw an error because city is already declared with let
console.log(city); // Output: SyntaxError: Identifier 'city' has already been declared
*/
