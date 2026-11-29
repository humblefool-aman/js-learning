/*

    map() – Transform elements of an array
    The map() method creates a new array by performing an operation on every element of the original array.
        - Returns a new array.
        - Does not modify the original array.
        - Output array has the same number of elements as the original array.

        array.map((element) => operation)

*/

const numbers = [1,2,3,4,5,6];

const newNum = numbers.map((num) => {
        return num*5
})

console.log("Explicit Return : ", newNum)

// Implicit return
const result = numbers.map(num => num * 2);
console.log("Implicit Return : ", result);

//-------------------------------------------------------------------------------------

// extract name from objects
const users = [
    { name: "Aman", age: 22 },
    { name: "Rahul", age: 17 },
    { name: "John", age: 25 }
];

const names = users.map((user) => {
    return user.name;
});

console.log(names);



//-----------------------------------------------------------------------------
// Chaining : to perform multiple operations on an array
//-----------------------------------------------------------------------------

const myNum = [1,2,3,4,5,6,7]

const newNums = myNum
                    .map((num) => num*10)
                    .map((num) => num+1)
                    .filter((num) => num>30)

console.log(newNums)


