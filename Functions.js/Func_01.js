
function printg(){
    console.log("HH");
}
// printg();


function addTwoNumbers(number1, number2){
    sum= number1+ number2;
    console.log(sum);
}
addTwoNumbers(4,4);



// function addTwoNumbers(number1, number2){
    
//     let sum= number1+ number2;
//     return sum;
// }
// const sum = addTwoNumbers(4,4);
// console.log(sum)

// console.log(addTwoNumbers()); //undefined

function loginUser(userName = "sam"){//sam is defaulted here
    if(userName === undefined){
        console.log("Please enter the name:")
        return
    }
    return `${userName} just logged in`;
}
console.log(loginUser())


