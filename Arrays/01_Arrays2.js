const oddno = [1,3,5,7,9]
const evenno = [2,4,6,8,10]
//oddno.push(evenno)//nested evenno in oddno arrray

//use concat instead
console.log(oddno.concat(evenno))


//SPREAD OPERATOR...
const all_new_num = [...evenno, ...oddno]
console.log(all_new_num)

//flatten the array nested array comes in under one array
const anoarr= [1,2,3,[4,5],[8,9],74,78]
const aan = anoarr.flat(Infinity)
console.log(aan)


console.log(Array.isArray("Hitesh"))
console.log(Array.from("Hitesh"))
console.log(Array.from({name:"Hitesh"}))//interesting

let  score1= 100
let  score2= 200
let  score3= 3000

console.log(Array.of(score1,score2,score3))
