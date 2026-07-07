//object literal- creating an object - basic unit

const user ={
    username :"hitesh",
    loginCount:8,
    signedIn:true,
    getUserDetails: function(){
        // console.log("GOTCHa")
        console.log(`username: ${this.username}`);
        console.log(this.username)
    }
}
// console.log(user.username);
// console.log(user.getUserDetails());
// console.log(this);


const promiseOne = new Promise()
const date = new Date()

function User(username, loginCount, isLoggedIn){
    this.username = username;
    this.loginCount=loginCount;
    this.isLoggedIn=isLoggedIn;

    return this;
}
const userOne = new User("hitesh",12,true)
const usertwo = new User("chai aur code",11,false)
console.log(userOne);
console.log(usetTwo);

