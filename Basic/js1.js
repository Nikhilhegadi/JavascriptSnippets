const myVariable = 5;
var myOtherVariable = 10;
let myThirdVariable = 15;
let myfourthVariable;

myvariable = 20; // This will throw an error because myVariable is a const
myOtherVariable = 25; // This will work because myOtherVariable is a var
mythirdVariable = 30; // This will work because myThirdVariable is a let

/*
prefer not to use var because it has function scope and can lead to unexpected behavior. 
Use let or const instead for block scope.
*/


console.log(myVariable);
console.log(myOtherVariable);
console.log(myThirdVariable);
console.log(myfourthVariable);// This will log undefined because myfourthVariable is declared but not initialized


console.table({ myVariable, myOtherVariable, myThirdVariable });