const tinderUser = {}
//singleton object

console.log(tinderUser);

tinderUser.id="69";
tinderUser.name ="Nik"
tinderUser.isLoggedIn=false
// console.log(tinderUser)

const regUser ={
    email:"nik@gmail.com",
    fullname : {
        firstName: "Nikhil",
        lastName: "Hegadi"
    }
}
console.log(regUser.fullname.firstName);

//optional chaining
// console.log(regUser.fullname.firstName?.userFullname);

const obj1= {1:"a",2:"b"}
const obj2={3:"c",4:"d"} //const obj2 = {2:"c",4:"d"}; overwrites the obj1 bc same key values
// const obj3={obj1,obj2}

const obj = Object.assign({}, obj1, obj2)
console.log(obj)

console.log(Object.keys(tinderUser));
console.log(Object.values(tinderUser));
console.log(Object.entries(tinderUser))

console.log(tinderUser.hasOwnProperty('isLoggedIn'))





