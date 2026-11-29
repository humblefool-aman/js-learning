/*
forEach()   
    The forEach() method is used to execute a function once for each element in an array.
    It helps us iterate through an array and perform an operation on every element.

Syntax:
        array.forEach(function (element) {
            // Code to execute
        });

        array.forEach((element) => {
            // Code to execute
        });

    - forEach() only works with array
    - Cannot directly use 'break' and 'continue' inside forEach() 

*/

// using normal ft
const coding = ["JS", "Python", "Java", "C++"];

coding.forEach(function (val) {
    console.log(val);
});


// using array ft
const num = [1,5,9,7,3];

num.forEach((val) => {
    console.log(val);
});


// Passing a Function as a Callback
function printMe(item){
    console.log(item);
}

coding.forEach(printMe)


// forEach() with Index and Array
coding.forEach((val, index, arr) => {
    console.log(val, index, arr);
});


//---------------------------------------------------------------------------------

// forEach() with Array of Objects
const myCoding = [
    {
        languageName: "JavaScript",
        languageFileName: "js"
    },
    {
        languageName: "Python",
        languageFileName: "py"
    },
    {
        languageName: "Java",
        languageFileName: "java"
    }
];

myCoding.forEach((item) => {
    console.log(item.languageName);
});

// item represents each object.
// item.languageName accesses the object's property.


//--------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------


// forEach() always returns undefined, even if you return a value from its callback.
// Because forEach() is designed to perform operations, not to create and return a new array.
const numbers = [1, 2, 3, 4, 5];

const result = numbers.forEach((num) => {
    return num * 2;
});

console.log(result);        // undefined


//------------------------------------------------------------------------------------

// If you want the data from that function se we use condition to do so..
const myNums = [1,2,3,4,5,6]

const res = myNums.filter((num) =>{
    return num > 4
});

console.log(res)

// another way
const newNums = []

myNums.forEach( (num) => {
    if (num > 3) {
        newNums.push(num)
    }
} )

console.log(newNums)