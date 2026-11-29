
let a = 10
const b = 20
var c = 30

console.log(a);
console.log(b);
console.log(c);


console.log("---------------------------------------------")
//--------------------------------------------------------------------------------------

if(true) {
    let a = 45;
    const b = 55;
    var c = 35;
    console.log("Inner A : ", a);               // 'let' is function bound 
    console.log("Inner B : ", b);               // 'const' is function bound 
    console.log("Inner C : ", c)
}

console.log("---------------------------------------------")
console.log("Outer A : ", a)                // 10 
console.log("Outer B : ", b)                // 20
console.log("Outer C : ", c)                // 35

// thats why we dont use 'var', 'var' doesn't follow block scope

/*
    4 type of scope :
        - Global scope      : variable declared outside ft./loc - access from anywhere in program 
        - Function scope    : Variables declared inside ft. - accessed only within that function.
        - Block scope       : Variables declared inside a block (let & const) - access within only that block.
        - Lexical scope     : inner ft can access varaiables declared in its outer ft. but vice versa not true
*/


//----------------------------------------------------------------------------------------------------------------
// Scope in Js
//----------------------------------------------------------------------------------------------------------------

console.log("\nGlobal scope : ")
console.log("--------------------------------------------------")

let name = "Aman";  // Global variable

function greet() {
    console.log("Access from Inside ft :",name);
}

greet();
console.log("Access from Outside : ", name);


//----------------------------------------------------------------------------------------------------------------

console.log("\nFunction scope : ")
console.log("--------------------------------------------------")

function greet() {
    let name = "Aman";

    console.log("Aceess within Ft :", name);
}

greet();
console.log("Accessing from outside ft : Error")
// console.log(name); --  Error 


//----------------------------------------------------------------------------------------------------------------

console.log("\nBlock scope : ")
console.log("--------------------------------------------------")

if (true) {
    let age = 22;
    const name = "Aman";

    console.log("Access within block : ", age);
    console.log("Access within block :", name);
}

// console.log(age);        -- Error
// console.log(name);       -- Error


//----------------------------------------------------------------------------------------------------------------

console.log("\nLexical scope : ")
console.log("--------------------------------------------------")

function outer() {
    let username = "Aman";

    function inner() {
        console.log("Accessing Var declared in outer ft from inner ft : ", username);
    }

    inner();
}

outer();


//----------------------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------------------

addone(5);                      // gives output
function addone(num){
    return num+1;
}

addtwo(5);                      // gives error bcz function call before initialization
const addtwo = function(num){       // ft. is declared as variable
    return num+2;
}
