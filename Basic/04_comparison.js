console.log("Comparison Operators in JavaScript");

// Equality operator (==)
console.log(5 == '5'); // true, because it performs type coercion 

// Strict equality operator (===)
console.log(5 === '5'); // false, because it checks for both value and type

// Inequality operator (!=)
console.log(5 != '5'); // false, because it performs type coercion

// Strict inequality operator (!==)
console.log(5 !== '5'); // true, because it checks for both value and type

// Greater than operator (>)
console.log(10 > 5); // true    

// Less than operator (<)
console.log(5 < 10); // true    

// Greater than or equal to operator (>=)
console.log(10 >= 10); // true

// Less than or equal to operator (<=)
console.log(5 <= 10); // true


//problematic comparisons with null and undefined
console.log(null == undefined); // true, because both are considered equal in non-strict comparison
console.log(null === undefined); // false, because they are of different types

console.log(null > 0); // false, null is converted to 0 in numeric comparison
console.log(null == 0); // false, null is not equal to 0 in strict comparison
console.log(null >= 0); // true, because null is converted to 0 in numeric comparison


console.log(undefined = 0);// false, undefined is not equal to 0 in strict comparison
console.log(undefined > 0); // false, undefined is converted to NaN in numeric comparison
console.log(undefined < 0); // false, undefined is converted to NaN in numeric comparison   

console.log("2" === 2); // false, because one is a string and the other is a number



