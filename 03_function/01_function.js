/* Function

A block of reusable code designed to perform a certain task
Syntax: 
        function ft_name() {
            //
        }
                
        ft_name();
*/


function sayMyName() {
    console.log("Hello World !!");
}

sayMyName()

console.log("\n------------------------------------------------------------")
/* ----------------------------------------------------------------------------------
    Parameter vs Arguments
        Parameters : Variables defined during function declaration.
        Arguments : Actual values passed during function call
--------------------------------------------------------------------------------*/

function add(a, b) {
    console.log(a + b);
}

add(10, 20);                    // 30
console.log(add(10, 20));       // 30 -> undefined

let sum = add(5,3)                  // 8
console.log(sum)                // undefined    -- no return statement

console.log("\n------------------------------------------------------------")
//------------------------------------------------------------------------------------
// return keyword sends a value back from a function.

function multiply(a, b) {                   // a,b are parameters
    return a*b;
}

let product = multiply(3,7)                 // 3,7 are arguments
console.log("Product : ", product)

console.log("\n------------------------------------------------------------")
// ------------------------------------------------------------------------------------
// Default Parameters - allow us to assign default values to function parameters.

function greet(name = "User") {
    console.log(`Hello, ${name}`)
}

greet("Aman");              // argument overrrides the default param
greet();
// When no argument is passed, "Guest" is used.

// ------------------------------------------------------------------------------------
console.log("\n------------------------------------------------------------")

function student(name, age, course) {
    console.log(`Name: ${name}`);
    console.log(`Age: ${age}`);
    console.log(`Course: ${course}`);
}

student("Aman", 22, "JavaScript");

//--------------------------------------------------------------------------------------
// Industry level code

function greet(name) {
    if(!name) {
        console.log("Please enter name !!")
        return
    }
    return `Hello, ${name}`
}

console.log(greet())

console.log("\n------------------------------------------------------------")
/*--------------------------------------------------------------------------------------

Rest Parameter (...) : allow a function to accept any number of arguments.
                      -- They collect the remaining arguments into an array.
                      -- A function can have only one rest parameter.
                      -- The rest parameter must always be the last parameter.
*/

function calculate(...numbers) {
    console.log(numbers);
}

calculate(10, 20, 30, 40, 50);

console.log("\n------------------------------------------------------------")
console.log("Another Example : ")

function id (name, age, ...rest) {
    console.log("Name:", name);
    console.log("Age:", age);
    console.log("Other Details:", rest);
}

id("Aman", 22, "India", "Developer", "JavaScript");

console.log("\n------------------------------------------------------------")
//----------------------------------------------------------------------------------------
// Storing function in variabes

const add1 = function(a, b) {
    return a + b;
};

console.log(add1(10, 20));


//------------------------------------------------------------------------
// Arrow Ft : provide a shorter syntax for writing functions.

const add2 = (a, b) => {
    return a + b;
};

console.log(add2(10, 20));