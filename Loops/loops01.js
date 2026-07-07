//for
const array =[1,2,3,4,5,6,7]

for (let i= 0; i < array.length; i++) {
    const element = array[i];
    console.log(element);
}

//break strictly out
for(let i=1; i<=20;i++){
    if(i== 5){
        console.log("5 detected")
        break;
    }
    console.log(i)
}

//continue ek baar skip maafi
for(let i=1; i<=20;i++){
    if(i== 5){
        console.log("5 detected")
        continue;
    }
    console.log(i)
}

//while
let index =0
while(index <=10){
    console.log('value of index is ${index}');
    index = index +2;
}

let myArray = ['bat','cat','sat','date']
let arr =0

while(arr<myArray.length){
    console.log('Value is ${myArray[arr]}');
    arr = arr+1;
}

//do-while

let score = 11;
do{
    console.log(`score is ${score}`);
    score++;
}while(score <=10);

