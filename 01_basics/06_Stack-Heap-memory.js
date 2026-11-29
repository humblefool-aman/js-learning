/*

Two type of memory allocation in programming are :
    - Stack memory (you get a copy of the value)
    - Heap memory (you get a reference to the value)

STACK MEMORY:
    - Stack memory is used for storing :
        - primitive values 
        - function execution information
    - The size of the memory required is known at compile time. 
    - Stores primitive values conceptually.
    - Function calls are managed using a call stack.
    - Stack memory is managed automatically.
    - Follows Last In First Out (LIFO) order. 


HEAP MEMORY:
    - Heap memory is used for storing Non primitive values (Objects, Arrays, Functions).
    - The size of the memory required is not known at compile time.
    - Stores reference values conceptually.
    - Function calls are managed using a call stack.
    - Heap memory is managed automatically.
    - No order is followed for memory allocation and deallocation.

*/


// --------------------------------------------------------------

// STACK MEMORY


/*
====================================================
          PRIMITIVE DATA TYPE (STACK MEMORY)
====================================================

STEP 1: Variable declaration

       STACK MEMORY
    +------------------+
    |                  |
    |   name = "John"  |
    |                  |
    +------------------+


STEP 2: Copying the value

    let name2 = name;

       STACK MEMORY
    +------------------+
    |  name = "John"   |
    +------------------+
    |  name2 = "John"  |
    +------------------+

    Both variables have their OWN copy of the value.


STEP 3: Changing name2

    name2 = "Aman";

       STACK MEMORY
    +------------------+
    |  name = "John"   |
    +------------------+
    |  name2 = "Aman"  |
    +------------------+

    Changing name2 does NOT affect name.

====================================================
                  FINAL OUTPUT
====================================================

    console.log(name);   // John
    console.log(name2);  // Aman

====================================================
*/

// Actual JavaScript Code

let name = "John";  // Primitive value
let name2 = name;   // Copies the value

name2 = "Aman";     // Changes only name2

console.log(name);  // John
console.log(name2); // Aman


// --------------------------------------------------------------
// Heap Memory
/*
========================================================
             JAVASCRIPT STACK AND HEAP
========================================================

       STACK MEMORY                  HEAP MEMORY
   +------------------+          +----------------------+
   |                  |          |                      |
   |   userOne        | -------->|   OBJECT             |
   |   Reference -----|----+     |                      |
   |                  |    |     |   email:             |
   +------------------+    |     |   "john@google.com"  |
                           |     |                      |
   |                  |    |     |   upi:               |
   |   userTwo        |    +---->|   "john@upi"         |
   |   Reference -----|--------->|                      |
   |                  |          +----------------------+
   +------------------+

--------------------------------------------------------
  userTwo = userOne;

  Both variables point to the SAME object.

  Changing userTwo.email also changes userOne.email.
========================================================
*/

// Example:

let userOne = {
    email: "john@google.com",
    upi: "john@upi"
};

let userTwo = userOne;

userTwo.email = "aman@gmail.com";

console.log(userOne.email); // aman@gmail.com
console.log(userTwo.email); // aman@gmail.com

// The visual diagram is also available in: 06_stack-heap-memory.svg


