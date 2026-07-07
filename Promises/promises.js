const promise1 = new Promise(function (resolve, reject){
    //Do an async task , DB calls, cryptography, network
    setTimeout(function(){
        console.log('Async task is complete');
        resolve()
    },1000)
}) //creation of promise


promise1.then(function(){
    console.log('Promise consumed');
}) //resolve 


new Promise(function(resolve, reject){
    setTimeout(function(){
        console.log("async task 2")
        resolve()
    },1000)
}).then(function(){
    console.log("Async 2 resolved")
})



//promise 3
const promise3 = new Promise(function(resolve, reject){
    setTimeout(function(){
        resolve({username: "chai",
            email:"chai@yahoo.com"
        })
    },1000)
})
promise3.then(function(user){
    console.log(user);
})



//promise4
const promise4 = new Promise(function(resolve, reject){
    setTimeout(function(){
        let error = true
        if(!error){
            resolve({username:"hitesh", password:"123"})
        }else{
            reject('ERROR: Something went wrong')
        }
    })
})
promise4
.then((user)=>{ 
    console.log(user);
    return user.username
})
.then((username) =>{
    console.log(username)
})
.catch(function(err){
    console.log(err)
}).finally(()=>{
    console.log("The promise is either resolved or rejected")
})

const promise5 = new Promise(function(resolve, reject){
    setTimeout(function(){
        let error = true
        if(!error){
            resolve({username:"hitesh", password:"123"})
        }else{
            reject('ERROR: Something went wrong')
        }
    },1000)
})
// async function consumePromise5(){
//     const response = await promise5 //obj
//     console.log(response);
// }
// consumePromise5()
async function consumePromise5(){
    try{
        const res = await promise5
        console.log(res);
    }
    catch(err){
        console.log(err);
    }
}
consumePromise5()


// async function getAllUsers(){
//     const resp = await fetch('https://jsonplaceholder.typicode.com/users')
//     const data= Response.json()
//     console.log(data);
// }


// async function getAllUsers(){
//     try{
//         const response = await fetch('https://jsonplaceholder.typicode.com/users')
//         const data = await response.json();
//         console.log(data);
//     }catch(error){
//         console.log("E:",error);
//     }  
// }
// getAllUsers()

//same job as above but with fetch then
fetch('https://jsonplaceholder.typicode.com/users')
.then((response) => {
    return response.json()
})
.then((data)=>{
    console.log(data);
})
.catch((error)=> console.log(error))





