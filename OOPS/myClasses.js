class User {
    constructor(username, email,password){
        this.username=username;
        this.email=email;
        this.password=password;
    }

    encryptPassword(){
        return `${this.password}abc`
    }
    changeusn(){
        return `${this.username.toUpperCase()}`
    }

}

const chai = new User("Chai","chai@gmail.com","123")
console.log(chai.encryptPassword())
console.log(chai.changeusn())


//behind the scene


function user(usn,email,password){
        this.usn=usn;
        this.email=email;
        this.password=password;
 }
user.prototype.encryptPassword = function(){
    return `${this.password}abc`
}
user.prototype.changeusn = function(){
     return `${this.usn.toUpperCase()}`
}
const  tea = new user("f","ff@","126")
console.log(tea.encryptPassword());
console.log(tea.changeusn());
