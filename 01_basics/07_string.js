

// String Declaration

const name = "John"; 
console.log(name); // John
console.log(typeof name); // string

// another way
const name2 = new String("John");
console.log(name2);
console.log(typeof name2); // object

console.log(name === name2); // false bcz of string and object

//--------------------------------------------------------------
//---------------------------------------------------------------

const name3 = "Aman-Negi";

// accessing string characters
console.log(name3[0]); // A
console.log(name3[1]); // m
console.log(name3[4]); // a
console.log(name3[6]); // n
console.log(name3[8]); // i

// string methods
console.log(name3.length); // 9
console.log(name3.toUpperCase()); // AMAN-NEGI
console.log(name3.charAt(2)); // a
console.log(name3.indexOf("n")); // 2

const newString = name3.substring(0,4)      // (included, excluded)
console.log(newString)

const newString1 = name3.slice(0, 4);       // +ve slicing (included, excluded)
console.log(newString1); 

const newString2 = name3.slice(-4, -1);     // -ve slicing (included, excluded)
console.log(newString2); 

const newString3 = name3.concat("-Hello!!");
console.log(newString3); // Aman-Negi-Hello

const newName = name3.replace("Aman", "John");
console.log(newName); // John-Negi


const name4 = new String("Aman-Negi  ")
console.log(name4.trim())

console.log(name4.includes('-'));            // check for '-' in name4

console.log(name4.split('-'));

//---------------------------------------------------------------
// String Interpolation
//---------------------------------------------------------------

const firstname = "Aman";
const lastname = "Negi";

// old way
console.log("Hello, " + firstname + " " + lastname); // Hello, Aman Negi

// modern way
console.log(`Hello, ${firstname} ${lastname}`); // Hello, Aman Negi


