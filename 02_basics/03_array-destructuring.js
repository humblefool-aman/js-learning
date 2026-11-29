//------------------------------------------------------------------------------------
// ARRAY DESTRUCTURING
//------------------------------------------------------------------------------------


console.log("\n" + "=".repeat(50));
console.log("7. ARRAY DESTRUCTURING");
console.log("=".repeat(50));

/*
    Arrays use position instead of property names.
    [] is used for array destructuring.
*/

const technologies = ["HTML", "CSS", "JavaScript", "React"];

const [first, second, third] = technologies;

console.log("First technology:", first);
console.log("Second technology:", second);
console.log("Third technology:", third);

// Skip an element using an empty position.
const [, , mainLanguage, framework] = technologies;

console.log("Main language:", mainLanguage);
console.log("Framework:", framework);


console.log("\n" + "=".repeat(50));
console.log("SUMMARY");
console.log("=".repeat(50));

/*
    {}  = Object destructuring
    []  = Array destructuring
    :   = Rename a property
    =   = Set a default value
    ... = Collect remaining properties or values
*/