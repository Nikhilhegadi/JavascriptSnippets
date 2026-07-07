//falsy values
// false, 0 , -0, null, undefined ,"" ,NaN ,0n

// //truthy values
// true, [],{}, 1, "0",'false',function(){}

//Nullish Coalescing Operator(??): null undefined
let val1;
val1 = 5 ??10
val1 = null ?? 10 
console.log(val1)


// false == 0 //true
// false == '' //true
// 0 == '' //true 




//Terinary operator
// condition ? true :false
const iced =100;
iced >=80 ? console.log("less than 80"):console.log("More than 80");




// if(userEmail.length ===0){
//     console.log("Array is empty")
// }

// const  emptyObj ={}

// if(Object.keys(emptyObj).length === 0){
//     console.log("Object is empty");
// }



//switch case
const month ="march"

switch(month){
    case "jan":
        console.log("jann");
        break;
    case "feb":
        console.log("Feb");
        break;
    case "mar":
        console.log("Mar");
        break;
    case "apr":
        console.log("Apr");
        break;
    default:
        console.log("mismatched")

        break;
}