
/*
 Array
    - An Array in JavaScript is a special variable that can store multiple values in a single variable.
    - Use Square bracket []
    - indexing starts from 0
    - js arrays are resizable
*/


const myArr1 = [1,2,3,4,5];

const myArr2 = new Array(1,2,3,4)
console.log(myArr2)
console.log("Length : ", myArr2.length)

// Accessing
console.log("index 0 : ", myArr2[0])
console.log("index 3 :",myArr2[3])

// Modifying - Uses shallow copy (reference - any change made is reflected in source )
const myHero = ["aman", "ram", "rajesh"];
myHero[0] = "xyz"
console.log("Modifying : ", myHero)


// -----------------------------------------------------------------------
// Array Methods

console.log("\n--------------------------------------")
myArr1.push(6);                 // add value at end
myArr1.push(7)
console.log("Pushing : ", myArr1)

myArr1.pop()                    // remove the last value
console.log("Poping : ", myArr1)

myArr1.unshift(9)               // add at start -- very bad practise
console.log("Unshifting : ",myArr1)

myArr1.shift()                  // remove the 1st element
console.log("Shifting : ", myArr1)

console.log("Includes 9 : ", myArr1.includes(9));     
console.log("Index of 4 : ", myArr1.indexOf(4));     // otherwise -1

// add all element of array into string using a delimeter (comma if not specified)
const newArr = myArr1.join()
console.log(newArr)
console.log(typeof newArr)

//----------------------------------------------------------------------------------------
/*
    slice() - returns a portion of an array without changing the original array.
    array.slice(start, end);
*/
console.log("\n--------------------------------------")
let num1 = [10, 20, 30, 40, 50];

let res1 = num1.slice(1, 4);
console.log("\nSlicing : ",res1);
console.log("Original array after slicing : ",num1);

// using staring index only
console.log(num1.slice(2));                // [30, 40, 50]

// using negative index
console.log(num1.slice(-2));               // [40, 50]

// creating copy 
let n1 = num1.slice();                  // create shallow copy (Refences)
console.log("Array created by copying : ", n1)

//----------------------------------------------------------------------------------------
/*
    splice() - used to add, remove, or replace elements in an array.
    array.splice(start, deleteCount, item1, item2, ...);
            ~ start: Index from where changes begin.
            ~ deleteCount: Number of elements to remove.
            ~ item1, item2: New elements to insert (optional).
*/ 
console.log("\n--------------------------------------")
let num2 = [1, 2, 3, 4, 5, 6, 7];

let res2 = num2.splice(1, 4);
console.log("\nSplicing : ",res2);
console.log("Original array after splicing : ",num2);

// Adding elements
num2.slice(1,0, 45)                         // at index 1 , remove 0 element and add 45
console.log("Adding element using splicing : ",num2)

// Replacing Elements
num2.slice(1,1,0)                         // at index 1 , remove 0 element and add 45
console.log("Replacing element using splicing : ",num2)


//-----------------------------------------------------------------------------------------

/*
Slice() vs Splice()
    Both slice() and splice() are used to extract or remove elements from an array.

    However, the biggest difference is:
        - slice() does not modify the original array.
        - splice() modifies the original array.
*/
console.log("\n--------------------------------------")
console.log("Original array : ", myArr1)

const newA1 = myArr1.slice(1,3)      // [1,3)
console.log("\nSlicing : ", newA1)
console.log("Original Array after slicing : ", myArr1)

const newA2 = myArr1.splice(1,3) 
console.log("\nSplicing : ",newA2)
console.log("Original Array after splicing : ",myArr1)