//primitive data types
let name = "John"; // string
let age = 30; // number
let isStudent = true; // boolean
let address = null;
let phoneNumber; // undefined
let symbol = Symbol('unique'); // symbol
let bigInt = 1234567890123456789012345678901234567890n; // BigInt


//non-primitive data types (reference types

let person = { name: "John", age: 30 }; // object
let numbers = [1, 2, 3, 4, 5]; // array
let greet = function() { console.log("Hello!"); }; // function


//extra but comes in above three 
let date = new Date(); // date object
let regex = /ab+c/; // regular expression
let map = new Map(); // map
let set = new Set(); // set
let weakMap = new WeakMap(); // weak map
let weakSet = new WeakSet(); // weak set
let promise = new Promise((resolve, reject) => { /* ... */ }); // promise
let error = new Error("Something went wrong"); // error object
let typedArray = new Uint8Array([1, 2, 3]); // typed array
let arrayBuffer = new ArrayBuffer(16); // array buffer
let dataView = new DataView(arrayBuffer); // data view


