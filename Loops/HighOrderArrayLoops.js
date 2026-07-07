//for of
//["","",""] normal array
//[{},{},{}] object array


const array = [1,2,3,4,5];

//for of
for(const arr of array){
    console.log(arr)
}

const greeting = "hello"
for(const greet of greeting){
    console.log(greet);
}

//Maps
const map = new Map()
map.set('IN',"INDIA")
map.set('USA,"UNITED STATES OF AMERICA')
map.set('Fr',"INDIA")

// console.log(map)

for(const [key, value] of map){
    console.log(key,':-', value);
}


//not iterable

// const myObject ={
//     'game1': "NFS",
//     'game2':"sfn"
// }
// for(const [key,value]of myObject){
//     console.log(key,":-",value); 
// }


