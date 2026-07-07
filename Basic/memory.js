//Stack - {primitive data types} - LIFO
//Heap - {non-primitive data types} - dynamic memory allocation

//In JavaScript, primitive data types are stored in the stack, 
// while non-primitive data types (objects, arrays, functions) are stored in the heap.  

//When you assign a primitive value to a variable, 
// the value is stored directly in the stack.

let sunsign = "Libra";
let anotherName = sunsign; // anotherName is assigned the value of sunsign, which is "Libra";
anotherName = "Scorpio";
console.log(sunsign); // Output: "Libra"
console.log(anotherName); // Output: "Scorpio"

//When you assign a non-primitive value to a variable, 
// the variable holds a reference to the location in the heap 
// where the object is stored.
// orignal object is stored in heap and reference to that object is stored in stack

let user ={
    email: "nik@google.com",
    upi: "nik@okaxis",
}

let user2 =user;
user2.email = "newemail@google.com";
console.log(user.email); // Output: "newemail@google.com"
console.log(user2.email); // Output: "newemail@google.com"
//In the above example, both user and user2 reference the same object in the heap. 
// When we change the email property of user2, it also changes for user because they both point to the same object in memory.  
