const prog = ["js","rb","py","java","cpp"];

// coding.forEach( function (item) { 
//     console.log(item);

// })


//arrow Function
// prog.forEach( 
//     (item) => {
//     console.log(item)
// }
// )

//calling function to print in forEach
// function printMe(item){
//     console.log(item);
// }
// prog.forEach(printMe)


const myCoding = [
    {
        languageName:"Javascript",
        languageFileName:"js"
    },
    {
        languageName:"Python",
        languageFileName:"py"
    },
    {
        languageName:"C++",
        languageFileName:"Cpp"
    },
    {
        languageName:"Ruby",
        languageFileName:"Ruu"
    },
]
myCoding.forEach((item) => {
    console.log(item.languageFileName);
})




//the below program does'nt return anything...
// const val = prog.forEach ((item)=> {
//     console.log(item);
//     return item;
// })
// console.log(val)

