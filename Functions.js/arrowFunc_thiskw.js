const user = {
    userName : "nikk",
    price: 999,

    welcomeMessage : function(){
        console.log(`${this.username} welcome to welcome`);
        console.log(this);//current contexts
    }


}
// user.welcomeMessage();
// user.userName ="sam" 
// user.welcomeMessage()
console.log(this);//this is empty object when we are in node, but when we are in window browser it will be in window because more variables falls in this placee..

// const chai = function(){
//     let userName = "jio"
//     console.log(this.userName);//undefined this context only work in object not in functions 
// }

// chai();

//ARROW FUNCTION DECLARATION
const chai = () => {
    let userName = "jio"
    console.log(this.userName);//undefined this context only work in object not in functions 
}
chai();


//basic arrow function

// const addTwo =(num1, num2) => {
//     return num1+num2;
// }
// console.log(addTwo(3,4))

//implicit return

// const addTwo = (num1,num2) => num1 + num2;
// console.log(addTwo(3,3))


const addTwo = (num1,num2) => (num1 + num2);


const addTwo1 = (num1,num2) => ({userName: "nik"});
//so the syntax is  const func name = (n1,n2) => (wrap object in this paranthesis if object {} use this in this paranthesis)
console.log(addTwo1(3,3))
