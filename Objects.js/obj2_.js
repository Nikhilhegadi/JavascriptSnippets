function multiplyBy5(n){

    return num*5
}
multiplyBy5.power =2
// multiplyBy5(3)
console.log(multiplyBy5.power) //.is with obj 
console.log(multiplyBy5.prototype);

function createUser(username, score){
    this.username=username;
    this.score=score;
}

createUser.prototype.increment = function(){
    this.score++
}
createUser.prototype.printMe = function(){
    this.score++
}

const chai = new createUser("chai", 25)
const tea = new createUser("tea",250)
chai.printMe()
