//array

const myArr = [0,1,2,3,4,5,6,true, "nik"]

//zero base indexing
//console.log(myArr[0])
//shallow copy arrays operation means same references point
//deep copy copies doesnt share same refernce

//Array methods
// myArr.push(6)
// myArr.push(7)
// myArr.pop()
// myArr.unshift(-1)//puts at first at the array
// myArr.shift() //removes that first element


// console.log(myArr.indexOf("nik"))
// console.log(myArr.includes(4))

// const newArr = myArr.join();
// console.log(myArr);
// console.log(newArr);


//slice
console.log("a",myArr);
const myn1 = myArr.slice(1,3)  // just temp changes to display what are fetched
console.log(myn1)

const myn2= myArr.splice(1,3) //takes away permanentely from my original array
console.log("b",myArr)
console.log(myn2)
console.log(myArr)




