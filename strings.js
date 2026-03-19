const name = "Abdul Basit";
let age = 22;

// console.log(name + age +" Value"); // In modern JavaScript, this template is not professional.

// Instead of using above methods we should use String Interpolation ehich is more modern and
// professional way to concatenate strings and variables.

// console.log(`My name is ${name} and my age is ${age}.`); // This is a professional way to learn this.

// Another way to define a string is bu using a new keyword. As it does the same as declaring a 
// string as both invoke objects and both work the same behind the scenes.

const discordName = new String("Abdul Basit#1234");
// console.log(discordName); // This will print the string object with the value "Abdul Basit#1234".

let string1 = "The quick brown fox jumps over the lazy dog.";
// console.log(string1.length); // This will print the length of the string which is 44.

// console.log(string1.toUpperCase()); // This will print the string in uppercase letters.

let str2 = "   Hello! Sir   ";
// console.log(str2.trim()); // This will remove the leading and trailing whitespace from the string and print "Hello! Sir".

let str3 = "JavaScript is a versatile language.";
// console.log(str3.includes("versatile")); // This will check if the string contains the word "versatile" and print true.

let url = "https://www.example.com/20--24/06/strings.js";
// console.log(url.replace('20--24', '20-24')); // This will replace "20--24" with "20-24" in the URL and print the modified URL.

const chars = string1.split(""); // It splits the string and returns the array of words.
console.log(chars[8]);