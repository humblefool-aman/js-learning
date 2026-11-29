const email = "aman@google.com"

if(email){
    console.log("Got user Email !")
}else{
    console.log("Don't have user Email !")
}


// False  :  false, 0, -0, BigInt 0n, "", null, undefined, NaN

// Truth :  "0", 'false', " ", [], {}, function(){}

//-------------------------------------------------------------------------------

const abc = []

if(abc.length === 0){
    console.log("Array is Empty !!")
}

//-------------------------------------------------------------------------------

const emptyObj = {name : "Aman"}

if(Object.keys(emptyObj).length === 0){
    console.log("Object is Empty !!")
}else{
    console.log("Object is not Empty !!")
}

//-------------------------------------------------------------------------------

/*
    Nullish Coalescing Operator (??)
    It is used to provide a default value when the left-hand side is null or undefined.
    let result = value1 ?? value2;
*/

let name;
let username = name ?? "Guest";
console.log(`Username : ${username}`);

let temp;
temp = null ?? 37
console.log(`temp : ${temp}`)

// Important: ?? only checks for null and undefined.


//---------------------------------------------------------------------------------
/*
    || checks whether the value is falsy.
*/

let val1 = 10 || 20;
let val2 = null || 20;
let val3 = undefined || 30;
let val4 = 0 || 50;
let val5 = "" || "Default";
let val6 = false || true;

console.log(val1);  // 10
console.log(val2);  // 20
console.log(val3);  // 30
console.log(val4);  // 0
console.log(val5);  // ""
console.log(val6);  // false


//---------------------------------------------------------------------------------
/*
    Ternary Operator :
            condition ? expressionIfTrue : expressionIfFalse;
*/

const age = 20;

const result = age >= 18 ? "Adult" : "Minor";
console.log(result);

