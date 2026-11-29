/*
-------------------------------------------------------------------------------
Difference Between Normal Functions and Arrow Functions
-------------------------------------------------------------------------------

Feature              | Normal Function       | Arrow Function
---------------------|-----------------------|---------------------------
Syntax               | function()            | () =>
Own this             | Yes                   | No
Own arguments        | Yes                   | No
Constructor          | Can use new           | Cannot use new
Implicit return      | No                    | Yes
Object methods       | Suitable              | Usually not suitable

Notes:
- Normal functions have their own this and arguments values.
- Arrow functions inherit this from their surrounding (lexical) scope.
- Arrow functions do not create their own arguments object. 
  Use rest parameters(...) when the function must accept a variable number of arguments.
- Arrow functions cannot be used with the new keyword because they are not
  constructors.
- Arrow functions automatically return a single expression without using
  the return keyword.
-------------------------------------------------------------------------------
*/


// Normal Function
const user1 = function() {
    name = "john",
    console.log("Username : ", name)
}

user1()

// Arrow ft
const user2 = () => {
    name = "Aman"
    console.log("Username : ", name)
}

user2()

// Arrow ft. with parameters and explicit return
const add = (a,b) =>{
    return a+b
}
console.log(add(11,3));

// Arrow ft. with parameters and implicit return
const product = (a,b) => (a*b)
console.log(product(1,3));

//-----------------------------------------------------------------------------------------
console.log("\n--------------------------------------------------------------\n")

const user = {
    name: "Aman",

    normalFunction: function() {
        console.log(`Calling this.name inside normal ft : ${this.name}`);
    },

    arrowFunction: () => {
        console.log(`Calling this.name inside arrow ft : ${this.name}`);
    }
};

user.normalFunction();
user.arrowFunction();

// - normalFunction() has its own this, which refers to the user object.
// - arrowFunction() does not have its own this. It inherits this from surrounding scope.

/*
Therefore, an arrow function should generally not be used as an object method when you need this to refer to that object.
*/


//-----------------------------------------------------------------------------------------
console.log("\n--------------------------------------------------------------\n")

// Returning an Object implicitly - wrap in {}
const getUser = () => ({ 
    name: "Aman",
    age: 22
});

console.log(getUser());

//-----------------------------------------------------------------------------------------
console.log("\n--------------------------------------------------------------\n")


// arrow ft. inherit 'this' from regular() [surrounding scope]
const user3 = {
    username: "Aman",

    regular: function() {
        (() => {
            console.log(this.username);
        })();
    }
};

user3.regular();                // Output: Aman