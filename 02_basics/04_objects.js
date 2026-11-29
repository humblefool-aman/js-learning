// In JavaScript, an object is a collection of properties stored in key-value pairs.

/* If obect is created using :
        -- constructor : then singleton object is formed (only 1 instance)
        -- literals : then object has multiple instances (no singleton)
*/

// Creating using Object Literals

const mySym = Symbol("key1");

const user1 = {
    name : "Aman",
    "full Name" : "Aman Singh Negi",         // keys are treated as string
    [mySym] : "k1",                         // this is syntax to use symbol as key
    "age" : 25,
    loctaion : "kotdwara",
    email : "aman@google.com",
    isLoggedIn : true,
    lastLoginDays : ["Mon", "Tues", "Wed"]
}

console.log("Object : ", user1)

// Accessing
console.log("Name : ", user1.name)
console.log("Name : ", user1["name"])           // put "key" while using [] to access

// console.log("Name : ", user1.full Name)            -- gives error bcz full Name are treated as seperate identifiers
console.log("Name : ", user1["full Name"])

console.log("Age : ", user1.age)

console.log("Accessing symbol using dot(.) : ", user1.mySym)            // wrong way to access using dot(.) 
console.log("Accessing symbol using [] : ", user1[mySym])


// ----------------------------------------------------------------------------------------------

user1.email = "aman@chatgpt.com"
Object.freeze(user1)
// after freeze, no modification is allowed
user1.email = "aman@microsoft.com"

console.log(user1.email)

// ----------------------------------------------------------------------------------------------
// Adding a function to an object
// ----------------------------------------------------------------------------------------------


const user2 = {
    name : "Aman",
    "age" : 25,
    loctaion : "kotdwara",
    email : "aman@google.com"
}

user2.greeting1 = function(){
    console.log("Hello user2 !!");
}

// this refers to the object that is calling the method
user2.greeting2 = function(){
    console.log(`Hello , ${this.name}`);
}

console.log(user2.greeting1)                
//  [Function (anonymous)] - bcz you are accessing a ft. not calling it.

console.log(user2.greeting1())           
// 2 output - one from the funct. and other from console.log() as ft dont have return statement.

console.log(user2.greeting2())