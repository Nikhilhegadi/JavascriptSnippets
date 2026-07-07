const myNums = [1,2,3,4,5,6]

const myTotal = myNums.reduce(function(acc, cur){
    console.log(`acc:${acc} and curval :${cur}`);
        return acc+cur;
})

const myT = myNums.reduce((acc,cur)=>acc+cur, 0)
console.log(myT);


const shopcart = [
    {
        itemname:"js course",
        price:2999
    },
    {
        itemname:"Ai",
        price:8999
    },
    {
        itemname:"DS",
        price:9999
    },
    {
        itemname:"java",
        price:7888
    },
]
const pricc =shopcart.reduce((acc,item)=>acc+item.price, 0)
console.log(pricc)