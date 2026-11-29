
/*
    "this" is a dynamic keyword. 
    "this" keyword refers to the object that is currently calling the function.
    Its value depends on how a function is called, not where the function is declared.
                - direct calling    (this refer to global object properties)
                - calling using object (this refer to declared object propetries)
    
    Use of "this" outside context :
        - In Browser global script : "this" refer to the global 'window' object
        - In Node script : "this" is undefined(i.e top level)
*/

// this inside a function scope - calling using object
const user = {
    name: "Aman",
    age: 22,

    welcomeMessage: function() {
        console.log(`Welcome, ${this.name}`);
        console.log("Current Context : ", this)
    }
}

user.welcomeMessage();
console.log(this.name);             // undefined

// changing object values
user.name = "Rahul";
user.welcomeMessage();

console.log("\n-------------------------------------------------------------------")
//----------------------------------------------------------------------------------------
// this inside regular ft. - calling ft. directly

console.log("\nthis inside regular ft. --------------------------------\n")

function chai() {
    let username = "Aman";

    console.log(this);              // print global object
    console.log(this.username);         // undefined, global object doesn't have a username
}

chai();

console.log("\n-------------------------------------------------------------------")
//----------------------------------------------------------------------------------------

// "this" in a global scope
console.log("this in global scope : ", this)              // undefined - no current context