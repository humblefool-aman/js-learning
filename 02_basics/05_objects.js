// Object using Constructor (Singleton)

const tinderuser1 = new Object()

tinderuser1.id = "1001"
tinderuser1.name = "Aman"
tinderuser1.isLoggedIn = false

console.log(tinderuser1)


//--------------------------------------------------------------------------

// Object inside Object
const tinderuser2 = {
    email : "aman@google.com",
    fullname : {
        userfullname : {
            first_name : "Aman",
            middle_name : "Singh",
            last_name : "Negi"
        }
    }
}

console.log(tinderuser2.fullname);
console.log(tinderuser2.fullname.userfullname.first_name);

//---------------------------------------------------------------------------
// Merging 2 Obects
//---------------------------------------------------------------------------

console.log("\n---------------------------------------------------------------------------\n")

const obj1 = {1:"a", 2:"b"}
const obj2 = {3:"c", 4:"d", 5:"e"}

// Using { obj1, obj2 }
const obj3 = {obj1, obj2}
console.log("Merging Using { obj1, obj2 } :", obj3)                // same problem as in array - object inside object

/*
 Better way : using Object.assign()
            -- {} creates a new empty target object.
            -- Properties of obj1 and obj2 are copied into it.
            -- Original objects remain unchanged.
*/
const obj5 = Object.assign({}, obj1, obj2);    
console.log("Merging using assign() : ", obj5);
// const obj5 = Object.assign(obj1, obj2);               -- modifies the original object

// Best way : Using spread operator (...) - uses {} for object
const obj4 = {...obj1, ...obj2}
console.log("Merging using spread operator : ", obj4) 

// If both object have same key, the value from later object overwrites.

//-------------------------------------------------------------------------------------------

console.log(tinderuser1)
// Keys of Obects
console.log("Keys of Object : ", Object.keys(tinderuser1));           // output type : array
// Values of Objects
console.log("Values of Object", Object.values(tinderuser1));

console.log("Entries of Object : ", Object.entries(tinderuser1));       // array inside array

// Check if the object has the property or not
console.log(tinderuser1.hasOwnProperty('isLoggedIn'));
