function calculateCartPrice(...num1){
    return num1
}
console.log(calculateCartPrice(200,400,500))

const user = {
    userName : "nik",
    price: 199
}
function handleObject(anyObject){
    console.log(`username is ${anyObject.userName} and price is ${anyObject.price}`)
}
handleObject(user)
handleObject({
    username:"sam",
    price : 399
})
const myNewArray = [200,400,600,100];
function returnSecondValue(getArray){
    return getArray[0]
}
console.log(returnSecondValue(myNewArray))