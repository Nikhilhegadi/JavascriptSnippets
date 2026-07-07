const myNums = [1,2,3,4,5,6,7,8,9,10]


const neNums = myNums.filter( (num)=> num <5 ) //no need "return" here becuse no 
//scope({ }) has opened here so
console.log(neNums);  



const newNums = myNums.filter( (num)=>{return num >5})
//returns values unlike for in each loop
console.log(newNums); 
//this returns empty objects so use "return" along with it



//another way of writing this
const neww = []
myNums.forEach((num) =>{
    if(num>4){
        neww.push(num)
    }
})
console.log(neww)


const books =[{
    title:"book one",genre:"history",publish:"1987",edition:"1989"},
    {title:"book tne",genre:"science",publish:"1987",edition:"1989"},
    {title:"book oge",genre:"history",publish:"1987",edition:"1989"},
    {title:"book oxs",genre:"history",publish:"1987",edition:"1989"}
]

const usb = books.filter((bk)=>bk.genre === "history")
console.log(usb)

const usc = books.filter((bk)=>{return bk.publish >= 1990})
console.log(usc)

//chaining
const mio =[1,2,3,4,5,6]
const nee = mio.map((num)=> num*10).map((num)=>num+1).filter((num) => num>=40);
console.log(nee)
