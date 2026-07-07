// let myName = "niklesh          "

// console.log(myName.truelength);
// how to make this above thing method to make all string instead of 
// writing one by one

let myName = "niklesh     "
String.prototype.trueLength = function(){
    console.log(`${this}`);
    console.log(`${this.name}`);
    console.log(`True length is: ${this.trim().length} `);
}
myName.trueLength()
"hitesh".trueLength()

// let myHeros = ["thor","spiderman"]

// let heroPower ={
//     thor:"hammer",
//     spiderman:"sling",
//     getSpiderPower:function(){
//         console.log(`spidy power is ${this.spiderman}`);
//     }
// }

// Object.prototype.hitesh = function(){
//     console.log('hitesh is present in all objects');
// }

// Array.prototype.heyHitesh = function(){
//     console.log("Hitesh says hello");
// }


// // heroPower.hitesh();
// myHeros.hitesh();
// myHeros.heyHitesh()
// // heroPower.heyHitesh();

// const user={
//     name:"chai",
//     email:"chai@google.com"
// }
// const Teacher= {
//     makeVideo = true
// }
// const TeachingSupport ={
//     isAvailable:false
// }
// const TAsupport ={
//     makeAssingment: 'Js assignment',
//     fullTime: true,
//     __proto__:TeachingSupport
// }
// Teacher.__proto__= user
// //Modern syntax
// Object.setPrototypeOf(TeachingSupport, Teacher)


