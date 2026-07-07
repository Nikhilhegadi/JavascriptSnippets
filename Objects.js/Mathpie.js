const desc = Object.getOwnPropertyDescriptor(Math, "PI")
console.log(desc)

// console.log(Math.PI);
// Math.PI =5;
// console.log(Math.PI);

const chai = {
    name:'gingerChai',
    price:250,
    isAvailable: true,
    orderChai:function(){
        console.log("chai phatt gayi");
    }
}
console.log(Object.getOwnPropertyDescriptor(chai,"name"));
Object.defineProperty(chai,'price',{
    writable:false,
    enumerable:true   
})
console.log(Object.getOwnPropertyDescriptor(chai,"name"));

for(let [key,value] of Object.entries(chai)){
    if(typeof value !== 'function'){
        console.log(`${key}:${value}`);
    }
}