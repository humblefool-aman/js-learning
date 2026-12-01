
// Promise is an object that represents the result of an asynchronous operation.

// Promise creation
const promise1 = new Promise(function(resolve, reject){
    // Do async operation
    // DB calls
    setTimeout(function(){
        console.log("Async task1 completed !!");
        resolve()
    }, 1000)
})

promise1.then(function(){
    console.log("Promise1 Consumed !!")
})

// Creating a Promise does not automatically handle its result. 
// We need to consume it using methods like .then() and .catch().

const promise2 = new Promise(function(resolve, reject){
    setTimeout(function(){
        console.log("Async task2 completed !!");
        resolve()
    }, 1000)
}).then(function(){
    console.log("Promise2 Consumed !!")
})

// ---------------------------------------------------------------------------------

const promise3 = new Promise(function(resolve, reject){
    setTimeout(function(){
        resolve("Everthing is fine")
    },1000)
})

promise3.then(function(user){
    console.log(user);
})

// ---------------------------------------------------------------------------------

// Promise Chaining
const promise4 = new Promise(function(resolve, reject){
    setTimeout(function(){
        let error = true
        if(!error){
            resolve({username : "John", password: "3269"})
        }
        else{
            reject("Something went wrong !!")
        }
    },1000)
})

promise4
    .then((user)=>{
        console.log(user);
        return user.username
    }).then((username) => {
            console.log(username);
        })
    .catch(function(err){
        console.log(err);
    })
    .finally(()=>{
        console.log(`The Promise4 is either resolved or rejected`);
    })

// Whatever you return from one .then() becomes the input of the next .then().

// ---------------------------------------------------------------------------------

const promise5 = new Promise(function(resolve, reject){
    setTimeout(function(){
        let error = true
        if(!error){
            resolve({username : "Javascript", password: "3269"})
        }
        else{
            reject("JS went wrong !!")
        }
    },1000)
})

// An async function always returns a Promise
async function consumePromise5() {
    try{
        const response = await promise5
        console.log(response);
    }
    catch(error){
        console.log(error);
    }
}

consumePromise5()

// ---------------------------------------------------------------------------------
