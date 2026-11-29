/*

IIFE : Immediately Invoked Function Expressions

    An IIFE is a JavaScript function that executes immediately after it is created, 
    without needing to call it separately.

Why IIFE?
    - To execute a function immediately
    - To avoid global scope pollution
    - To create a private scope

Put semicolon(;) at end of each IIFE , bcz it terminate that expression

*/

// Normal Ft
function chai() {
    console.log("DB CONNECTED");
};

chai(); // Function call


// Simple IIFE
(function (){
    console.log("DB1 connected")
})();

// Named IIFE
(function chai1(){
    console.log("DB2 connected")
})();

// Arrow ft. IIFE
(() => {
    console.log(`DB3 Connected`)
})();

// IIFE with parameter
((name) =>{
    console.log(`Hello , ${name}`)
})("Aman");



// IIFE with 'this'
(function(){
    console.log(this)
})();


// arrow ft. IIFE 'this'   --- inherit 'this' from surrounding
(() => {
    console.log(this);                      // undefined
})();
